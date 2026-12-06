import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, MapPin, Menu, MessageCircle, Phone, Sparkles, X } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";

const CONTACT = {
  phoneDisplay: "+91 88855 88119",
  phoneHref: "tel:+918885588119",
  whatsappHref:
    "https://wa.me/918885588119?text=Hello%20Dasari%20Events%2C%20I%20would%20like%20to%20discuss%20an%20upcoming%20celebration.",
  address: "Netaji Nagar 4th Street, Nellore",
};

const images = {
  logo: "/dasari-logo.jpg",
  hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85",
  planner: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
  gallery: [
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
  ],
};

const services = [
  ["01", "The Full Story", "End-to-end planning for celebrations that feel entirely, unmistakably yours."],
  ["02", "The Gather", "Atmosphere, tablescapes, florals and all the little details guests remember."],
  ["03", "The Grand Gesture", "The moment-making: entrances, reveals and a room that takes its breath away."],
];

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

function BrandMark({ size = "nav" }) {
  return (
    <Link
      to="/"
      className="wordmark"
      data-testid={size === "footer" ? "footer-brand-link" : "brand-home-link"}
    >
      <img
        src={images.logo}
        alt="Dasari Events emblem"
        className={size === "footer" ? "brand-crest brand-crest-sm" : "brand-crest"}
      />
      <span>Dasari</span>
      <small>Events</small>
    </Link>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const links = [
    ["Services", "/services"],
    ["Gallery", "/gallery"],
    ["Contact", "/#contact"],
  ];

  return (
    <header className="site-nav" data-testid="site-navigation">
      <BrandMark />
      <nav className={open ? "nav-links is-open" : "nav-links"} data-testid="desktop-navigation">
        {links.map(([label, href]) => (
          <Link
            key={label}
            to={href}
            onClick={() => setOpen(false)}
            className={location.pathname === href ? "active" : ""}
            data-testid={`nav-${label.toLowerCase()}-link`}
          >
            {label}
          </Link>
        ))}
        <Link
          to="/#contact"
          onClick={() => setOpen(false)}
          className="nav-cta"
          data-testid="nav-consultation-link"
        >
          Plan your moment <ArrowUpRight size={15} />
        </Link>
      </nav>
      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        data-testid="mobile-menu-button"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

const Reveal = ({ children, className = "", delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

function Marquee() {
  return (
    <div className="marquee" aria-label="Dasari Events philosophy" data-testid="editorial-marquee">
      <div className="marquee-track">
        <span>We tackle every detail</span>
        <b>✦</b>
        <span>We make room for wonder</span>
        <b>✦</b>
        <span>We tackle every detail</span>
        <b>✦</b>
        <span>We make room for wonder</span>
        <b>✦</b>
      </div>
    </div>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 130]);
  return (
    <section className="hero" data-testid="hero-section">
      <motion.div
        className="hero-image"
        style={{ y, backgroundImage: `url(${images.hero})` }}
        data-testid="hero-image"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow hero-eyebrow">
          <span className="gold-line" /> The wedding planners
        </div>
        <h1 data-testid="hero-heading">
          <span className="mask-line">
            <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.25 }}>
              Your day.
            </motion.span>
          </span>
          <span className="mask-line">
            <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.4 }}>
              Unforgettable.
            </motion.span>
          </span>
        </h1>
        <p data-testid="hero-subtitle">
          From the first spark to the final toast, we create celebrations with a point of view.
        </p>
        <Link to="/#contact" className="gold-button" data-testid="hero-consultation-button">
          Begin your story <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="hero-meta">
        <span>Nellore · Weddings &amp; Celebrations</span>
        <span>We tackle every detail</span>
        <span className="scroll-note">
          <ChevronDown size={15} /> Scroll to explore
        </span>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="section services-preview" data-testid="services-section">
      <Reveal className="section-heading">
        <div>
          <div className="eyebrow">
            <span className="gold-line" /> How we work
          </div>
          <h2>
            Details make
            <br />
            <em>the difference.</em>
          </h2>
        </div>
        <p>We don’t just plan events. We compose them — with intention, instinct, and a little bit of magic.</p>
      </Reveal>
      <div className="service-grid">
        {services.map(([number, title, text], index) => (
          <Reveal key={number} delay={index * 0.1} className="service-card">
            <span className="service-number">{number}</span>
            <Sparkles size={19} className="service-icon" />
            <h3>{title}</h3>
            <p>{text}</p>
            <Link to="/services" data-testid={`service-${number}-link`}>
              Explore service <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PlannerFeature() {
  return (
    <section className="planner-feature" data-testid="planner-feature">
      <div className="planner-image-wrap">
        <img src={images.planner} alt="Elegant wedding table setting" data-testid="planner-image" />
        <span className="image-caption">A table set for a lifetime</span>
      </div>
      <Reveal className="planner-copy">
        <div className="eyebrow">
          <span className="gold-line" /> The Dasari difference
        </div>
        <h2>
          Good planning is invisible.
          <br />
          <em>Great planning is felt.</em>
        </h2>
        <p>
          There’s a quiet confidence to a Dasari celebration. Every transition is effortless. Every detail has a
          reason. You’re free to be fully present in the moment you’ve been waiting for.
        </p>
        <Link to="/services" className="text-link" data-testid="planner-services-link">
          Meet your planners <ArrowUpRight size={15} />
        </Link>
      </Reveal>
    </section>
  );
}

function GalleryPreview() {
  return (
    <section className="section gallery-preview" data-testid="gallery-preview">
      <Reveal className="section-heading">
        <div>
          <div className="eyebrow">
            <span className="gold-line" /> Recent work
          </div>
          <h2>
            Scenes from
            <br />
            <em>the extraordinary.</em>
          </h2>
        </div>
        <Link to="/gallery" className="text-link" data-testid="gallery-view-all-link">
          View the gallery <ArrowUpRight size={15} />
        </Link>
      </Reveal>
      <div className="gallery-grid">
        {images.gallery.slice(0, 3).map((image, i) => (
          <Reveal key={image} delay={i * 0.1} className={`gallery-tile tile-${i + 1}`}>
            <img src={image} alt={`Dasari celebration ${i + 1}`} data-testid={`gallery-image-${i + 1}`} />
            <span>Celebration / 0{i + 1}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact" data-testid="contact-section">
      <div className="contact-intro">
        <div className="eyebrow">
          <span className="gold-line" /> Let’s connect
        </div>
        <h2>
          Tell us
          <br />
          <em>everything.</em>
        </h2>
        <p>Have a date in mind or just a feeling? Call us directly, message on WhatsApp, or visit our studio.</p>
        <div className="contact-details">
          <div className="contact-detail-item">
            <span className="detail-label">Phone &amp; WhatsApp</span>
            <a href={CONTACT.phoneHref} data-testid="contact-phone-link">
              {CONTACT.phoneDisplay}
            </a>
          </div>
          <div className="contact-detail-item">
            <span className="detail-label">Studio Address</span>
            <span className="detail-value" data-testid="contact-address-text">
              {CONTACT.address}
            </span>
          </div>
        </div>
      </div>

      <Reveal className="contact-concierge-card" data-testid="contact-concierge-card">
        <div className="concierge-header">
          <img
            src={images.logo}
            alt="Dasari Events — The Wedding Planners"
            className="concierge-logo"
            data-testid="contact-official-logo"
          />
          <div>
            <span className="concierge-kicker">The Wedding Planners</span>
            <h3>Dasari Events</h3>
            <p className="concierge-motto">“We tackle every detail”</p>
          </div>
        </div>

        <div className="concierge-actions">
          <a href={CONTACT.phoneHref} className="gold-button concierge-btn" data-testid="contact-call-button">
            <span className="btn-label">
              <Phone size={15} /> Call {CONTACT.phoneDisplay}
            </span>
            <ArrowUpRight size={16} />
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button concierge-btn"
            data-testid="contact-whatsapp-button"
          >
            <span className="btn-label">
              <MessageCircle size={15} /> Chat on WhatsApp
            </span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="concierge-address" data-testid="concierge-address-box">
          <MapPin size={16} />
          <div>
            <span>Visit our studio</span>
            <strong>{CONTACT.address}</strong>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Home() {
  useLenis();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <ServicesPreview />
        <PlannerFeature />
        <GalleryPreview />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function InteriorPage({ type }) {
  useLenis();
  const isServices = type === "Services";
  return (
    <>
      <Nav />
      <main className="interior-page">
        <div className="interior-hero">
          <div className="eyebrow">
            <span className="gold-line" /> Dasari Events / {type}
          </div>
          <h1>
            {isServices ? (
              <>
                The art of
                <br />
                <em>the possible.</em>
              </>
            ) : (
              <>
                A little
                <br />
                <em>visual diary.</em>
              </>
            )}
          </h1>
          <p>
            {isServices
              ? "Considered planning, styling and production for celebrations with soul."
              : "A collection of imagined moments, waiting for your story to become real."}
          </p>
        </div>
        {isServices ? (
          <section className="section interior-services">
            {services.map(([number, title, text], index) => (
              <Reveal key={number} className="interior-service-row" delay={index * 0.1}>
                <span>{number}</span>
                <h2>{title}</h2>
                <p>{text}</p>
                <ArrowUpRight size={20} />
              </Reveal>
            ))}
          </section>
        ) : (
          <section className="section full-gallery">
            {images.gallery.map((image, i) => (
              <Reveal key={image} className={`gallery-tile tile-${(i % 3) + 1}`}>
                <img
                  src={image}
                  alt={`Celebration gallery ${i + 1}`}
                  data-testid={`full-gallery-image-${i + 1}`}
                />
                <span>Dasari / celebration 0{i + 1}</span>
              </Reveal>
            ))}
          </section>
        )}
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <BrandMark size="footer" />
        <p>We tackle every detail.</p>
        <span>{CONTACT.address}</span>
      </div>
      <div className="footer-legal" data-testid="footer-legal-notice">
        © {new Date().getFullYear()} Dasari Events™. All rights reserved. “Dasari Events”, “The Wedding Planners”,
        and the Dasari Events emblem are the intellectual property and trademarks of Dasari Events. Unauthorized
        reproduction or commercial use is prohibited.
      </div>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<InteriorPage type="Services" />} />
          <Route path="/gallery" element={<InteriorPage type="Gallery" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
