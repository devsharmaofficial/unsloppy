'use client';
import { useStore } from '@/components/store';
import { CreatorCard, EmptyState } from '@/components/ui-kit';
import { creators } from '@/lib/marketplace';

export default function SavedContent() {
  const { data, ready } = useStore();
  const selected = creators.filter((c) => data.saved.includes(c.id));

  return (
    <main id="main" className="container saved-page">
      <div className="page-intro">
        <span className="eyebrow">THE PEOPLE YOU CLICK WITH</span>
        <h1>
          Your kind
          <br />
          of <em>people.</em>
        </h1>
        <p>A little collection of taste you like.</p>
      </div>
      {!ready ? (
        <p>Opening your collection…</p>
      ) : selected.length ? (
        <div className="creator-grid">
          {selected.map((c) => (
            <CreatorCard key={c.id} creator={c} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Someone will catch your eye."
          body="Tap the heart on a creator’s work to keep them here for later."
        />
      )}
    </main>
  );
}
