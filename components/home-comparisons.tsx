'use client';

import { useState } from 'react';
import { Palette, PenLine, Film, ArrowRight } from 'lucide-react';
import ImageCompare from './image-compare';
import './home-comparisons.css';

const examples = [
  { name: 'Design', icon: Palette, media: {
    beforeAlt: 'Pastel cityscape beneath cherry blossoms',
    afterAlt: 'A yellow tram rendered in halftone dots',
  }},
  { name: 'Writing', icon: PenLine, media: {
    beforeSrc: '/images/ai-written.png', afterSrc: '/images/human-written.png',
    beforeAlt: 'AI draft about automation', afterAlt: 'The same paragraph with editorial annotations',
  }},
  { name: 'Video', icon: Film, media: {
    beforeSrc: '/video/ai-generated.mp4', afterSrc: '/video/human-edited.mp4',
    beforeAlt: 'AI-generated video example', afterAlt: 'Human-edited video example',
  }},
];

export default function HomeComparisons() {
  const [active, setActive] = useState(examples[0]);
  return (
    <section id="examples" className="home-comparisons container" aria-labelledby="comparison-title">
      <div>
        <h2 id="comparison-title">See the <span>human touch.</span></h2>
        <p>Drag the divider to compare AI output with a creator’s take.</p>
        <div className="example-options" role="group" aria-label="Choose an example">
          {examples.map(example => (
            <button key={example.name} type="button" aria-pressed={active === example}
              onClick={() => setActive(example)}>
              <example.icon size={20} aria-hidden="true" />
              {example.name}
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <ImageCompare key={active.name} {...active.media} beforeLabel="AI" afterLabel="Human" />
    </section>
  );
}
