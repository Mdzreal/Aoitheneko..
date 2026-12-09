import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Cat,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Gamepad2,
  Heart,
  Instagram,
  Mail,
  Menu,
  Music2,
  Palette,
  Play,
  Send,
  Star,
  X,
  Youtube,
} from 'lucide-react';

type SocialKey = 'instagram' | 'tiktok' | 'youtube' | 'discord';

type GalleryFilter = 'All' | 'Illustrations' | 'Sketches' | 'Characters';

type Artwork = {
  title: string;
  note: string;
  category: Exclude<GalleryFilter, 'All'>;
  image: string;
  alt: string;
  className: string;
};

const links = {
  youtube: 'https://www.youtube.com/@goldcrystal977',
  tiktok: 'https://www.tiktok.com/@goldcrystal64',
  instagram: 'https://www.instagram.com/aoitheneko?avpt=MTYyN2MyOWlydHYxaw==',
  discord: 'https://discord.gg/XfycJgkDH',
};

const artworks: Artwork[] = [
  {
    title: 'Aoi & Leyorah',
    note: 'character illustration',
    category: 'Characters',
    image: '/aoi_and_leyorah.jpg',
    alt: 'Aoi and Leyorah in a cozy illustrated portrait',
    className: 'artwork-tall',
  },
  {
    title: 'Aoi in green',
    note: 'illustrated character study',
    category: 'Illustrations',
    image: '/aoi_is_saudi_and_she_proud.jpg',
    alt: 'Aoi smiling in a green illustrated outfit',
    className: 'artwork-tall artwork-shifted',
  },
  {
    title: 'Aoi smile',
    note: 'soft character sketch',
    category: 'Sketches',
    image: '/aoi_smile.jpg',
    alt: 'Aoi smiling in a soft pastel character drawing',
    className: 'artwork-square',
  },
  {
    title: 'A sunny walk',
    note: 'pastel duo illustration',
    category: 'Illustrations',
    image: '/leyorah_and_aoi_just_enjoying_grass.jpg',
    alt: 'Aoi and Leyorah enjoying a sunny grassy day',
    className: 'artwork-tall artwork-shifted-down',
  },
  {
    title: 'Chibi Aoi',
    note: 'chibi character illustration',
    category: 'Characters',
    image: '/chibi_cutie_aoi.jpg',
    alt: 'Chibi Aoi in a blue jacket against a pink starry background',
    className: 'artwork-square',
  },
  {
    title: 'Farmer Aoi',
    note: 'bright seasonal illustration',
    category: 'Illustrations',
    image: '/farmar_aoi.jpg',
    alt: 'Aoi wearing a yellow hat among oranges and green leaves',
    className: 'artwork-tall',
  },
  {
    title: 'Leyorah smile',
    note: 'playful character portrait',
    category: 'Characters',
    image: '/leyorah_evil_smile.jpg',
    alt: 'Leyorah with a playful smile in a close-up portrait',
    className: 'artwork-square',
  },
  {
    title: 'Sad Aoi',
    note: 'expressive mood study',
    category: 'Sketches',
    image: '/sad_aoi.jpg',
    alt: 'Aoi in a blue coat with a tender, teary expression',
    className: 'artwork-tall',
  },
];

const galleryFilters: GalleryFilter[] = ['All', 'Illustrations', 'Sketches', 'Characters'];

const socialItems: { key: SocialKey; label: string; href: string }[] = [
  { key: 'instagram', label: 'Instagram', href: links.instagram },
  { key: 'tiktok', label: 'TikTok', href: links.tiktok },
  { key: 'youtube', label: 'YouTube', href: links.youtube },
  { key: 'discord', label: 'Discord', href: links.discord },
];

function SocialIcon({ social, size = 21 }: { social: SocialKey; size?: number }) {
  if (social === 'instagram') return <Instagram size={size} strokeWidth={1.8} />;
  if (social === 'youtube') return <Youtube size={size} strokeWidth={1.8} />;
  if (social === 'tiktok') return <Music2 size={size} strokeWidth={1.8} />;
  return <Gamepad2 size={size} strokeWidth={1.8} />;
}

function CatAvatar() {
  return (
    <div className="avatar">
      <img className="avatar-image" src="/272acac7936b034d6d60103c77f42771~tplv-tiktokx-cropcenter_720_720.jpeg" alt="Aoi the neko wearing her blue witch hat" />
      <span className="avatar-sparkle sparkle-one"></span>
      <span className="avatar-sparkle sparkle-two"></span>
    </div>
  );
}

function DoodleCat({ className = '' }: { className?: string }) {
  return (
    <div className={`doodle-cat ${className}`} aria-hidden="true">
      <span className="doodle-ear left" />
      <span className="doodle-ear right" />
      <span className="doodle-eye left" />
      <span className="doodle-eye right" />
      <span className="doodle-nose" />
      <span className="doodle-tail" />
    </div>
  );
}

function ArtworkCard({ artwork, onClick }: { artwork: Artwork; onClick: () => void }) {
  return (
    <button type="button" className={`artwork-card ${artwork.className}`} onClick={onClick} aria-label={`Open ${artwork.title}`}>
      <span className="artwork-image-wrap"><img src={artwork.image} alt={artwork.alt} loading="lazy" /></span>
      <span className="artwork-image-shade" />
      <span className="artwork-caption"><strong>{artwork.title}</strong><small>{artwork.note}</small></span>
      <span className="artwork-open"><ArrowUpRight size={17} /></span>
    </button>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('All');
  const [activeArtwork, setActiveArtwork] = useState<number | null>(null);
  const visibleArtworks = galleryFilter === 'All' ? artworks : artworks.filter((artwork) => artwork.category === galleryFilter);

  useEffect(() => {
    document.body.style.overflow = activeArtwork !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeArtwork]);

  const showPrevious = () => setActiveArtwork((current) => current === null ? null : (current - 1 + visibleArtworks.length) % visibleArtworks.length);
  const showNext = () => setActiveArtwork((current) => current === null ? null : (current + 1) % visibleArtworks.length);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (activeArtwork === null) return;
      if (event.key === 'Escape') setActiveArtwork(null);
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div className="site-shell">
      <div className="background-art" aria-hidden="true" />

      <nav className="top-nav" aria-label="Main navigation">
        <a className="brand-mark" href="#home" onClick={() => setMobileMenuOpen(false)}>
          <span className="brand-dot"><Cat size={17} /></span>
          <span>Aoi <em>the neko</em></span>
        </a>
        <button type="button" className="mobile-menu-button" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`}>
          {['Home', 'About', 'Artwork', 'Videos', 'Socials', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}>{item}</a>
          ))}
        </div>
        <a className="nav-note" href={links.instagram} target="_blank" rel="noreferrer">new drawings <ArrowUpRight size={14} /></a>
      </nav>

      <main>
        <section id="home" className="hero-section content-width">
          <div className="profile-card paper-card">
            <div className="profile-topline"><span>AOI'S LITTLE WORLD</span><span>EST. 2024</span></div>
            <div className="profile-header">
              <CatAvatar />
              <div className="profile-copy">
                <p className="eyebrow">hello, friend <span>♡</span></p>
                <h1>Aoi <span>the neko</span></h1>
                <p className="profile-subtitle">Artist &amp; Content Creator</p>
                <p className="profile-intro">Drawing small joys, soft stories<br className="desktop-only" /> and a little bit of cat chaos.</p>
              </div>
              <div className="header-cat-note"><DoodleCat /><span>hi there!</span></div>
            </div>
            <div className="yellow-rule"><span></span></div>
            <div className="social-row" aria-label="Social links">
              {socialItems.map((social) => (
                <a className="social-square" key={social.key} href={social.href} target="_blank" rel="noreferrer" aria-label={`Visit Aoi on ${social.label}`} title={social.label}>
                  <SocialIcon social={social.key} />
                </a>
              ))}
            </div>
            <div className="hero-actions">
              <a className="wide-button" href={links.youtube} target="_blank" rel="noreferrer"><Youtube size={18} /> Watch my YouTube videos <ArrowUpRight size={15} /></a>
              <a className="wide-button" href={links.discord} target="_blank" rel="noreferrer"><Gamepad2 size={18} /> Join my Discord community <ArrowUpRight size={15} /></a>
              <a className="wide-button" href={links.tiktok} target="_blank" rel="noreferrer"><Music2 size={18} /> Follow me on TikTok <ArrowUpRight size={15} /></a>
              <a className="wide-button button-outline" href="#artwork"><Palette size={18} /> Explore my artwork <ArrowUpRight size={15} /></a>
            </div>
            <div className="profile-footnote"><span>made with care</span><Heart size={13} fill="currentColor" /><span>for curious hearts</span></div>
          </div>
          <div className="hero-side-note note-left"><span>draw<br />something<br />nice today</span><span className="scribble-arrow">↘</span></div>
          <div className="hero-side-note note-right"><Star size={16} fill="currentColor" /><span>stay<br />cozy</span></div>
        </section>

        <section id="about" className="about-section content-width section-block">
          <div className="section-kicker"><span>01</span><span>the person behind the doodles</span></div>
          <div className="about-layout">
            <div className="about-copy">
              <p className="eyebrow">a little about me</p>
              <h2>Welcome to my<br /><em>little creative world!</em></h2>
              <p>I'm Aoi the neko, an artist and content creator who loves drawing, creativity, and sharing my art with everyone.</p>
              <p>When I'm not filling sketchbooks, you'll find me making cozy videos, collecting cute references, and probably talking to a cat.</p>
              <div className="about-signature">aoi <span>♡</span></div>
            </div>
          </div>
        </section>

        <section id="artwork" className="artwork-section content-width section-block">
          <div className="section-heading-row">
            <div><div className="section-kicker"><span>02</span><span>sketches, stories &amp; soft colors</span></div><h2>Little pieces of <em>my world</em></h2></div>
            <span className="heading-note">tap a piece to peek closer <ArrowUpRight size={15} /></span>
          </div>
          <div className="gallery-filter-row" aria-label="Filter artwork by category">
            <span className="gallery-filter-label">view by</span>
            <div className="gallery-filters">
              {galleryFilters.map((filter) => (
                <button type="button" key={filter} className={galleryFilter === filter ? 'gallery-filter active' : 'gallery-filter'} aria-pressed={galleryFilter === filter} onClick={() => { setGalleryFilter(filter); setActiveArtwork(null); }}>{filter}</button>
              ))}
            </div>
          </div>
          <div className="gallery-grid">
            {visibleArtworks.map((artwork, index) => <ArtworkCard artwork={artwork} key={artwork.title} onClick={() => setActiveArtwork(index)} />)}
          </div>
          <div className="gallery-footer"><span><Flower2 size={17} /> Aoi's artwork collection</span><span>{visibleArtworks.length} pieces <span className="arrow-line">→</span></span></div>
        </section>

        <section id="videos" className="video-section content-width section-block">
          <div className="section-kicker"><span>03</span><span>come hang out while I draw</span></div>
          <div className="video-layout">
            <div className="video-copy"><p className="eyebrow">my YouTube corner</p><h2>Pull up a chair.<br /><em>Let's make something.</em></h2><p>Quiet drawing sessions, creative rambles, and tiny behind-the-scenes moments from my studio.</p><a className="text-link" href={links.youtube} target="_blank" rel="noreferrer">Visit my channel <ArrowUpRight size={16} /></a></div>
            <div className="video-placeholder"><div className="video-scribble">new video<br />coming soon</div><div className="play-button"><Play size={23} fill="currentColor" /></div><span className="video-placeholder-note">Add a real video ID here later</span><span className="video-corner-cat"><Cat size={31} /></span></div>
          </div>
        </section>

        <section id="socials" className="socials-section content-width section-block">
          <div className="socials-header"><div className="section-kicker"><span>04</span><span>find me in other corners</span></div><h2>Bring your own <em>cozy.</em></h2></div>
          <div className="social-cards">
            <a className="social-card social-instagram" href={links.instagram} target="_blank" rel="noreferrer"><span className="social-card-icon"><Instagram /></span><span><small>photos &amp; finished pieces</small><strong>Instagram</strong>@aoitheneko</span><ArrowUpRight /></a>
            <a className="social-card social-tiktok" href={links.tiktok} target="_blank" rel="noreferrer"><span className="social-card-icon"><Music2 /></span><span><small>tiny videos &amp; silly moments</small><strong>TikTok</strong>@goldcrystal64</span><ArrowUpRight /></a>
            <a className="social-card social-discord" href={links.discord} target="_blank" rel="noreferrer"><span className="social-card-icon"><Gamepad2 /></span><span><small>friends, art &amp; good vibes</small><strong>Discord</strong>come say hello</span><ArrowUpRight /></a>
          </div>
        </section>

        <section id="contact" className="contact-section content-width section-block">
          <div className="contact-card">
            <div className="contact-cat"><DoodleCat /><span>psst...</span></div>
            <div><p className="eyebrow">say hello</p><h2>Let's make a little<br /><em>magic together.</em></h2><p>For collaborations, questions, or just to share a cute cat picture, my social doors are always open.</p></div>
            <div className="contact-actions"><a className="wide-button" href={links.instagram} target="_blank" rel="noreferrer"><Send size={17} /> Message me on Instagram <ArrowUpRight size={15} /></a><span className="email-placeholder"><Mail size={16} /> contact email coming soon</span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer content-width">
        <div className="footer-top"><a className="brand-mark" href="#home"><span className="brand-dot"><Cat size={17} /></span><span>Aoi <em>the neko</em></span></a><p>Thanks for visiting my little world!</p><div className="footer-socials">{socialItems.map((social) => <a key={social.key} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}><SocialIcon social={social.key} size={17} /></a>)}</div></div>
        <div className="footer-bottom"><span>© 2024 Aoi the neko</span><span>drawn with warmth &amp; a little mischief</span><a href="#home">back to top ↑</a></div>
      </footer>

      {activeArtwork !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Artwork preview" onClick={() => setActiveArtwork(null)}>
          <button type="button" className="lightbox-close" onClick={() => setActiveArtwork(null)} aria-label="Close artwork preview"><X /></button>
          <button type="button" className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); showPrevious(); }} aria-label="Previous artwork"><ChevronLeft /></button>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-art"><img src={visibleArtworks[activeArtwork].image} alt={visibleArtworks[activeArtwork].alt} /></div>
            <div className="lightbox-meta"><span>{visibleArtworks[activeArtwork].category}</span><h3>{visibleArtworks[activeArtwork].title}</h3><p>Original artwork from Aoi's collection.</p><span>{activeArtwork + 1} / {visibleArtworks.length}</span></div>
          </div>
          <button type="button" className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); showNext(); }} aria-label="Next artwork"><ChevronRight /></button>
        </div>
      )}
    </div>
  );
}

export default App;
