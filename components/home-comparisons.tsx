import ImageCompare from './image-compare';
import './home-comparisons.css';

export default function HomeComparisons() {
  return (
    <section className="home-comparisons section container" aria-labelledby="comparison-title">
      <div className="section-heading">
        <h2 id="comparison-title">See the human touch.</h2>
        <p>Drag to compare these examples.</p>
      </div>
      <div className="home-comparisons-grid">
        <article aria-labelledby="compare-design">
          <h3 id="compare-design">Design</h3>
          <ImageCompare beforeLabel="AI" afterLabel="Human" />
        </article>
        <article aria-labelledby="compare-writing">
          <h3 id="compare-writing">Writing</h3>
          <ImageCompare beforeSrc="/images/ai-written.png" afterSrc="/images/human-written.png" beforeAlt="AI-written example" afterAlt="Human-written example" beforeLabel="AI" afterLabel="Human" />
        </article>
        <article aria-labelledby="compare-video">
          <h3 id="compare-video">Video</h3>
          <ImageCompare beforeSrc="/video/ai-generated.mp4" afterSrc="/video/human-edited.mp4" beforeAlt="AI-generated video example" afterAlt="Human-edited video example" beforeLabel="AI" afterLabel="Human" />
        </article>
      </div>
    </section>
  );
}
