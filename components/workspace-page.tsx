'use client';
import Link from '@/components/native-link';
import { useEffect, useState } from 'react';
import { Plus, FolderOpen, Heart, PenLine, LogOut, User } from 'lucide-react';
import { useStore } from '@/components/store';
import { useAuth } from '@/components/auth-context';
import { CategoryIcon, EmptyState, Mark } from '@/components/ui-kit';
import { categoryName, findCreator } from '@/lib/marketplace';

export default function WorkspaceContent() {
  const { data, ready } = useStore();
  const { member, logout } = useAuth();
  const [filter, setFilter] = useState('All');
  const [serverOrders, setServerOrders] = useState<
    Array<{ id: string; title: string; status: string; category: string; budgetCents: number }>
  >([]);

  useEffect(() => {
    if (!member) return;
    void fetch('/api/orders')
      .then(async (r) => {
        if (!r.ok) return;
        const b = (await r.json()) as { orders?: typeof serverOrders };
        setServerOrders(b.orders ?? []);
      })
      .catch(() => undefined);
  }, [member]);

  const projects = data.projects.filter((p) =>
    filter === 'All' ? p.status !== 'Archived' : p.status === filter
  );

  return (
    <main id="main" className="workspace-page container">
      <div className="workspace-heading">
        <div>
          <span className="eyebrow">A LITTLE ROOM FOR YOUR IDEAS</span>
          <h1>
            {member ? `${member.name.split(' ')[0]}’s space` : 'My space'}
            <span className="accent">.</span>
          </h1>
          <p>
            {member
              ? `Signed in as ${member.email}. Everything you’re bringing to life, in one place.`
              : 'Everything you’re bringing to life, in one place.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {member && (
            <button
              type="button"
              onClick={() => logout()}
              className="button outline compact"
              title="Sign out of your account"
            >
              <LogOut size={16} aria-hidden="true" />
              Sign out
            </button>
          )}
          <Link href="/start" className="button primary">
            <Plus size={19} aria-hidden="true" />
            Start a task
          </Link>
        </div>
      </div>

      <div className="workspace-summary">
        <a href="#briefs" onClick={() => setFilter('All')}>
          <FolderOpen size={20} aria-hidden="true" />
          <strong>{data.projects.filter((p) => p.status !== 'Archived').length}</strong>
          <span>Open briefs</span>
        </a>
        <Link href="/saved">
          <Heart size={20} aria-hidden="true" />
          <strong>{data.saved.length}</strong>
          <span>Saved creatives</span>
        </Link>
        <Link href="/start">
          <PenLine size={20} aria-hidden="true" />
          <strong>{data.draft.title ? '1' : '0'}</strong>
          <span>Work in progress</span>
        </Link>
      </div>

      <div id="briefs" className="workspace-layout">
        <aside className="workspace-nav">
          <Link href="/workspace" className="active">
            <FolderOpen size={18} aria-hidden="true" />
            My briefs
          </Link>
          <Link href="/saved">
            <Heart size={18} aria-hidden="true" />
            My people
          </Link>
          <Link href="/join">
            <PenLine size={18} aria-hidden="true" />
            Creator profile
          </Link>

          {member ? (
            <div className="workspace-user-card">
              {member.avatarUrl ? (
                <img
                  src={member.avatarUrl}
                  alt={member.name}
                  className="user-avatar-md"
                  width={40}
                  height={40}
                  decoding="async"
                />
              ) : (
                <div className="user-avatar-fallback">
                  <User size={20} aria-hidden="true" />
                </div>
              )}
              <div style={{ minWidth: 0, flex: 1 }}>
                <strong
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {member.name}
                </strong>
                <span
                  style={{
                    display: 'block',
                    fontSize: '12px',
                    color: 'var(--muted)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {member.email}
                </span>
              </div>
            </div>
          ) : (
            <div className="workspace-signin-card">
              <p style={{ fontSize: '13px', margin: '0 0 10px', color: 'var(--muted)' }}>
                Keep your briefs saved across devices.
              </p>
              <Link href="/sign-in" className="button outline compact full">
                Sign in or register
              </Link>
            </div>
          )}

          <div className="workspace-tip">
            <Mark />
            <p>Big ideas start with little things.</p>
            <span>Keep your notes rough. You can tidy them up together.</span>
          </div>
        </aside>

        <div>
          <div className="list-heading">
            <h2>Your little things</h2>
            <div className="filter-chips">
              {['All', 'Draft', 'Ready', 'Archived'].map((s) => (
                <button
                  type="button"
                  key={s}
                  className={filter === s ? 'chip active' : 'chip'}
                  onClick={() => setFilter(s)}
                  aria-pressed={filter === s}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {!ready ? (
            <p>Opening your space…</p>
          ) : projects.length || serverOrders.length ? (
            <div className="project-list">
              {projects.map((p) => (
                <Link href={`/workspace/${p.id}`} className="project-row" key={p.id}>
                  <span
                    className={`category-option-icon ${
                      p.category === 'writing'
                        ? 'yellow'
                        : p.category === 'photo'
                        ? 'blue'
                        : p.category === 'design'
                        ? 'pink'
                        : 'green'
                    }`}
                  >
                    <CategoryIcon kind={p.category} />
                  </span>
                  <div>
                    <span className="tiny-label">{categoryName(p.category)}</span>
                    <h3>{p.title}</h3>
                    <p>
                      {findCreator(p.creatorId)?.name ?? 'Your person, to be decided'} · {p.vibe}
                    </p>
                  </div>
                  <span className={`status status-${p.status.toLowerCase()}`}>{p.status}</span>
                </Link>
              ))}
              {serverOrders.map((order) => (
                <Link
                  href={`/workspace/order/${order.id}`}
                  className="project-row"
                  key={`server-${order.id}`}
                >
                  <span className="category-option-icon yellow">
                    <CategoryIcon kind={order.category} />
                  </span>
                  <div>
                    <span className="tiny-label">
                      {categoryName(order.category)} · ${Math.round(order.budgetCents / 100)} USD
                    </span>
                    <h3>{order.title}</h3>
                    <p>Saved request · {order.status.replace('_', ' ')}</p>
                  </div>
                  <span className={`status status-${order.status}`}>
                    {order.status.replace('_', ' ')}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              title={
                filter === 'All'
                  ? 'Your next good thing starts here.'
                  : `No ${filter.toLowerCase()} briefs yet.`
              }
              body="Bring a rough idea. Give it a little direction. Keep it here while it takes shape."
              action="Create a brief"
              href="/start"
            />
          )}

          <p className="local-note">
            Your briefs are saved in this browser. Export anything you want to keep elsewhere.
          </p>
        </div>
      </div>
    </main>
  );
}
