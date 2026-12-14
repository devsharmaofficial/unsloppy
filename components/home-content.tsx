import Link from './native-link';
import HeroStudio from './hero-studio';
import HomeComparisons from './home-comparisons';
import BrandReveal from './brand-reveal';
import './marketing.css';
import './hero-studio.css';

export default function HomeContent() {
  return <main id="main" className="marketing-page studio-home">
    <section className="commission">
      <div className="commission-copy">
        <h1>A marketplace for<br /><span>creative work.</span></h1>
        <p>Hire an independent creator for your next small project.</p>
        <div className="studio-actions"><Link href="/join" className="button primary large">Join the creator waitlist <span aria-hidden="true">↗</span></Link></div>
        <p className="opening-note">Hiring opens soon.</p>
      </div>
      <HeroStudio />
      <a className="studio-scroll" href="#examples"><span aria-hidden="true">↓</span>Scroll to explore</a>
    </section>
    <HomeComparisons />
    <section className="studio-invite">
      <div className="container">
        <h2>What do you <span>make?</span></h2>
        <p>Tell us what you’d like to create for others. Joining is free, and we’ll email you when creator spots open.</p>
        <Link href="/join" className="button primary large">Join the creator waitlist <span aria-hidden="true">↗</span></Link>
        <BrandReveal />
      </div>
    </section>
  </main>;
}
