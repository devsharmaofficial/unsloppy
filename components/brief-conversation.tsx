'use client';

import { useEffect, useRef, useState } from 'react';

type Message = { id: string; body: string; createdAt: number };
type OrderMatch = { id: string; title: string; description: string };

export default function BriefConversation({
  id,
  title,
  description,
}: {
  id?: string;
  title: string;
  description: string;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState('');
  const loadedRef = useRef(false);

  useEffect(() => {
    let active = true;

    async function loadConversation() {
      if (!loadedRef.current) setLoading(true);
      setError('');
      try {
        let orderId = id;

        // Older briefs may not have saved their live task ID locally. Find the
        // matching task in the signed-in customer's own orders as a fallback.
        if (!orderId) {
          const ordersResponse = await fetch('/api/orders');
          if (!ordersResponse.ok) throw new Error('Could not load your tasks. Please sign in again and retry.');
          const result = await ordersResponse.json() as { orders?: OrderMatch[] };
          const match = result.orders?.find(order => order.title === title && order.description === description);
          orderId = match?.id;
        }

        if (!orderId) {
          if (active) setConnected(false);
          return;
        }

        const response = await fetch(`/api/orders/${orderId}/messages`);
        if (!response.ok) throw new Error('Could not load this conversation. Please try again.');
        const result = await response.json() as { messages?: Message[] };
        if (active) {
          setConnected(true);
          setMessages(Array.from(new Map((result.messages ?? []).map(message => [message.id, message])).values()));
          loadedRef.current = true;
        }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : 'Could not load this conversation.');
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadConversation();
    const timer = window.setInterval(() => { void loadConversation(); }, 1000);
    return () => { active = false; window.clearInterval(timer); };
  }, [id, title, description]);

  return (
    <details className="content-panel brief-conversation" open>
      <summary style={{cursor:'pointer',listStyle:'none'}}>
      <div className="panel-heading">
        <div>
          <span className="eyebrow">TASK MESSAGES</span>
          <h2 id="brief-conversation-title">Conversation</h2>
        </div>
        <span className="conversation-state">{connected ? 'Live · Open chat' : 'Open chat'}</span>
      </div>
      </summary>
      {loading ? <p className="muted">Loading messages…</p>
        : error ? <p className="field-error" role="alert">{error}</p>
        : !connected ? <p className="muted">No live task is linked to this brief yet. Messages will show here when the task is connected.</p>
        : messages.length === 0 ? <p className="muted">No messages yet. Creator updates will appear here.</p>
        : <div className="conversation-list">{messages.map(message => (
          <article className="conversation-message" key={message.id}>
            <p>{message.body}</p>
            <time dateTime={new Date(message.createdAt).toISOString()}>{new Date(message.createdAt).toLocaleString()} · Read</time>
          </article>
        ))}</div>}
    </details>
  );
}
