import Header from '../components/Header';
import Footer from '../components/Footer';
import SiteAnimations from '../components/SiteAnimations';
import ContactForm from '../components/ContactForm';
import { SubpageHero } from '../components/ReusableSections';

export const metadata = {
  title: 'Contact Us - Nitin Barad',
  description: "Let's build something exceptional together.",
};

export default function ContactUsPage() {
  return (
    <div className="page-wrapper">
      <SiteAnimations />
      <Header isHome={false} />
      <main>
        <SubpageHero
          subtitle="Contact Us"
          accentWord="Let’s Build"
          title="Something Exceptional Together"
        />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
