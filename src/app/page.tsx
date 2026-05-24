import Image from "next/image";
import SubmitForm from "./components/submit-form";
import ListingsGrid from "./listings-grid";

type ServiceCardProps = {
  num: string;
  title: string;
  description: string;
};

type ContactItemProps = {
  label: string;
  value: string;
  href?: string;
};

function ServiceCard({ num, title, description }: ServiceCardProps) {
  return (
    <div className="service-card">
      <p className="service-num">{num}</p>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function ContactItem({ label, value, href }: ContactItemProps) {
  return (
    <div className="contact-item">
      <p className="contact-item-label">{label}</p>
      <p className="contact-item-value">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {value}
          </a>
        ) : (
          value
        )}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <nav id="navbar">
        <a href="#hero" className="nav-logo" aria-label="JAYK ESTATES home">
          <Image
            src="/logo.png"
            alt="JAYK ESTATES logo"
            width={48}
            height={48}
            className="nav-logo-image"
          />
        </a>

        <ul className="nav-links">
          <li>
            <a href="#hero">Home</a>
          </li>
          <li>
            <a href="#listings">Listings</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <a
          href="https://wa.me/917760279121"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-wa-btn"
        >
          WhatsApp
        </a>
      </nav>

      <section id="hero">
        <div className="hero-bg" aria-hidden="true" />
        <MotionHeroOverlay />

        <div className="hero-content">
          <p className="hero-eyebrow">Premium Real Estate</p>

          <h1 className="hero-headline">
            Find Land That <br />
            <em>Becomes Legacy.</em>
          </h1>

          <p className="hero-sub">
            Trusted premium property deals across Bangalore and South India.
            Verified listings. Direct owner connections. Transparent
            transactions.
          </p>

          <div className="hero-ctas">
            <a href="#listings" className="btn-primary">
              Explore Listings
            </a>
            <a href="#submit" className="btn-outline-light">
              Sell Your Property
            </a>
          </div>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      <section id="listings">
        <div className="listings-header">
          <div>
            <p className="section-eyebrow">Featured Properties</p>
            <h2 className="section-title">
              Prime <em>Listings</em>
            </h2>
          </div>
        </div>

        <ListingsGrid />
      </section>

      <section id="services">
        <div className="listings-header">
          <div>
            <p className="section-eyebrow">Our Services</p>
            <h2 className="section-title">
              Built on <em>Trust</em>
            </h2>
          </div>
        </div>

        <ServicesGrid />
      </section>

      <section id="about">
        <div className="about-inner">
          <div className="about-content">
            <p className="section-eyebrow">About Us</p>
            <h2 className="section-title">
              Luxury Real Estate with <em>Integrity.</em>
            </h2>
            <p className="about-body">
              JAYK ESTATES was founded with a commitment to transparency,
              verified listings, and genuine property guidance. We help families
              and investors discover premium lands, homes, and opportunities
              across South India.
            </p>
          </div>
        </div>
      </section>

      <section id="submit">
        <SubmitForm />
      </section>

      <section id="contact">
        <ContactSection />
      </section>

      <footer>
        <FooterContent />
      </footer>
    </>
  );
}

function MotionHeroOverlay() {
  return <div className="hero-overlay" aria-hidden="true" />;
}

function ServicesGrid() {
  return (
    <div className="services-grid">
      <ServiceCard
        num="01"
        title="Plot Sales"
        description="Residential and commercial plots with verified documentation."
      />
      <ServiceCard
        num="02"
        title="Building Sales"
        description="Villas, houses, and apartments in prime locations."
      />
      <ServiceCard
        num="03"
        title="Property Promotion"
        description="Promote your property to serious verified buyers."
      />
      <ServiceCard
        num="04"
        title="Direct Owner Listings"
        description="No middlemen. Connect directly with buyers."
      />
    </div>
  );
}

function ContactSection() {
  return (
    <>
      <div className="listings-header">
        <div>
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="section-title">
            Let&apos;s Start a <em>Conversation.</em>
          </h2>
        </div>
      </div>

      <div className="contact-inner">
        <div className="contact-info">
          <ContactItem
            label="WhatsApp"
            value="+91 77602 79121"
            href="https://wa.me/917760279121"
          />
          <ContactItem
            label="Instagram"
            value="@jaykestates"
            href="https://www.instagram.com/jaykestates"
          />
          <ContactItem label="Location" value="Bangalore, Karnataka" />
        </div>

        {/* Removed boxed Bangalore/Karnataka/premium hub section */}
      </div>
    </>
  );
}

function FooterContent() {
  return (
    <>
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#hero" className="footer-logo">
            <span className="footer-logo-text">
              JAYK <span>ESTATES</span>
            </span>
          </a>
          <p className="footer-brand-desc">
            Premium real estate services with verified listings and trusted
            deals.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navigate</h4>
          <ul>
            <li>
              <a href="#hero">Home</a>
            </li>
            <li>
              <a href="#listings">Listings</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li>
              <a
                href="https://wa.me/917760279121"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/jaykestates"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © 2025 JAYK ESTATES. All rights reserved.
        </p>
      </div>
    </>
  );
}
