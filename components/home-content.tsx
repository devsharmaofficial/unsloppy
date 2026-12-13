import Link from './native-link';
import HeroStudio from './hero-studio';
import HomeComparisons from './home-comparisons';
import BrandReveal from './brand-reveal';
import './marketing.css';
import './hero-studio.css';

export default function HomeContent() {
  return <main id="main" className="marketing-page">
    <section className="commission">
      <div className="commission-copy">
        <h1>A marketplace for<br />creative work.</h1>
        <p>Hire an independent creator for a small project, from editing a short film to turning your photo into a book cover.</p>
        <div className="studio-actions"><Link href="/join" className="button primary large">Join the creator waitlist</Link></div>
        <p className="opening-note">We’re welcoming creators first. Hiring opens soon.</p>
      </div>
      <HeroStudio />
    </section>
    <HomeComparisons />
    <section className="studio-invite"><div className="container"><h2>Want to work with us?</h2><p>Joining is free. Tell us what you make. We’ll email you when creator spots open.</p><Link href="/join" className="button primary large">Join the waitlist</Link><BrandReveal /></div></section>
  </main>;
}
