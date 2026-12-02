import React, { useEffect, useState } from "react";

// import { artwork1, artwork2, artwork2_2, artwork3, artwork4, artwork4_4, artwork5, artwork6, artwork7, artwork8, artwork9 } from "./src/assets";
import artwork1 from "./src/assets/artwork1.jpg";
import artwork2 from "./src/assets/artwork2.jpg";
import artwork2_2 from "./src/assets/artwork2_2.jpg";
import artwork3 from "./src/assets/artwork3.jpg";
import artwork4 from "./src/assets/artwork4.jpg";
import artwork4_4 from "./src/assets/artwork4_4.jpg";
import artwork5 from "./src/assets/artwork5.jpg";
import artwork6 from "./src/assets/artwork6.jpg";
import artwork7 from "./src/assets/artwork7.jpg";
import artwork8 from "./src/assets/artwork8.jpg";
import artwork9 from "./src/assets/artwork9.jpg";
import artwork10 from "./src/assets/artwork10.jpeg";
import artwork10_10 from "./src/assets/artwork10_10.jpeg";
import artwork11 from "./src/assets/artwork11.jpeg";
import artwork11_11 from "./src/assets/artwork11_11.jpeg";
import artwork12 from "./src/assets/artwork12.jpeg";
import artwork12_12 from "./src/assets/artwork12_12.jpeg";
import artwork13 from "./src/assets/artwork13.jpeg";
import artwork13_13 from "./src/assets/artwork13_13.jpeg";
import heroImage from "./src/assets/hero.jpeg";
import profileImage from "./src/assets/profile.jpeg";

import {
  Menu,
  X,
  Mail,
  Check,
  Upload,
  Sparkles,
  Camera,
  Lightbulb,
  ArrowRight,
  Palette,
  Leaf,
  Mountain,
  Contrast,
  User,
} from "lucide-react";
const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap');
`;

function WhatsAppIcon({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.1L3 20l1.2-4.8a8.2 8.2 0 1 1 16-3.4Z" />
      <path d="M8.5 8.1c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.3 1.6 2.2 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.2-.8 1.6-.5.4-1.2.6-2 .4-1-.2-2.4-.9-3.8-2.1-1.1-1-2-2.3-2.3-3.3-.3-.9 0-1.7.6-2.8Z" />
    </svg>
  );
}
function InstagramIcon({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.4" cy="6.6" r="1.1" fill={color} stroke="none" />
    </svg>
  );
}
function FacebookIcon({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M13.5 22v-8.4h2.83l.42-3.28H13.5V8.2c0-.95.26-1.6 1.63-1.6h1.74V3.68C16.56 3.63 15.58 3.5 14.44 3.5c-2.36 0-3.98 1.44-3.98 4.08v2.74H7.6v3.28h2.86V22h3.04z" />
    </svg>
  );
}
function TwitterXIcon({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M18.24 3H21l-6.46 7.38L22.2 21h-6.17l-4.83-6.32L5.6 21H2.83l6.9-7.88L2 3h6.32l4.37 5.78L18.24 3zm-1.08 16.17h1.72L7.6 4.73H5.75l11.41 14.44z" />
    </svg>
  );
}

const PALETTES = [
  ["#2b2420", "#6b5236", "#b08d57", "#3a3128"],
  ["#1c2430", "#3d5266", "#8fa9bd", "#0e1319"],
  ["#241a17", "#5c3a2e", "#c98a4b", "#100b09"],
  ["#1a1f1c", "#3f5c48", "#9db98f", "#0c100d"],
  ["#2a1c22", "#6e2f3f", "#c97b6b", "#150c0f"],
  ["#20232a", "#4a5568", "#c0a875", "#0f1013"],
];
function Brush({ w = 90, color = "var(--gold)" }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "block",
        width: w,
        height: 1,
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        margin: "12px 0",
      }}
    />
  );
}
function ArtPlaceholder({ seed = 0, ratio = "4/5", className = "" }) {
  const p = PALETTES[seed % PALETTES.length];
  const id = `g${seed}`;
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      style={{ width: "100%", aspectRatio: ratio, display: "block" }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p[0]} />
          <stop offset="55%" stopColor={p[1]} />
          <stop offset="100%" stopColor={p[2]} />
        </linearGradient>
        <filter id={`n${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012"
            numOctaves="2"
            seed={seed}
            result="n"
          />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0"
          />
        </filter>
      </defs>
      <rect width="400" height="500" fill={`url(#${id})`} />
      <rect width="400" height="500" filter={`url(#n${seed})`} />
      <circle
        cx={80 + ((seed * 37) % 240)}
        cy={120 + ((seed * 61) % 260)}
        r={70 + ((seed * 13) % 60)}
        fill={p[3]}
        opacity="0.35"
      />
    </svg>
  );
}
function ArtworkImage({ art, ratio = "4/5", className = "" }) {
  if (art.images && art.images.length > 0)
    return (
      <img
        src={art.images[0]}
        alt={art.title}
        className={className}
        style={{
          width: "100%",
          aspectRatio: ratio,
          display: "block",
          objectFit: "cover",
        }}
      />
    );
  return <ArtPlaceholder seed={art.seed} ratio={ratio} className={className} />;
}

// Edit this array to change products. Put image paths inside each `images` array.
const INITIAL_ARTWORKS = [
  {
    id: 1,
    title: "The Strong Whale",
    category: "Portraits",
    medium: "Oil on canvas",
    size: "24 x 30 in",
    desc: "Original hand-painted art, High-quality acrylic colors, Perfect as a unique gift for nature.",
    seed: 0,
    images: [artwork1],
    active: true,
  },
  {
    id: 2,
    title: "Harmony of the Trees",
    category: "Portraits",
    medium: "Charcoal & gold leaf",
    size: "18 x 24 in",
    desc: "Harmony of the Trees: A Textured Acrylic Masterpiece This abstract artwork captures the striking harmony between nature and bold contrasts. The piece is crafted using high-quality acrylic paints, featuring leaves in vivid red and deep black. What makes this painting truly unique is its textured, raised relief, which gives the leaves a tactile, three-dimensional feel against the coarse, cream-colored background. A modern art piece that adds energy and elegance to any interior space",
    seed: 4,
    images: [artwork2, artwork2_2],
    active: true,
  },
  {
    id: 9,
    title: "Sea Serenity ",
    category: "Nature",
    medium: "Oil on canvas",
    size: "40 x 30 in",
    desc: "An acrylic painting inspired by the calmness of the sea and the beauty of the coast, featuring soft blue tones and peaceful details that create a sense of relaxation and tranquility.",
    seed: 1,
    images: [artwork12, artwork12_12],
    active: true,
  },
  {
    id: 10,
    title: "Peace, simplicity & tranquility",
    category: "Nature",
    medium: "Oil on canvas",
    size: "50 x 40 in",
    desc: "A serene acrylic artwork featuring a small house surrounded by calm water, a vibrant red tree, and a small boat. The soft beige and deep blue tones create a peaceful, minimalist atmosphere.",
    seed: 1,
    images: [artwork13_13, artwork13],
    active: true,
  },
  {
    id: 3,
    title: "Textural Abstract",
    category: "Landscapes",
    medium: "Acrylic on canvas",
    size: "20 x 28 in",
    desc: "It is an abstract painting that relies primarily on the contrast in both color and texture.",
    seed: 1,
    images: [artwork3],
    active: true,
  },
  {
    id: 4,
    title: "IntoHarmony of the Trees",
    category: "Nature",
    medium: "Oil on canvas",
    size: "24 x 32 in",
    desc: "Harmony of the Trees: A Textured Acrylic Masterpiece This abstract artwork captures the striking harmony between nature and bold contrasts. The piece is crafted using high-quality acrylic paints, featuring leaves in vivid red and deep black. What makes this painting truly unique is its textured, raised relief, which gives the leaves a tactile, three-dimensional feel against the coarse, cream-colored background. A modern art piece that adds energy and elegance to any interior space",
    seed: 3,
    images: [artwork4, artwork4_4],
    active: true,
  },
  {
    id: 11,
    title: " Flow of Colors",
    category: "Abstract",
    medium: "Mixed media on canvas",
    size: "40 × 50  in",
    desc: "An abstract artwork featuring a soft combination of warm beige, black, terracotta, copper, and light blue, with flowing lines and textured details that add depth and character. It complements calm, modern interiors and brings a warm, artistic touch to any space. Perfect for your home or as a unique gift",
    seed: 5,
    images: [artwork11, artwork11_11],
    active: true,
  },
  {
    id: 14, // was a duplicate id (10) — fixed so each product opens correctly
    title: "Pearl Shell",
    category: "Abstract",
    medium: "Mixed media on canvas",
    size: "10 × 10 in",
    desc: "Hand-painted with acrylic paint ,A little piece of the sea",
    seed: 5,
    images: [artwork10, artwork10_10],
    active: true,
  },
  {
    id: 5,
    title: "Your name or the name of someone you love",
    category: "Abstract",
    medium: "Mixed media on canvas",
    size: "15 x 21 in",
    desc: "More than just a painting, it’s the embodiment of your name’s beauty! A piece of art designed within a frame, where creativity meets a personal touch to create a masterpiece worthy of you or your loved ones. Every detail in this frame is carefully crafted to be a timeless memory",
    seed: 5,
    images: [artwork5],
    active: true,
  },
  {
    id: 15, // was a duplicate id (9) — fixed so each product opens correctly
    title: "Your name or the name of someone you love",
    category: "Abstract",
    medium: "Mixed media on canvas",
    size: "15 x 21 in",
    desc: "More than just a painting, it’s the embodiment of your name’s beauty! A piece of art designed within a frame, where creativity meets a personal touch to create a masterpiece worthy of you or your loved ones. Every detail in this frame is carefully crafted to be a timeless memory",
    seed: 5,
    images: [artwork9],
    active: true,
  },
  {
    id: 7,
    title: "Your name or the name of someone you love",
    category: "Black & White",
    medium: "Charcoal on paper",
    size: "15 x 21 in",
    desc: "More than just a painting, it’s the embodiment of your name’s beauty! A piece of art designed within a frame, where creativity meets a personal touch to create a masterpiece worthy of you or your loved ones. Every detail in this frame is carefully crafted to be a timeless memory",
    seed: 2,
    images: [artwork7],
    active: true,
  },
  {
    id: 6,
    title: "The magic of the deep",
    category: "Portraits",
    medium: "Ink & wash",
    size: "16 x 20 in",
    desc: "Not just a bookmark, but a small piece of art accompanying your journey through pages. A handmade bookmark, designed to carry my artistic touch in every book you read. Because reading is an art, enjoy it with a special creative touch",
    seed: 4,
    images: [artwork6],
    active: true,
  },
  {
    id: 8,
    title: "Your name or the name of someone you love",
    category: "Nature",
    medium: "Oil on canvas",
    size: "18 x 24 in",
    desc: "Make your book a reflection of you! An artistic bookmark customized with your name or the name of someone you love. A unique piece blending my artistic touch with the personal essence of a name, making every page turn a special experience. A memorable gift for every book lover",
    seed: 1,
    images: [artwork8],
    active: true,
  },
];

// Edit these values directly to change the artist/profile/site contact information.
const OWNER_INITIAL = {
  name: "Esraa Mosad",
  tag: "every piece tells a story ",
  bio: "I’m Esraa. I love letting art tell my story, turning every color into a story and every painting into a memory, while leaving a beautiful impact in every home",
  artworks: 128,
  followers: "5.8K",
  following: 256,
  rating: "98%",
  email: "Esoomosad584@gmail.com",
  phone: "01100672454",
  avatar: profileImage,
  heroImage,
};

// Edit social URLs/numbers here.
const SOCIAL_INITIAL = {
  whatsapp: "01100672454",
  instagram:
    "https://www.instagram.com/wildsoul.esraa?igsh=bnhjNjNxaXdsb2Nm&igsi=bnhjNjNxaXdsb2Nm&utm_source=qr",
  facebook: "https://www.facebook.com/share/1MqvFcb3oU/?mibextid=wwXIfr",
  twitter: "https://x.com/esraa88686223?s=11",
};

const NAVY = "#10263F";
const GOLD = "#C99A55";

// Egyptian number like 01100672454 must become 201100672454 for wa.me to work.
function whatsappNumber(raw) {
  let d = (raw || "").replace(/[^\d]/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "20" + d.slice(1);
  return d;
}

// Opens the WhatsApp chat directly on the number, with an optional prefilled message.
function whatsappHref(raw, message = "") {
  if (!raw) return "";
  if (raw.includes("http")) return raw;
  const n = whatsappNumber(raw);
  if (!n) return "";
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

// mailto: opens the visitor's mail app directly.
function emailHref(to, subject, body) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function openEmail(href) {
  window.location.href = href;
}

function slugify(t) {
  return String(t)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
// Same rule is used by generate-art-pages.mjs, so links match the static preview pages.
function artSlug(art) {
  return `${slugify(art.title)}-${art.id}`;
}

// Public link of the painting's own page. WhatsApp reads this page's preview tags
// (image + title) and shows them as the link card, like the example screenshot.
function artPageUrl(art) {
  return `${window.location.origin}/p/${artSlug(art)}/`;
}

function artworkDetailsText(art) {
  return [
    `Painting: ${art.title.trim()}`,
    `Category: ${art.category}`,
    `Medium: ${art.medium}`,
    `Size: ${art.size}`,
  ].join("\n");
}

function artWhatsAppLink(art) {
  const msg = `Hello, I'd like to know more about this piece "${art.title.trim()}":\n${artPageUrl(art)}`;
  return whatsappHref(SOCIAL_INITIAL.whatsapp, msg);
}

function artEmailLink(art) {
  const first = OWNER_INITIAL.name.split(" ")[0];
  const body =
    `Hello ${first},\n\nI'd like to know more about this piece:\n\n` +
    `${artworkDetailsText(art)}\n${artPageUrl(art)}\n\nThank you!`;
  return emailHref(OWNER_INITIAL.email, `Inquiry — ${art.title.trim()}`, body);
}

// Solid palette glyph (replaces the filled lucide icon that rendered as a blob).
function PaletteGlyph({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M24 4C12.4 4 3 12.5 3 23c0 10 8.5 18 19 18 2.6 0 4-1.6 4-3.6 0-1-.4-1.8-1-2.6-.6-.8-.9-1.4-.9-2.3 0-1.8 1.5-3.2 3.4-3.2H34c6.1 0 11-4.6 11-10.4C45 11.6 35.6 4 24 4Z"
        fill={NAVY}
      />
      <circle cx="13" cy="24" r="3.2" fill="#F5F0E6" />
      <circle cx="16" cy="14" r="3.2" fill="#F5F0E6" />
      <circle cx="26" cy="10.5" r="3.2" fill="#F5F0E6" />
      <circle cx="35.5" cy="15.5" r="3.2" fill="#F5F0E6" />
      <path
        d="M45 3L31 20"
        stroke={GOLD}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Decorated({ children }) {
  return (
    <div className="gallery-page">
      <div className="gallery-art-backdrop" aria-hidden="true">
        <div className="paint-wash paint-wash-warm" />
        <div className="paint-wash paint-wash-blue" />
        <div className="paint-swipe paint-swipe-mobile-a" />
        <div className="paint-swipe paint-swipe-mobile-b" />
        <div className="paint-dots paint-dots-left">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="paint-dots paint-dots-right">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <svg className="palette-watermark" viewBox="0 0 320 280" fill="none">
          <path
            d="M160 18C79 18 20 72 20 145c0 65 48 116 111 116h17c18 0 28-15 22-31-5-13 4-27 18-27h19c51 0 93-38 93-88C300 62 238 18 160 18Z"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <circle
            cx="91"
            cy="111"
            r="15"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="130"
            cy="70"
            r="15"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="190"
            cy="64"
            r="15"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="242"
            cy="105"
            r="15"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M45 183c31 18 61 27 91 25"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <div className="studio-note">
          <span>WILD SOUL</span>
          <span>ART · COLOR · EXPRESSION</span>
        </div>
        <div className="mobile-art-signature">
          <span className="signature-spark">✳</span>
          <span>MADE WITH SOUL</span>
          <span className="signature-spark">✳</span>
        </div>
      </div>
      <div className="gallery-content">{children}</div>
    </div>
  );
}

function ArtworkCard({ art, go }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="art-card fade-in">
      <div
        style={{ position: "relative", cursor: "pointer" }}
        onClick={() => setOpen((o) => !o)}
      >
        <ArtworkImage art={art} ratio="5/6" />
        {!open && (
          <div className="wa-hover">
            <a
              href={artWhatsAppLink(art)}
              target="_blank"
              rel="noreferrer"
              className="wa-pill"
              onClick={(e) => e.stopPropagation()}
            >
              <WhatsAppIcon size={19} /> Chat on WhatsApp
            </a>
            <ArrowRight size={15} color={GOLD} />
          </div>
        )}
        <div className={"contact-overlay" + (open ? " open" : "")}>
          <button
            type="button"
            className="close-x"
            title="Close"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
          >
            <X size={15} />
          </button>
          <div className="contact-title">Ask about this piece</div>
          <a
            href={artWhatsAppLink(art)}
            target="_blank"
            rel="noreferrer"
            className="cbtn cbtn-wa"
            onClick={(e) => e.stopPropagation()}
          >
            <WhatsAppIcon size={20} /> Chat on WhatsApp
          </a>
          <a
            href={artEmailLink(art)}
            className="cbtn cbtn-mail"
            onClick={(e) => e.stopPropagation()}
          >
            <Mail size={18} /> Send an Email
          </a>
          <button
            type="button"
            className="cbtn-link"
            onClick={(e) => {
              e.stopPropagation();
              go("product", art.id);
            }}
          >
            View details →
          </button>
        </div>
      </div>
      <div className="art-foot">
        <div className="art-foot-copy">
          <div
            className="art-title"
            onClick={() => go("product", art.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                go("product", art.id);
              }
            }}
          >
            {art.title.trim()}
          </div>
          <span className="art-category">{art.category}</span>
        </div>
        <button
          type="button"
          className="art-view"
          aria-label={`View ${art.title}`}
          onClick={() => go("product", art.id)}
        >
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}

function Navigation({ go, page, menuOpen, setMenuOpen }) {
  const links = [
    ["home", "Home"],
    ["shop", "Shop"],
    ["artist", "Artist"],
    ["custom", "Custom Art"],
  ];
  return (
    <header
      style={{
        borderBottom: "1px solid var(--line)",
        position: "sticky",
        top: 0,
        background: "var(--paper)",
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          onClick={() => go("home")}
          className="disp"
          style={{
            fontSize: 26,
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: "-.03em",
          }}
        >
          Wild Soul.
        </div>
        <nav
          style={{ display: "flex", gap: 30, alignItems: "center" }}
          className="desktop-nav"
        >
          {links.map(([id, label]) => (
            <div
              key={id}
              className="navlink"
              onClick={() => go(id)}
              style={{ display: "none" }}
              data-nav
            >
              {label}
              {page === id && <Brush w={label.length * 6} />}
            </div>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a
            href={whatsappHref(SOCIAL_INITIAL.whatsapp)}
            target="_blank"
            rel="noreferrer"
            title="Chat on WhatsApp"
            className="circle-btn"
            style={{ width: 36, height: 36 }}
          >
            <WhatsAppIcon size={18} />
          </a>
          <div
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ cursor: "pointer" }}
            className="burger"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </div>
        </div>
      </div>
      <style>{`@media (min-width: 820px) { [data-nav] { display: block !important; } .burger { display: none !important; } }`}</style>
      {menuOpen && (
        <div
          style={{
            borderTop: "1px solid var(--line)",
            padding: "14px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {links.map(([id, label]) => (
            <div
              key={id}
              onClick={() => go(id)}
              style={{ fontSize: 14, fontWeight: 500 }}
            >
              {label}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

export default function WildSoul() {
  const [page, setPage] = useState("home");
  const [selectedId, setSelectedId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [category, setCategory] = useState("All");

  // Static website content. Edit the constants at the top of this file to change the site.
  const artworks = INITIAL_ARTWORKS;
  const ownerInfo = OWNER_INITIAL;
  const socialLinks = SOCIAL_INITIAL;

  function go(p, id = null) {
    const art = id != null ? artworks.find((a) => a.id === id) : null;
    const url =
      p === "product" && art
        ? `#/p/${artSlug(art)}`
        : window.location.pathname + window.location.search;
    window.history.pushState(
      { artify: true, page: p, selectedId: id },
      "",
      url,
    );
    setPage(p);
    setSelectedId(id);
    setMenuOpen(false);
  }

  useEffect(() => {
    // Open a painting directly from a shared link like  /#/p/the-strong-whale-1
    const m = window.location.hash.match(/^#\/p\/([^/?]+)/);
    const linked = m ? artworks.find((a) => artSlug(a) === m[1]) : null;
    if (linked) {
      window.history.replaceState(
        { artify: true, page: "product", selectedId: linked.id },
        "",
        window.location.href,
      );
      setPage("product");
      setSelectedId(linked.id);
    } else {
      window.history.replaceState(
        { artify: true, page: "home", selectedId: null },
        "",
        window.location.href,
      );
    }

    function handlePopState(event) {
      const state = event.state;
      if (!state?.artify) return;
      setPage(state.page || "home");
      setSelectedId(state.selectedId ?? null);
      setMenuOpen(false);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo?.({ top: 0, behavior: "smooth" });
  }, [page, selectedId]);

  function flash(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  }

  // Custom art request → opens WhatsApp chat or the mail app, prefilled.
  function submitCustomRequest(details, channel) {
    const subjectLine =
      details.mode === "photo"
        ? `Custom portrait request — ${details.style}`
        : "Custom art request";
    const lines =
      details.mode === "photo"
        ? [
            `Order type: Custom portrait from a photo`,
            `Photo of: ${details.subject === "myself" ? "Myself" : "A loved one / family member"}`,
            `Style: ${details.style}`,
            `Orientation: ${details.orientation}`,
            `Special details: ${details.details || "—"}`,
            channel === "whatsapp"
              ? `Reference photos: ${details.photosCount || 0} (I'll send them here in the chat)`
              : `Reference photos: ${details.photosCount || 0} (I'll attach them to this email)`,
          ]
        : [`Idea: ${details.idea}`, `Orientation: ${details.orientation}`];
    if (details.email) lines.push(``, `Contact email: ${details.email}`);

    if (channel === "whatsapp") {
      const text = `Hello ${ownerInfo.name.split(" ")[0]}, I'd like a custom artwork.\n\n${lines.join("\n")}`;
      window.open(whatsappHref(socialLinks.whatsapp, text), "_blank");
    } else {
      openEmail(
        emailHref(
          ownerInfo.email,
          subjectLine,
          `Hello ${ownerInfo.name.split(" ")[0]},\n\n${lines.join("\n")}\n`,
        ),
      );
    }
    flash(
      channel === "whatsapp" ? "Opening WhatsApp…" : "Opening your email app…",
    );
  }

  const categories = [
    "All",
    ...Array.from(new Set(artworks.map((a) => a.category))),
  ];
  const shown =
    category === "All"
      ? artworks
      : artworks.filter((a) => a.category === category);

  return (
    <div
      style={{
        "--ink": "#1C1815",
        "--paper": "#F5F0E6",
        "--card": "#FFFDF9",
        "--gold": "#C99A55",
        "--gold-deep": "#8A6D3F",
        "--line": "#E4DCC8",
        "--muted": "#8B8073",
        "--navy": NAVY,
      }}
    >
      <style>{`
        ${FONTS}
        * { box-sizing: border-box; }
        .af { font-family: 'Inter', sans-serif; background: var(--paper); color: var(--ink); min-height: 100vh; }
        .af h1, .af h2, .af h3, .af .disp { font-family: 'Fraunces', serif; }
        .af a { text-decoration: none; color: inherit; }
        .btn { cursor: pointer; border: none; font-family: 'Inter', sans-serif; font-weight: 600; letter-spacing: 0.01em; transition: opacity .15s ease, transform .15s ease; }
        .btn:hover { opacity: 0.85; }
        .btn:active { transform: scale(0.98); }
        .btn-dark { background: var(--ink); color: var(--paper); padding: 13px 26px; border-radius: 4px; }
        .btn-outline { background: transparent; color: var(--ink); border: 1.5px solid var(--ink); padding: 11.5px 26px; border-radius: 4px; }
        .btn-gold { background: var(--gold); color: #fff; padding: 13px 26px; border-radius: 4px; }
        .input { width: 100%; padding: 12px 14px; border: 1.5px solid var(--line); border-radius: 4px; background: #fff; font-family: 'Inter'; font-size: 14px; }
        .input:focus { outline: none; border-color: var(--gold); }
        .card { background: var(--card); border: 1px solid var(--line); }
        .eyebrow { font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold-deep); font-weight: 600; }
        .navlink { font-size: 13.5px; font-weight: 500; letter-spacing: .01em; padding-bottom: 4px; cursor: pointer; }
        .fade-in { animation: fadeIn .4s ease both; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { .fade-in { animation: none; } }
        .af :focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }

        /* Art gallery presentation */
        .gallery-page {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background-color: #F5F0E6;
          background-image:
            radial-gradient(ellipse at 8% 10%, rgba(201,154,85,.075), transparent 28%),
            radial-gradient(ellipse at 92% 42%, rgba(16,38,63,.045), transparent 26%),
            repeating-linear-gradient(0deg, rgba(113,91,61,.018) 0px, rgba(113,91,61,.018) 1px, transparent 1px, transparent 5px),
            repeating-linear-gradient(90deg, rgba(113,91,61,.012) 0px, rgba(113,91,61,.012) 1px, transparent 1px, transparent 6px);
        }
        .gallery-content {
          position: relative;
          z-index: 1;
        }
        .gallery-art-backdrop {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
          color: ${NAVY};
        }
        .paint-wash {
          position: absolute;
          width: 360px;
          height: 270px;
          border-radius: 48% 52% 61% 39% / 45% 38% 62% 55%;
          filter: blur(2px);
          opacity: .34;
          transform: rotate(-18deg);
        }
        .paint-wash-warm {
          top: 100px;
          left: -215px;
          background:
            radial-gradient(ellipse at 45% 50%, rgba(201,154,85,.19), transparent 68%),
            radial-gradient(ellipse at 70% 35%, rgba(184,137,91,.12), transparent 58%);
        }
        .paint-wash-blue {
          top: 420px;
          right: -250px;
          width: 430px;
          height: 320px;
          opacity: .26;
          transform: rotate(22deg);
          background:
            radial-gradient(ellipse at 45% 50%, rgba(37,75,111,.17), transparent 67%),
            radial-gradient(ellipse at 70% 35%, rgba(201,154,85,.13), transparent 58%);
        }
        .paint-swipe {
          position: absolute;
          display: none;
          pointer-events: none;
          border-radius: 55% 45% 52% 48%;
          mix-blend-mode: multiply;
        }
        .paint-swipe-mobile-a {
          top: 145px;
          right: -76px;
          width: 245px;
          height: 76px;
          transform: rotate(-24deg);
          background:
            repeating-linear-gradient(171deg,
              rgba(41,74,104,.23) 0 2px,
              rgba(41,74,104,.10) 3px 5px,
              transparent 6px 11px);
          mask-image: linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
        }
        .paint-swipe-mobile-b {
          top: 530px;
          left: -92px;
          width: 235px;
          height: 82px;
          transform: rotate(18deg);
          background:
            repeating-linear-gradient(8deg,
              rgba(181,139,75,.27) 0 2px,
              rgba(181,139,75,.11) 3px 6px,
              transparent 7px 12px);
          mask-image: linear-gradient(90deg, transparent 0%, #000 20%, #000 80%, transparent 100%);
        }
        .mobile-art-signature { display: none; }
        .palette-watermark {
          position: absolute;
          width: clamp(220px, 27vw, 390px);
          height: auto;
          top: 350px;
          right: max(-110px, calc((100vw - 1480px) / 2 - 175px));
          opacity: .075;
          transform: rotate(-17deg);
        }
        .paint-dots {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 9px;
          opacity: .54;
        }
        .paint-dots i {
          display: block;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          box-shadow: 0 2px 5px rgba(16,38,63,.10);
        }
        .paint-dots-left {
          top: 270px;
          left: max(22px, calc((100vw - 1480px) / 2 - 2px));
          transform: rotate(-12deg);
        }
        .paint-dots-right {
          top: 720px;
          right: max(25px, calc((100vw - 1480px) / 2 + 12px));
          transform: rotate(13deg);
        }
        .paint-dots i:nth-child(1) { width: 7px; height: 7px; background: #B58B4B; }
        .paint-dots i:nth-child(2) { width: 12px; height: 12px; background: #294A68; }
        .paint-dots i:nth-child(3) { width: 8px; height: 8px; background: #A75D45; }
        .paint-dots i:nth-child(4) { width: 10px; height: 10px; background: #66785C; }
        .paint-dots i:nth-child(5) { width: 6px; height: 6px; background: #D1B98E; }
        .studio-note {
          position: absolute;
          top: 590px;
          left: max(22px, calc((100vw - 1480px) / 2 - 4px));
          display: flex;
          flex-direction: column;
          gap: 5px;
          color: ${NAVY};
          opacity: .38;
          transform: rotate(-90deg);
          transform-origin: left top;
          white-space: nowrap;
        }
        .studio-note span:first-child {
          font-family: 'Fraunces', Georgia, serif;
          font-size: 11px;
          letter-spacing: .24em;
        }
        .studio-note span:last-child {
          font-size: 7px;
          font-weight: 700;
          letter-spacing: .2em;
        }
        /* Quiet gallery details instead of loose brush scribbles */
        .gallery-page::before,
        .gallery-page::after {
          content: "";
          position: absolute;
          z-index: 0;
          pointer-events: none;
          width: 230px;
          height: 230px;
          border: 1px solid rgba(181,139,75,.20);
          border-radius: 50%;
        }
        .gallery-page::before {
          top: 175px;
          left: -174px;
          box-shadow:
            0 0 0 14px rgba(181,139,75,.035),
            0 0 0 29px rgba(181,139,75,.025);
        }
        .gallery-page::after {
          top: 410px;
          right: -184px;
          width: 260px;
          height: 260px;
          border-color: rgba(16,38,63,.10);
          box-shadow:
            0 0 0 13px rgba(16,38,63,.025),
            0 0 0 28px rgba(16,38,63,.018);
        }
        .gallery-side-mark {
          position: absolute;
          z-index: 0;
          top: 235px;
          right: max(22px, calc((100vw - 1540px) / 2 - 34px));
          width: 1px;
          height: 74px;
          background: linear-gradient(180deg, transparent, rgba(181,139,75,.65), transparent);
          pointer-events: none;
        }
        .gallery-side-mark::before,
        .gallery-side-mark::after {
          content: "";
          position: absolute;
          left: -3px;
          width: 7px;
          height: 7px;
          border: 1px solid rgba(181,139,75,.65);
          transform: rotate(45deg);
          background: #F5F0E6;
        }
        .gallery-side-mark::before { top: 10px; }
        .gallery-side-mark::after { bottom: 10px; }
        @media (max-width: 760px) {
          .gallery-page {
            background-color: #F5F0E6;
            background-image:
              radial-gradient(ellipse at 0% 8%, rgba(201,154,85,.17), transparent 34%),
              radial-gradient(ellipse at 100% 34%, rgba(41,74,104,.11), transparent 31%),
              radial-gradient(ellipse at 0% 76%, rgba(167,93,69,.075), transparent 30%),
              repeating-linear-gradient(0deg, rgba(113,91,61,.026) 0px, rgba(113,91,61,.026) 1px, transparent 1px, transparent 4px),
              repeating-linear-gradient(90deg, rgba(113,91,61,.018) 0px, rgba(113,91,61,.018) 1px, transparent 1px, transparent 5px);
          }
          .gallery-page::before {
            top: 215px;
            left: -178px;
            width: 255px;
            height: 255px;
            border-color: rgba(181,139,75,.34);
            box-shadow: 0 0 0 12px rgba(181,139,75,.075), 0 0 0 25px rgba(181,139,75,.045);
          }
          .gallery-page::after {
            top: 670px;
            right: -190px;
            width: 275px;
            height: 275px;
            border-color: rgba(41,74,104,.20);
            box-shadow: 0 0 0 13px rgba(41,74,104,.055), 0 0 0 27px rgba(41,74,104,.03);
          }
          .gallery-side-mark { display: none; }
          .palette-watermark {
            width: 225px;
            right: -72px;
            top: 390px;
            opacity: .105;
            transform: rotate(-22deg);
          }
          .paint-dots-left { left: 15px; top: 190px; gap: 11px; transform: scale(1.05) rotate(-12deg); opacity: .78; }
          .paint-dots-right { display: flex; right: 17px; top: 745px; gap: 10px; opacity: .72; }
          .studio-note { display: none; }
          .paint-wash { opacity: .43; filter: blur(1px); }
          .paint-wash-warm { top: 65px; left: -185px; }
          .paint-wash-blue { top: 460px; right: -230px; opacity: .34; }
          .paint-swipe { display: block; }
          .mobile-art-signature {
            position: absolute;
            top: 315px;
            left: 16px;
            display: flex;
            align-items: center;
            gap: 7px;
            color: rgba(16,38,63,.52);
            font-size: 7px;
            font-weight: 800;
            letter-spacing: .22em;
            transform: rotate(-90deg);
            transform-origin: left top;
            white-space: nowrap;
          }
          .signature-spark { color: #B58B4B; font-size: 12px; }
        }
        .collection-intro {
          text-align: center;
          padding: 18px 16px 34px;
          margin: 0 auto 26px;
          max-width: 780px;
          position: relative;
        }
        .collection-kicker {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          color: #9A7948;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .24em;
        }
        .collection-kicker-line {
          width: 34px;
          height: 1px;
          background: linear-gradient(90deg, transparent, ${GOLD});
        }
        .collection-kicker-line:last-child {
          transform: scaleX(-1);
        }
        .collection-title {
          margin: 15px 0 8px;
          color: ${NAVY};
          font-family: 'Fraunces', Georgia, serif;
          font-size: clamp(30px, 4vw, 48px);
          font-weight: 500;
          line-height: 1.12;
          letter-spacing: -.035em;
        }
        .collection-note {
          margin: 0 auto;
          max-width: 500px;
          color: #81786C;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          line-height: 1.8;
          letter-spacing: .015em;
        }
        .collection-ornament {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin: 20px auto 0;
        }
        .collection-ornament span {
          width: 36px;
          height: 1px;
          background: rgba(181,139,75,.55);
        }
        .collection-ornament i {
          display: block;
          width: 7px;
          height: 7px;
          border: 1px solid ${GOLD};
          transform: rotate(45deg);
        }

        .art-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
          align-items: stretch;
        }
        .art-card {
          min-width: 0;
          border-radius: 5px;
          overflow: hidden;
          background: #FFFCF6;
          border: 1px solid rgba(181,139,75,.24);
          box-shadow: 0 12px 30px -24px rgba(16,38,63,.52);
          display: flex;
          flex-direction: column;
          transition: border-color .3s ease, transform .3s ease, box-shadow .3s ease;
          position: relative;
        }
        .art-card::before {
          content: "";
          position: absolute;
          inset: 7px;
          border: 1px solid rgba(255,255,255,.32);
          z-index: 2;
          pointer-events: none;
          opacity: 0;
          transition: opacity .3s ease;
        }
        .art-card:hover {
          border-color: rgba(181,139,75,.72);
          transform: translateY(-5px);
          box-shadow: 0 20px 38px -22px rgba(16,38,63,.42);
        }
        .art-card:hover::before { opacity: 1; }
        .art-card > div:first-child {
          overflow: hidden;
          background: #E9E1D4;
        }
        .art-card > div:first-child > img,
        .art-card > div:first-child > svg {
          width: 100%;
          aspect-ratio: 5 / 6;
          object-fit: cover;
          display: block;
          transition: transform .7s cubic-bezier(.2,.7,.2,1), filter .5s ease;
        }
        .art-card:hover > div:first-child > img {
          transform: scale(1.035);
          filter: saturate(1.04);
        }
        .art-foot {
          min-height: 88px;
          padding: 15px 16px 15px 19px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          background:
            linear-gradient(115deg, rgba(201,154,85,.055), transparent 58%),
            #FFFCF6;
          border-top: 1px solid rgba(181,139,75,.18);
          flex: 1;
        }
        .art-foot-copy { min-width: 0; display: flex; flex-direction: column; gap: 5px; }
        .art-foot .art-title {
          min-width: 0;
          color: ${NAVY};
          font-family: 'Fraunces', Georgia, serif;
          font-size: 17px;
          line-height: 1.25;
          font-weight: 500;
          cursor: pointer;
          overflow-wrap: anywhere;
          transition: color .2s ease;
        }
        .art-foot .art-title:hover { color: #9A7948; }
        .art-category {
          color: #9A8E7C;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .16em;
          text-transform: uppercase;
        }
        .art-view {
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(181,139,75,.52);
          border-radius: 50%;
          color: ${NAVY};
          background: transparent;
          cursor: pointer;
          transition: color .25s ease, background .25s ease, border-color .25s ease, transform .25s ease;
        }
        .art-view:hover {
          color: #F8F1E5;
          background: ${NAVY};
          border-color: ${NAVY};
          transform: translateX(2px);
        }

        .wa-hover {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 72px 16px 17px;
          background: linear-gradient(to top, rgba(12,29,49,.94) 0%, rgba(16,38,63,.68) 48%, rgba(16,38,63,0) 100%);
          display: flex;
          align-items: center;
          gap: 10px;
          opacity: 0;
          pointer-events: none;
          transform: translateY(5px);
          transition: opacity .25s ease, transform .25s ease;
        }
        .art-card:hover .wa-hover,
        .art-card:focus-within .wa-hover {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
        }
        .af .wa-pill {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #F8F1E5;
          border: 1px solid var(--gold);
          border-radius: 999px;
          padding: 10px 17px;
          font-size: 13px;
          font-weight: 600;
          background: rgba(16,38,63,.82);
          box-shadow: 0 5px 18px rgba(0,0,0,.18);
          backdrop-filter: blur(5px);
          transition: background .2s ease, transform .2s ease;
        }
        .af .wa-pill:hover { background: ${NAVY}; transform: translateY(-2px); }

        .contact-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 13px;
          padding: 24px;
          background: radial-gradient(circle at 50% 40%, rgba(22,48,82,.94), rgba(8,16,30,.97));
          backdrop-filter: blur(4px);
          opacity: 0;
          pointer-events: none;
          transition: opacity .25s ease;
        }
        .contact-overlay.open { opacity: 1; pointer-events: auto; }
        .contact-title {
          font-family: 'Fraunces', serif;
          font-style: italic;
          color: #F3DFAE;
          font-size: 20px;
          margin-bottom: 6px;
          letter-spacing: .01em;
        }
        .cbtn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          max-width: 250px;
          padding: 13px 22px;
          border-radius: 999px;
          border: 1.5px solid;
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          letter-spacing: .01em;
          cursor: pointer;
          transition: transform .15s ease, box-shadow .15s ease;
        }
        .cbtn:hover { transform: translateY(-2px); }
        .af .cbtn-wa {
          background: ${NAVY};
          color: #F7EBD3;
          border-color: var(--gold);
          box-shadow: 0 9px 22px -10px rgba(16,38,63,.9);
        }
        .af .cbtn-wa:hover { background: #183957; }
        .af .cbtn-mail {
          background: #FFFDF9;
          color: ${NAVY};
          border-color: var(--gold);
          box-shadow: 0 10px 24px -12px rgba(0,0,0,.6);
        }
        .cbtn-link {
          background: none;
          border: none;
          color: #E9D9B5;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
          margin-top: 2px;
        }
        .close-x {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,255,255,.6);
          background: rgba(255,255,255,.08);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        @media (max-width: 1100px) {
          .art-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 620px) {
          .art-grid { grid-template-columns: minmax(0, 1fr); gap: 18px; }
          .art-foot { min-height: 78px; padding: 12px 14px 12px 16px; }
          .art-foot .art-title { font-size: 16px; }
          .collection-intro { padding: 12px 8px 26px; margin-bottom: 18px; }
          .collection-note { font-size: 12px; }
          .wa-hover { opacity: 1; pointer-events: auto; padding: 54px 12px 12px; }
          .af .wa-pill { padding: 8px 13px; font-size: 12px; }
        }

        /* Category chips */
        .chip { display: inline-flex; align-items: center; justify-content: center; gap: 9px; padding: 11px 21px; border-radius: 999px; font-size: 14px; font-weight: 600; border: 1px solid rgba(16,38,63,.13); background: rgba(255,253,249,.78); color: ${NAVY}; box-shadow: 0 5px 14px -10px rgba(16,38,63,.42); transition: border-color .2s ease, box-shadow .2s ease, background .2s ease, transform .2s ease; }
        .chip:hover { border-color: var(--gold); transform: translateY(-1px); box-shadow: 0 8px 16px -11px rgba(16,38,63,.5); }

        .chip.active { background: ${NAVY}; color: #E8C98F; border-color: ${NAVY}; font-weight: 700; box-shadow: 0 10px 20px -12px rgba(16,38,63,.8); }

        /* WILD SOUL — editorial art-gallery system */
        .home-page, .artist-page, .product-page, .custom-page { color: ${NAVY}; }
        .home-hero { max-width: 1240px; min-height: 650px; margin: 0 auto; padding: 72px 48px 82px; display: grid; grid-template-columns: 1fr .92fr; gap: 70px; align-items: center; position: relative; }
        .home-hero-copy { position: relative; z-index: 2; padding: 12px 0 20px; }
        .hero-overline { display:flex; align-items:center; gap:11px; color:#967747; font-size:10px; font-weight:700; letter-spacing:.2em; }
        .hero-overline span { width:25px; height:1px; background:${GOLD}; }
        .home-title, .artist-page-title { margin:22px 0 18px; font-family:'Fraunces',Georgia,serif; font-size:clamp(48px,6.2vw,78px); font-weight:500; line-height:.99; letter-spacing:-.045em; color:${NAVY}; }
        .home-title em, .artist-page-title em, .section-title em { color:#A77D45; font-weight:400; }
        .home-description { max-width:440px; color:#777064; font-size:15px; line-height:1.9; margin:0 0 28px; }
        .home-actions { display:flex; align-items:center; gap:25px; flex-wrap:wrap; }
        .home-primary { display:inline-flex; align-items:center; gap:15px; padding:15px 22px; border-radius:2px; background:${NAVY}; }
        .home-text-link, .home-view-all { display:inline-flex; align-items:center; gap:9px; background:none; border:0; color:${NAVY}; font:600 12px 'Inter',sans-serif; cursor:pointer; letter-spacing:.02em; }
        .home-text-link span { color:#A77D45; font-size:18px; }
        .hero-signature { display:flex; align-items:center; gap:12px; margin-top:56px; color:#9B907F; font-size:9px; letter-spacing:.15em; text-transform:uppercase; }
        .signature-rule { width:42px; height:1px; background:#B58B4B; }
        .home-hero-art-wrap { position:relative; width:100%; max-width:500px; justify-self:end; padding:0 25px 34px 0; }
        .hero-art-frame { position:relative; padding:13px; background:#FFFCF6; border:1px solid rgba(181,139,75,.42); box-shadow:0 25px 55px -32px rgba(16,38,63,.48); transform:rotate(1.2deg); }
        .hero-art-frame::before { content:""; position:absolute; inset:6px; border:1px solid rgba(181,139,75,.22); z-index:1; pointer-events:none; }
        .hero-art-frame img, .hero-art-frame svg { width:100%; display:block; object-fit:cover; aspect-ratio:4/5; }
        .hero-art-caption { position:absolute; bottom:0; left:0; display:flex; flex-direction:column; gap:6px; padding:13px 18px; background:#FFFCF6; border:1px solid rgba(181,139,75,.35); box-shadow:0 12px 28px -20px rgba(16,38,63,.45); }
        .caption-index { font-size:8px; letter-spacing:.19em; color:#A77D45; font-weight:700; }
        .caption-title { font:italic 16px 'Fraunces',serif; color:${NAVY}; }
        .hero-stamp { position:absolute; right:-7px; top:35px; width:78px; height:78px; display:flex; align-items:center; justify-content:center; gap:4px; border-radius:50%; background:${NAVY}; color:#F7EBD3; border:1px solid ${GOLD}; transform:rotate(12deg); box-shadow:0 9px 24px rgba(16,38,63,.18); }
        .hero-stamp>span { font:italic 32px 'Fraunces',serif; color:#D7B47A; }
        .hero-stamp small { font-size:7px; line-height:1.35; letter-spacing:.12em; }
        .hero-vertical-note { position:absolute; right:12px; top:50%; writing-mode:vertical-rl; transform:translateY(-50%); color:#A79B87; font-size:8px; letter-spacing:.22em; }
        .home-collection-section, .home-collections, .artist-selected-works, .artist-portfolio { max-width:1240px; margin:0 auto; padding:65px 48px 76px; }
        .section-heading-row { display:flex; align-items:end; justify-content:space-between; gap:20px; margin-bottom:27px; }
        .section-title { margin:9px 0 0; color:${NAVY}; font:500 clamp(28px,3.2vw,40px)/1.12 'Fraunces',Georgia,serif; letter-spacing:-.025em; }
        .home-view-all { color:#967747; padding:8px 0; }
        .home-featured-grid .art-card { box-shadow:0 15px 35px -27px rgba(16,38,63,.42); }
        .home-collections { padding-top:45px; }
        .collections-heading { text-align:center; max-width:560px; margin:0 auto 32px; }
        .collections-heading p { color:#81786C; font-size:13px; line-height:1.8; }
        .collection-tiles { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:16px; }
        .collection-tile { padding:0; position:relative; border:0; background:#E9E1D4; overflow:hidden; cursor:pointer; text-align:left; min-width:0; }
        .collection-tile-image, .collection-tile-image img, .collection-tile-image svg { display:block; width:100%; height:100%; }
        .collection-tile-image img, .collection-tile-image svg { aspect-ratio:4/5; object-fit:cover; transition:transform .7s ease; }
        .collection-tile:hover .collection-tile-image img { transform:scale(1.06); }
        .collection-tile-shade { position:absolute; inset:0; background:linear-gradient(180deg,transparent 32%,rgba(8,22,37,.78)); }
        .collection-tile-label { position:absolute; left:18px; right:14px; bottom:18px; display:flex; flex-direction:column; gap:6px; color:#fff; }
        .collection-tile-label small { font-size:8px; letter-spacing:.2em; color:#E6C995; }
        .collection-tile-label strong { font:500 22px 'Fraunces',serif; }
        .collection-tile-label i { display:flex; align-items:center; gap:6px; font:normal 10px 'Inter',sans-serif; opacity:.85; }
        .home-artist-band { max-width:1240px; margin:20px auto 60px; padding:65px 70px; display:grid; grid-template-columns:70px 1fr .72fr; gap:36px; align-items:center; background:#EAE3D6; position:relative; overflow:hidden; }
        .artist-band-mark { color:#A77D45; align-self:start; padding-top:8px; }
        .artist-band-copy p { max-width:470px; color:#70695F; font-size:13px; line-height:1.85; margin:18px 0 22px; }
        .artist-band-image { position:relative; padding:10px; background:#FFFCF6; border:1px solid rgba(181,139,75,.45); transform:rotate(1.5deg); }
        .artist-band-image img, .artist-band-image svg { display:block; width:100%; aspect-ratio:4/5; object-fit:cover; }
        .artist-band-caption { position:absolute; bottom:-13px; right:-14px; padding:9px 13px; background:${NAVY}; color:#F7EBD3; font-size:8px; letter-spacing:.15em; }
        .home-custom-cta { position:relative; overflow:hidden; padding:90px 24px 100px; text-align:center; background:${NAVY}; color:#F7EBD3; }
        .home-custom-cta .section-title { color:#F7EBD3; font-size:clamp(32px,4vw,48px); margin:14px 0; }
        .home-custom-cta p { color:#C8C1B4; font-size:13px; margin:0 0 25px; }
        .home-custom-cta .eyebrow { color:#D8B77E; }
        .home-custom-cta .btn { display:inline-flex; align-items:center; gap:10px; }
        .cta-orbit { position:absolute; width:310px; height:310px; border:1px solid rgba(215,180,122,.18); border-radius:50%; top:-185px; left:-110px; }
        .cta-orbit span { position:absolute; inset:20px; border:1px solid rgba(215,180,122,.13); border-radius:50%; }
        .cta-orbit span:nth-child(2) { inset:42px; }.cta-orbit span:nth-child(3) { inset:64px; }

        .product-page { max-width:1240px; margin:0 auto; padding:34px 48px 85px; }
        .product-breadcrumb { display:flex; flex-wrap:wrap; gap:9px; align-items:center; margin-bottom:28px; color:#A09687; font-size:11px; }
        .product-breadcrumb button { padding:0; border:0; background:none; color:#8D7958; cursor:pointer; font:inherit; }
        .product-layout { display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,.85fr); gap:75px; align-items:start; }
        .product-visual-column { min-width:0; }
        .product-image-mat { position:relative; padding:15px; background:#FFFCF6; border:1px solid rgba(181,139,75,.35); box-shadow:0 25px 50px -35px rgba(16,38,63,.45); }
        .product-image-inner img, .product-image-inner svg { display:block; width:100%; aspect-ratio:4/5; object-fit:cover; }
        .product-image-index { padding-top:11px; color:#9B8D78; text-align:center; font-size:8px; letter-spacing:.2em; }
        .product-thumbnails { display:flex; gap:10px; margin-top:14px; }
        .product-thumbnails button { padding:3px; width:67px; height:67px; border:1px solid #DED4C1; background:#FFFCF6; cursor:pointer; }
        .product-thumbnails button.selected { border:1px solid ${GOLD}; box-shadow:0 0 0 2px rgba(201,154,85,.16); }
        .product-thumbnails img { width:100%; height:100%; object-fit:cover; display:block; }
        .product-information { padding:36px 0 0; }
        .product-title { font:500 clamp(34px,4vw,52px)/1.06 'Fraunces',serif; color:${NAVY}; margin:16px 0 20px; letter-spacing:-.035em; }
        .product-title-rule { height:1px; background:#E1D6C2; width:100%; margin-bottom:22px; position:relative; }
        .product-title-rule span { position:absolute; top:-1px; left:0; width:62px; height:2px; background:${GOLD}; }
        .product-description { color:#716B61; font-size:14px; line-height:1.95; margin:0 0 28px; }
        .product-specs { display:grid; grid-template-columns:1fr 1fr; border-top:1px solid #E2D8C7; border-bottom:1px solid #E2D8C7; margin-bottom:27px; }
        .product-specs div { display:flex; flex-direction:column; gap:7px; padding:15px 12px 15px 0; border-bottom:1px solid #EDE5D9; }
        .product-specs div:nth-child(2n) { padding-left:16px; border-left:1px solid #EDE5D9; }
        .product-specs div:nth-last-child(-n+2) { border-bottom:0; }
        .product-specs span { font-size:8px; letter-spacing:.17em; color:#A18C6C; font-weight:700; }
        .product-specs strong { font-size:12px; font-weight:600; color:${NAVY}; }
        .product-contact-block { padding:20px; background:#EDE6DA; border-left:2px solid ${GOLD}; }
        .product-contact-block p { margin:0 0 14px; color:#6F675C; font-size:12px; line-height:1.7; }
        .product-contact-actions { display:flex; flex-wrap:wrap; gap:9px; }
        .product-contact-actions .cbtn { width:auto; max-width:none; padding:11px 15px; font-size:12px; }
        .product-contact-block small { display:block; margin-top:12px; color:#918675; font-size:10px; }
        .product-unavailable { padding:13px 16px; background:#EDE6DA; font-size:13px; font-weight:600; }
        .product-note { display:flex; align-items:flex-start; gap:12px; margin-top:25px; color:#95866F; font:italic 13px/1.7 'Fraunces',serif; }
        .product-note svg { flex-shrink:0; color:#B18B54; }
        .product-related { margin-top:82px; }
        .product-related .section-heading-row { margin:10px 0 25px; }
        .product-not-found { min-height:400px; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:20px; }

        .artist-page { max-width:1240px; margin:0 auto; padding:55px 48px 85px; }
        .artist-intro { display:grid; grid-template-columns:1fr .75fr; gap:85px; align-items:center; padding:25px 40px 65px; }
        .artist-intro-copy { max-width:560px; }
        .artist-page-title { font-size:clamp(46px,5.5vw,70px); }
        .artist-tagline { color:#A77D45; font:italic 18px 'Fraunces',serif; margin:0 0 13px; }
        .artist-bio { max-width:490px; color:#716B61; font-size:14px; line-height:1.95; margin:0 0 24px; }
        .artist-intro-copy .btn { display:inline-flex; align-items:center; gap:12px; }
        .artist-portrait-wrap { max-width:390px; justify-self:center; position:relative; padding:13px; background:#FFFCF6; border:1px solid rgba(181,139,75,.42); box-shadow:0 25px 50px -32px rgba(16,38,63,.4); transform:rotate(1deg); }
        .artist-portrait-frame img, .artist-portrait-frame svg { display:block; width:100%; aspect-ratio:4/5; object-fit:cover; }
        .artist-portrait-caption { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:12px 3px 1px; }
        .artist-portrait-caption span { color:#A18C6C; font-size:8px; letter-spacing:.17em; }
        .artist-portrait-caption strong { color:${NAVY}; font:italic 16px 'Fraunces',serif; }
        .artist-portrait-seal { position:absolute; left:-35px; bottom:45px; width:72px; height:72px; border-radius:50%; display:flex; flex-direction:column; justify-content:center; align-items:center; background:${NAVY}; border:1px solid ${GOLD}; color:#E6C995; font:italic 24px 'Fraunces',serif; transform:rotate(-10deg); }
        .artist-portrait-seal small { font:700 7px 'Inter',sans-serif; letter-spacing:.16em; }
        .artist-stats { display:grid; grid-template-columns:repeat(4,1fr); padding:24px 35px; border-top:1px solid #E2D8C7; border-bottom:1px solid #E2D8C7; }
        .artist-stat { display:flex; flex-direction:column; gap:6px; align-items:center; border-right:1px solid #E2D8C7; }
        .artist-stat:last-child { border:0; }
        .artist-stat strong { color:${NAVY}; font:500 25px 'Fraunces',serif; }
        .artist-stat span { color:#938675; font-size:9px; letter-spacing:.12em; text-transform:uppercase; }
        .artist-philosophy { display:grid; grid-template-columns:100px 1fr; gap:25px; align-items:start; max-width:850px; margin:85px auto; padding:0 25px; }
        .artist-philosophy-symbol { color:#B18B54; padding-top:10px; }
        .artist-philosophy p { max-width:650px; color:#777064; font-size:13px; line-height:1.9; }
        .artist-editorial-works { display:grid; grid-template-columns:1fr 1fr 1fr; gap:18px; align-items:start; }
        .artist-work { padding:0; border:0; background:transparent; text-align:left; cursor:pointer; }
        .artist-work-2 { margin-top:42px; }
        .artist-work-3 { margin-top:17px; }
        .artist-work-image { display:block; padding:9px; background:#FFFCF6; border:1px solid rgba(181,139,75,.3); box-shadow:0 18px 35px -27px rgba(16,38,63,.45); overflow:hidden; }
        .artist-work-image img, .artist-work-image svg { display:block; width:100%; aspect-ratio:4/5; object-fit:cover; transition:transform .6s ease; }
        .artist-work:hover .artist-work-image img { transform:scale(1.035); }
        .artist-work-caption { display:flex; flex-direction:column; gap:5px; padding:13px 2px; }
        .artist-work-caption small { color:#A18C6C; font-size:8px; text-transform:uppercase; letter-spacing:.16em; }
        .artist-work-caption strong { color:${NAVY}; font:500 18px 'Fraunces',serif; }
        .artist-work-caption i { color:#9B7B4B; font:normal 10px 'Inter',sans-serif; margin-top:3px; }
        .artist-bottom-cta { margin:70px 0 20px; padding:55px 24px; text-align:center; background:#EAE3D6; }
        .artist-bottom-cta .section-title { margin:13px 0 23px; }
        .artist-bottom-cta .btn { display:inline-flex; align-items:center; gap:10px; }
        .artist-portfolio { padding-left:0; padding-right:0; }
        .artist-portfolio .section-title { margin-bottom:24px; }

        .custom-page { max-width:1200px; margin:0 auto; padding:55px 48px 90px; }
        .custom-heading { text-align:center; max-width:700px; margin:0 auto 45px; }
        .custom-heading .artist-page-title { margin:14px 0; }
        .custom-heading p { color:#777064; font-size:14px; line-height:1.8; max-width:560px; margin:0 auto; }
        .custom-layout { display:grid; grid-template-columns:.78fr 1.22fr; gap:32px; align-items:start; }
        .custom-aside { position:sticky; top:115px; background:#EAE3D6; padding:18px; }
        .custom-aside-art { position:relative; padding:8px; background:#FFFCF6; border:1px solid rgba(181,139,75,.38); }
        .custom-aside-art img, .custom-aside-art svg { display:block; width:100%; aspect-ratio:5/4; object-fit:cover; }
        .custom-aside-stamp { position:absolute; bottom:17px; right:17px; display:flex; align-items:center; gap:7px; padding:9px 12px; background:${NAVY}; color:#F4E8D3; font-size:8px; letter-spacing:.13em; }
        .custom-aside-copy { padding:22px 7px 6px; }
        .custom-aside-copy h2 { font-size:28px; font-weight:500; margin:8px 0; }
        .custom-aside-copy p { color:#777064; font-size:12px; line-height:1.8; }
        .custom-steps { display:flex; flex-direction:column; gap:12px; margin-top:20px; }
        .custom-steps span { display:flex; align-items:center; gap:11px; color:#71695C; font-size:11px; }
        .custom-steps b { color:#A77D45; font:500 15px 'Fraunces',serif; }
        .custom-form-card { padding:30px; background:#FFFCF6; border:1px solid #E4DCC8; box-shadow:0 18px 45px -35px rgba(16,38,63,.45); }
        .custom-form-heading { display:flex; justify-content:space-between; align-items:center; gap:12px; padding-bottom:18px; margin-bottom:22px; border-bottom:1px solid #E8DFD1; }
        .custom-form-heading span { color:#A77D45; font-size:9px; font-weight:700; letter-spacing:.18em; }
        .custom-form-heading small { color:#9A9082; font-size:10px; }
        .custom-form .input { border-radius:2px; background:#FDFBF7; border-color:#E4DCC8; }
        .custom-form .btn { border-radius:2px !important; }
        .custom-form > div > div[style*="border"] { transition:border-color .2s ease; }

        .site-footer { margin-top:0; padding:34px max(24px,calc((100vw - 1140px)/2)) 20px; background:${NAVY}; color:#F5F0E6; }
        .footer-topline { display:flex; align-items:center; gap:13px; color:#D7B77E; font-size:8px; letter-spacing:.2em; }
        .footer-topline i { display:block; width:30px; height:1px; background:${GOLD}; }
        .footer-main { display:grid; grid-template-columns:1.2fr 1fr 1fr; gap:35px; padding:38px 0 35px; }
        .footer-brand { font-size:30px; font-weight:500; letter-spacing:-.03em; }
        .footer-brand span { color:#D7B77E; }
        .footer-brand-block p { color:#C3BCAE; font:italic 14px/1.7 'Fraunces',serif; }
        .site-footer .eyebrow { color:#D7B77E; font-size:8px; }
        .footer-links > div { display:flex; gap:9px; margin-top:15px; }
        .footer-links a { display:flex; align-items:center; justify-content:center; width:36px; height:36px; border:1px solid rgba(215,183,126,.48); border-radius:50%; color:#F5F0E6; transition:background .2s ease,color .2s ease; }
        .footer-links a:hover { background:#D7B77E; color:${NAVY}; }
        .footer-contact { display:flex; flex-direction:column; align-items:flex-start; gap:10px; }
        .footer-contact a { color:#F5F0E6; font-size:12px; }
        .footer-contact > span:last-child { color:#BDB6AA; font-size:10px; }
        .footer-bottom { display:flex; justify-content:space-between; gap:15px; padding-top:16px; border-top:1px solid rgba(245,240,230,.16); color:#BDB6AA; font-size:9px; letter-spacing:.04em; }
        .footer-bottom b { color:#D7B77E; font-size:13px; }

        @media (max-width: 900px) {
          .home-hero { gap:35px; padding:58px 30px 65px; }
          .home-collection-section, .home-collections { padding-left:30px; padding-right:30px; }
          .home-artist-band { margin-left:25px; margin-right:25px; padding:45px 35px; grid-template-columns:45px 1fr .75fr; gap:22px; }
          .product-page, .artist-page, .custom-page { padding-left:30px; padding-right:30px; }
          .product-layout { gap:40px; }
          .artist-intro { gap:45px; padding-left:15px; padding-right:15px; }
        }
        @media (max-width: 760px) {
          .home-hero { grid-template-columns:1fr; gap:35px; padding:45px 23px 55px; }
          .home-title { font-size:clamp(47px,12vw,65px); }
          .home-hero-art-wrap { width:82%; max-width:390px; justify-self:center; margin:0 15px 0 0; }
          .hero-vertical-note { display:none; }
          .hero-signature { margin-top:32px; }
          .home-collection-section, .home-collections { padding:45px 22px 55px; }
          .collection-tiles { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
          .collection-tile-label { left:12px; bottom:12px; }
          .collection-tile-label strong { font-size:18px; }
          .home-artist-band { margin:15px 16px 40px; padding:28px 23px; grid-template-columns:1fr 1fr; gap:20px; }
          .artist-band-mark { display:none; }
          .artist-band-copy { grid-column:1 / -1; }
          .artist-band-image { width:70%; justify-self:center; }
          .home-custom-cta { padding:70px 22px 78px; }
          .product-page, .artist-page, .custom-page { padding:35px 20px 65px; }
          .product-layout { grid-template-columns:1fr; gap:30px; }
          .product-information { padding-top:5px; }
          .product-title { font-size:39px; }
          .product-related { margin-top:55px; }
          .artist-intro { grid-template-columns:1fr; gap:35px; padding:0 5px 40px; }
          .artist-portrait-wrap { width:min(78%,360px); }
          .artist-stats { grid-template-columns:repeat(2,1fr); gap:20px 0; padding:22px 10px; }
          .artist-stat:nth-child(2) { border-right:0; }
          .artist-stat:nth-child(3) { border-right:1px solid #E2D8C7; }
          .artist-philosophy { grid-template-columns:45px 1fr; gap:15px; margin:55px auto; padding:0 5px; }
          .artist-editorial-works { grid-template-columns:1fr 1fr; gap:12px; }
          .artist-work-2, .artist-work-3 { margin-top:0; }
          .artist-work-3 { grid-column:1 / -1; width:70%; justify-self:center; }
          .artist-selected-works { padding:0; }
          .artist-portfolio { padding:45px 0 0; }
          .artist-bottom-cta { margin-top:45px; padding:42px 18px; }
          .custom-heading { margin-bottom:30px; }
          .custom-layout { grid-template-columns:1fr; gap:18px; }
          .custom-aside { position:static; display:grid; grid-template-columns:.8fr 1fr; gap:15px; padding:12px; }
          .custom-aside-art img, .custom-aside-art svg { aspect-ratio:1/1; }
          .custom-aside-copy { padding:6px 2px; }
          .custom-aside-copy h2 { font-size:23px; }
          .custom-steps { gap:8px; margin-top:12px; }
          .custom-form-card { padding:20px 16px; }
          .footer-main { grid-template-columns:1fr 1fr; gap:28px 18px; }
          .footer-contact { grid-column:1 / -1; }
        }
        @media (max-width: 440px) {
          .paint-swipe-mobile-a { top: 132px; right: -108px; width: 220px; opacity: .92; }
          .paint-swipe-mobile-b { top: 565px; left: -112px; width: 215px; opacity: .9; }
          .palette-watermark { width: 205px; right: -88px; top: 420px; opacity: .095; }
          .mobile-art-signature { top: 300px; left: 13px; }
          .paint-dots-right { top: 780px; right: 12px; }
          .section-heading-row { align-items:flex-start; }
          .section-title { font-size:29px; }
          .home-view-all { font-size:10px; white-space:nowrap; }
          .collection-tiles { gap:8px; }
          .collection-tile-label strong { font-size:16px; }
          .home-artist-band { grid-template-columns:1fr; }
          .artist-band-image { width:68%; }
          .product-contact-actions { flex-direction:column; }
          .product-contact-actions .cbtn { width:100%; }
          .artist-editorial-works { grid-template-columns:1fr; }
          .artist-work-2, .artist-work-3 { margin-top:0; width:100%; }
          .artist-work-3 { grid-column:auto; }
          .custom-aside { grid-template-columns:1fr; }
          .custom-aside-art { max-width:260px; margin:0 auto; }
          .custom-form-heading { align-items:flex-start; flex-direction:column; }
          .footer-main { grid-template-columns:1fr; }
          .footer-contact { grid-column:auto; }
          .footer-bottom { flex-direction:column; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-art-frame, .collection-tile-image img, .artist-work-image img { transition:none !important; }
        }
      `}</style>

      <div className="af">
        {toast && (
          <div
            style={{
              position: "fixed",
              top: 18,
              left: "50%",
              transform: "translateX(-50%)",
              background: "var(--ink)",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: 6,
              fontSize: 13.5,
              zIndex: 200,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Check size={15} /> {toast}
          </div>
        )}

        <Navigation
          go={go}
          page={page}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />

        <main className="fade-in" key={page + selectedId}>
          <Decorated>
            {page === "home" && (
              <Home
                go={go}
                artworks={artworks}
                ownerInfo={ownerInfo}
                setCategory={setCategory}
              />
            )}
            {page === "shop" && (
              <Shop
                go={go}
                artworks={shown}
                categories={categories}
                category={category}
                setCategory={setCategory}
              />
            )}
            {page === "product" && (
              <Product
                go={go}
                art={artworks.find((a) => a.id === selectedId)}
                artworks={artworks}
                ownerInfo={ownerInfo}
              />
            )}
            {page === "artist" && (
              <ArtistPage go={go} artworks={artworks} ownerInfo={ownerInfo} />
            )}
            {page === "custom" && (
              <CustomArt flash={flash} submitRequest={submitCustomRequest} />
            )}
          </Decorated>
        </main>

        <Footer socialLinks={socialLinks} flash={flash} ownerInfo={ownerInfo} />
      </div>
    </div>
  );
}

/* ---------------- HOME ---------------- */
function Home({ go, artworks, ownerInfo, setCategory }) {
  // Pick a fresh, shuffled selection once per page load.
  // The same artwork can never appear in both home sections.
  const [homeSelection] = useState(() => {
    const shuffle = (items) => {
      const result = [...items];
      for (let i = result.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    };

    const availableArtworks = shuffle(
      artworks.filter((art) => art.active !== false && art.images?.length),
    );
    const featured = availableArtworks.slice(0, 4);
    const featuredIds = new Set(featured.map((art) => art.id));

    const remainingArtworks = availableArtworks.filter(
      (art) => !featuredIds.has(art.id),
    );
    const remainingCategories = shuffle([
      ...new Set(remainingArtworks.map((art) => art.category)),
    ]);

    const collections = remainingCategories
      .map((name) => {
        const options = shuffle(
          remainingArtworks.filter((art) => art.category === name),
        );
        return options.length ? { name, art: options[0] } : null;
      })
      .filter(Boolean)
      .slice(0, 4);

    return { featured, collections };
  });

  const { featured, collections } = homeSelection;
  const heroArt =
    artworks.find((art) => art.images && art.images.length) || artworks[0];
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <div className="hero-overline">
            <span /> AN ARTIST'S WORLD, OPEN TO YOU
          </div>
          <h1 className="home-title">
            Art that makes
            <br />
            <em>you feel</em> something.
          </h1>
          <p className="home-description">
            Original pieces, thoughtful details, and one-of-a-kind creations
            made to bring a little more soul into your space.
          </p>
          <div className="home-actions">
            <button
              className="btn btn-dark home-primary"
              onClick={() => {
                setCategory("All");
                go("shop");
              }}
            >
              Explore the collection <ArrowRight size={16} />
            </button>
            <button className="home-text-link" onClick={() => go("artist")}>
              Meet the artist <span>↗</span>
            </button>
          </div>
          <div className="hero-signature">
            <span className="signature-rule" />
            <span>Made with feeling · Wild Soul</span>
          </div>
        </div>
        <div className="home-hero-art-wrap">
          <div className="hero-art-frame">
            {ownerInfo?.heroImage || heroImage ? (
              <img
                src={ownerInfo?.heroImage || heroImage}
                alt="Wild Soul featured artwork"
              />
            ) : heroArt ? (
              <ArtworkImage art={heroArt} ratio="4/5" />
            ) : (
              <ArtPlaceholder seed={0} ratio="4/5" />
            )}
          </div>
          <div className="hero-art-caption">
            <span className="caption-index">01 / THE COLLECTION</span>
            <span className="caption-title">A little piece of feeling.</span>
          </div>
          <div className="hero-stamp" aria-hidden="true">
            <span>W</span>
            <small>
              ART
              <br />
              WITH
              <br />
              SOUL
            </small>
          </div>
        </div>
        <div className="hero-vertical-note">
          ORIGINAL ARTWORKS · PERSONAL STORIES · TIMELESS DETAILS
        </div>
      </section>

      <section className="home-collection-section">
        <div className="section-heading-row">
          <div>
            <div className="eyebrow">A CURATED SELECTION</div>
            <h2 className="section-title">Featured artworks</h2>
          </div>
          <button
            className="home-view-all"
            onClick={() => {
              setCategory("All");
              go("shop");
            }}
          >
            View the gallery <ArrowRight size={15} />
          </button>
        </div>
        <div className="art-grid home-featured-grid">
          {featured.map((art) => (
            <ArtworkCard key={art.id} art={art} go={go} />
          ))}
        </div>
      </section>

      <section className="home-collections">
        <div className="collections-heading">
          <div className="eyebrow">FIND YOUR KIND OF ART</div>
          <h2 className="section-title">Explore by feeling.</h2>
          <p>
            Different moods, colors, and stories — find the collection that
            speaks to you.
          </p>
        </div>
        <div className="collection-tiles">
          {collections.map(({ name, art }, index) => {
            return (
              <button
                className={`collection-tile collection-tile-${index + 1}`}
                key={name}
                onClick={() => {
                  setCategory(name);
                  go("shop");
                }}
              >
                <span className="collection-tile-image">
                  <ArtworkImage art={art} ratio="4/5" />
                </span>
                <span className="collection-tile-shade" />
                <span className="collection-tile-label">
                  <small>COLLECTION 0{index + 1}</small>
                  <strong>{name}</strong>
                  <i>
                    Explore <ArrowRight size={14} />
                  </i>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="home-artist-band">
        <div className="artist-band-mark" aria-hidden="true">
          <Palette size={34} strokeWidth={1.1} />
        </div>
        <div className="artist-band-copy">
          <div className="eyebrow">BEHIND WILD SOUL</div>
          <h2 className="section-title">
            Every piece begins
            <br />
            <em>with a feeling.</em>
          </h2>
          <p>{ownerInfo?.bio}</p>
          <button className="home-text-link" onClick={() => go("artist")}>
            Discover the artist <span>↗</span>
          </button>
        </div>
        <div className="artist-band-image">
          {ownerInfo?.avatar ? (
            <img src={ownerInfo.avatar} alt={ownerInfo.name} />
          ) : (
            <ArtPlaceholder seed={3} ratio="4/5" />
          )}
          <span className="artist-band-caption">
            THE ARTIST · {ownerInfo?.name}
          </span>
        </div>
      </section>

      <section className="home-custom-cta">
        <div className="cta-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="eyebrow">MADE JUST FOR YOU</div>
        <h2 className="section-title">
          Have a picture, a thought,
          <br />
          or a story to turn into art?
        </h2>
        <p>
          Let's make something personal — a piece that feels like it belongs to
          you.
        </p>
        <button className="btn btn-gold" onClick={() => go("custom")}>
          Create your custom artwork <ArrowRight size={16} />
        </button>
      </section>
    </div>
  );
}

/* ---------------- SHOP ---------------- */
const CATEGORY_ICONS = {
  Portraits: User,
  Nature: Leaf,
  Landscapes: Mountain,
  Abstract: Palette,
  "Black & White": Contrast,
};

function Shop({ go, artworks, categories, category, setCategory }) {
  return (
    <div className="gallery-page">
      <span className="gallery-side-mark" aria-hidden="true" />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1540,
          margin: "0 auto",
          padding: "38px 28px 88px",
        }}
      >
        <section className="collection-intro" aria-label="Artwork collection">
          <div className="collection-kicker">
            <span className="collection-kicker-line" />
            <span>THE ART COLLECTION</span>
            <span className="collection-kicker-line" />
          </div>
          <h1 className="collection-title">
            Art that makes a space feel yours.
          </h1>
          <p className="collection-note">
            Discover original pieces, each with its own story, mood, and
            character.
          </p>
          <div className="collection-ornament" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>
        </section>

        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            justifyContent: "center",
            margin: "0 0 38px",
          }}
        >
          {categories.map((c) => {
            const Icon = CATEGORY_ICONS[c];
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={"btn chip" + (category === c ? " active" : "")}
              >
                {Icon && <Icon size={18} />}
                {c}
              </button>
            );
          })}
        </div>

        <div className="art-grid">
          {artworks.map((a) => (
            <ArtworkCard key={a.id} art={a} go={go} />
          ))}
        </div>
        {artworks.length === 0 && (
          <p style={{ color: "var(--muted)", textAlign: "center" }}>
            No pieces in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------------- PRODUCT ---------------- */
function Product({ go, art, artworks, ownerInfo }) {
  const [activeImg, setActiveImg] = useState(0);
  if (!art)
    return (
      <div className="product-not-found">
        <h1 className="disp">Artwork not found</h1>
        <button className="btn btn-dark" onClick={() => go("shop")}>
          Back to the gallery
        </button>
      </div>
    );
  const isInactive = art.active === false;
  const related = artworks
    .filter((a) => a.id !== art.id && a.category === art.category)
    .slice(0, 4);
  const gallery = art.images && art.images.length > 0 ? art.images : null;
  return (
    <div className="product-page">
      <div className="product-breadcrumb">
        <button onClick={() => go("home")}>Home</button>
        <span>/</span>
        <button onClick={() => go("shop")}>The gallery</button>
        <span>/</span>
        <span>{art.title.trim()}</span>
      </div>
      <div className="product-layout">
        <div className="product-visual-column">
          <div className="product-image-mat">
            <div
              className="product-image-inner"
              style={{ opacity: isInactive ? 0.55 : 1 }}
            >
              {gallery ? (
                <img
                  src={gallery[Math.min(activeImg, gallery.length - 1)]}
                  alt={art.title}
                />
              ) : (
                <ArtPlaceholder seed={art.seed} ratio="4/5" />
              )}
            </div>
            <div className="product-image-index">
              WILD SOUL · ORIGINAL ARTWORK
            </div>
          </div>
          {gallery && gallery.length > 1 && (
            <div className="product-thumbnails">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  className={i === activeImg ? "selected" : ""}
                  onClick={() => setActiveImg(i)}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={src} alt={`${art.title} view ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="product-information">
          <div className="eyebrow">
            {art.category} · THE WILD SOUL COLLECTION
          </div>
          <h1 className="product-title">{art.title.trim()}</h1>
          <div className="product-title-rule">
            <span />
          </div>
          <p className="product-description">{art.desc}</p>
          <div className="product-specs">
            <div>
              <span>MEDIUM</span>
              <strong>{art.medium}</strong>
            </div>
            <div>
              <span>SIZE</span>
              <strong>{art.size}</strong>
            </div>
            <div>
              <span>COLLECTION</span>
              <strong>{art.category}</strong>
            </div>
          </div>
          {isInactive ? (
            <div className="product-unavailable">
              This piece is currently unavailable
            </div>
          ) : (
            <div className="product-contact-block">
              <p>
                Interested in making this artwork yours? Get in touch with the
                artist.
              </p>
              <div className="product-contact-actions">
                <a
                  href={artWhatsAppLink(art)}
                  target="_blank"
                  rel="noreferrer"
                  className="cbtn cbtn-wa"
                >
                  <WhatsAppIcon size={19} /> Chat on WhatsApp
                </a>
                <a href={artEmailLink(art)} className="cbtn cbtn-mail">
                  <Mail size={18} /> Send an Email
                </a>
              </div>
              <small>
                Your message will include the artwork name and its page link.
              </small>
            </div>
          )}
          <div className="product-note">
            <Palette size={18} />
            <span>
              Each artwork has its own character. Explore the details and
              discover the story behind the piece.
            </span>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="product-related">
          <div className="eyebrow">KEEP EXPLORING</div>
          <div className="section-heading-row">
            <h2 className="section-title">More from this collection</h2>
            <button className="home-view-all" onClick={() => go("shop")}>
              View all <ArrowRight size={15} />
            </button>
          </div>
          <div className="art-grid">
            {related.map((a) => (
              <ArtworkCard key={a.id} art={a} go={go} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ---------------- ARTIST ---------------- */
function ArtistPage({ go, artworks, ownerInfo }) {
  const selectedWorks = artworks.slice(0, 3);
  return (
    <div className="artist-page">
      <section className="artist-intro">
        <div className="artist-intro-copy">
          <div className="eyebrow">THE PERSON BEHIND THE PAINT</div>
          <h1 className="artist-page-title">
            Meet the artist.
            <br />
            <em>Feel the story.</em>
          </h1>
          <p className="artist-tagline">{ownerInfo.tag}</p>
          <p className="artist-bio">{ownerInfo.bio}</p>
          <button className="btn btn-dark" onClick={() => go("shop")}>
            Explore the artworks <ArrowRight size={16} />
          </button>
        </div>
        <div className="artist-portrait-wrap">
          <div className="artist-portrait-frame">
            {ownerInfo.avatar ? (
              <img src={ownerInfo.avatar} alt={ownerInfo.name} />
            ) : (
              <ArtPlaceformFace />
            )}
          </div>
          <div className="artist-portrait-caption">
            <span>THE ARTIST</span>
            <strong>{ownerInfo.name}</strong>
          </div>
          <div className="artist-portrait-seal">
            WS
            <br />
            <small>ARTIST</small>
          </div>
        </div>
      </section>
      <section className="artist-stats">
        {[
          ["Artworks", ownerInfo.artworks],
          ["Followers", ownerInfo.followers],
          ["Following", ownerInfo.following],
          ["Positive Reviews", ownerInfo.rating],
        ].map(([label, value]) => (
          <div className="artist-stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>
      <section className="artist-philosophy">
        <div className="artist-philosophy-symbol">
          <Palette size={42} strokeWidth={1.1} />
        </div>
        <div>
          <div className="eyebrow">A NOTE FROM THE ARTIST</div>
          <h2 className="section-title">
            Color is a language.
            <br />
            <em>Every canvas tells a story.</em>
          </h2>
          <p>{ownerInfo.bio}</p>
        </div>
      </section>
      <section className="artist-selected-works">
        <div className="section-heading-row">
          <div>
            <div className="eyebrow">A FEW PERSONAL FAVORITES</div>
            <h2 className="section-title">Selected works</h2>
          </div>
          <button className="home-view-all" onClick={() => go("shop")}>
            View full portfolio <ArrowRight size={15} />
          </button>
        </div>
        <div className="artist-editorial-works">
          {selectedWorks.map((art, index) => (
            <button
              className={`artist-work artist-work-${index + 1}`}
              key={art.id}
              onClick={() => go("product", art.id)}
            >
              <span className="artist-work-image">
                <ArtworkImage art={art} ratio={index === 1 ? "5/6" : "4/5"} />
              </span>
              <span className="artist-work-caption">
                <small>{art.category}</small>
                <strong>{art.title.trim()}</strong>
                <i>View artwork ↗</i>
              </span>
            </button>
          ))}
        </div>
      </section>
      <section className="artist-bottom-cta">
        <span className="eyebrow">LET'S CREATE SOMETHING PERSONAL</span>
        <h2 className="section-title">
          Your idea could be
          <br />
          <em>the next story.</em>
        </h2>
        <button className="btn btn-gold" onClick={() => go("custom")}>
          Request a custom artwork <ArrowRight size={16} />
        </button>
      </section>
      <section className="artist-portfolio">
        <div className="eyebrow">THE COMPLETE COLLECTION</div>
        <h2 className="section-title">Portfolio</h2>
        <div className="art-grid">
          {artworks.map((a) => (
            <ArtworkCard key={a.id} art={a} go={go} />
          ))}
        </div>
      </section>
    </div>
  );
}
function ArtPlaceformFace() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(135deg,#8A6D3F,#2b2420)",
      }}
    />
  );
}

/* ---------------- CUSTOM ART ---------------- */
const ART_STYLES = [
  "Realistic Portrait",
  "Oil Painting",
  "Watercolor",
  "Charcoal Sketch",
  "Pop Art",
  "Digital Illustration",
  "Abstract",
  "Line Art",
];

function CustomArt({ flash, submitRequest }) {
  const [mode, setMode] = useState("photo"); // "photo" | "idea"
  const [subject, setSubject] = useState("myself"); // "myself" | "loved one"
  const [style, setStyle] = useState(ART_STYLES[0]);
  const [photos, setPhotos] = useState([]); // data URLs, preview only
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    idea: "",
    details: "",
    orientation: "Portrait",
    email: "",
  });

  function filesToDataUrls(fileList) {
    return Promise.all(
      Array.from(fileList).map(
        (file) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          }),
      ),
    );
  }
  async function handleAddPhotos(e) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const urls = await filesToDataUrls(files);
      setPhotos((p) => [...p, ...urls]);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }
  function removePhoto(i) {
    setPhotos((p) => p.filter((_, idx) => idx !== i));
  }

  function send(channel) {
    if (mode === "idea" && !form.idea.trim()) {
      flash("Please describe your idea first");
      return;
    }
    submitRequest(
      {
        mode,
        subject,
        style: mode === "photo" ? style : undefined,
        orientation: form.orientation,
        details: form.details,
        idea: form.idea,
        photosCount: photos.length,
        email: form.email,
      },
      channel,
    );
  }

  return (
    <div className="custom-page">
      <header className="custom-heading">
        <div className="eyebrow">A PIECE THAT IS ONLY YOURS</div>
        <h1 className="artist-page-title">
          Let's make something
          <br />
          <em>personal.</em>
        </h1>
        <p>
          Bring a memory, a photograph, or a simple idea. We'll turn your
          inspiration into a one-of-a-kind artwork.
        </p>
      </header>
      <div className="custom-layout">
        <aside className="custom-aside">
          <div className="custom-aside-art">
            <ArtPlaceholder seed={4} ratio="4/5" />
            <span className="custom-aside-stamp">
              <Palette size={22} /> WILD SOUL
            </span>
          </div>
          <div className="custom-aside-copy">
            <div className="eyebrow">YOUR IDEA, YOUR ARTWORK</div>
            <h2 className="disp">Made with meaning.</h2>
            <p>
              Choose a starting point and share the details that matter to you.
              The artist will receive your request directly.
            </p>
            <div className="custom-steps">
              <span>
                <b>01</b> Choose a starting point
              </span>
              <span>
                <b>02</b> Share your inspiration
              </span>
              <span>
                <b>03</b> Send your request
              </span>
            </div>
          </div>
        </aside>
        <div className="custom-form-card">
          <div className="custom-form-heading">
            <span>COMMISSION REQUEST</span>
            <small>Tell us what you imagine</small>
          </div>
          <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
            <button
              type="button"
              className="btn"
              onClick={() => setMode("photo")}
              style={{
                flex: 1,
                padding: "12px 14px",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                border:
                  "1.5px solid " +
                  (mode === "photo" ? "var(--ink)" : "var(--line)"),
                background: mode === "photo" ? "var(--ink)" : "#fff",
                color: mode === "photo" ? "#fff" : "var(--ink)",
              }}
            >
              <Camera size={15} /> From a Photo
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => setMode("idea")}
              style={{
                flex: 1,
                padding: "12px 14px",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                border:
                  "1.5px solid " +
                  (mode === "idea" ? "var(--ink)" : "var(--line)"),
                background: mode === "idea" ? "var(--ink)" : "#fff",
                color: mode === "idea" ? "#fff" : "var(--ink)",
              }}
            >
              <Lightbulb size={15} /> From an Idea
            </button>
          </div>

          <form
            className="custom-form"
            onSubmit={(e) => {
              e.preventDefault();
              send("email");
            }}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            {mode === "photo" ? (
              <>
                <label style={{ fontSize: 13, fontWeight: 600 }}>
                  Who is the photo of?
                  <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                    {[
                      ["myself", "Myself"],
                      ["loved one", "A loved one / family member"],
                    ].map(([v, l]) => (
                      <button
                        type="button"
                        key={v}
                        onClick={() => setSubject(v)}
                        className="btn"
                        style={{
                          flex: 1,
                          padding: 11,
                          borderRadius: 4,
                          fontSize: 12.5,
                          border:
                            "1.5px solid " +
                            (subject === v ? "var(--ink)" : "var(--line)"),
                          background: subject === v ? "var(--ink)" : "#fff",
                          color: subject === v ? "#fff" : "var(--ink)",
                        }}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </label>

                <div>
                  <div
                    style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}
                  >
                    Upload the reference photo(s)
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {photos.map((src, i) => (
                      <div
                        key={i}
                        style={{ position: "relative", width: 80, height: 80 }}
                      >
                        <img
                          src={src}
                          alt={`Reference ${i + 1}`}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            borderRadius: 6,
                            border: "1.5px solid var(--line)",
                          }}
                        />
                        <div
                          onClick={() => removePhoto(i)}
                          title="Remove"
                          style={{
                            position: "absolute",
                            top: 3,
                            right: 3,
                            background: "rgba(28,24,21,0.75)",
                            color: "#fff",
                            borderRadius: "50%",
                            width: 20,
                            height: 20,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <X size={12} />
                        </div>
                      </div>
                    ))}
                    <label
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 6,
                        border: "1.5px dashed var(--line)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "var(--muted)",
                        gap: 3,
                      }}
                    >
                      <Upload size={16} />
                      <span style={{ fontSize: 10 }}>
                        {uploading ? "Uploading…" : "Add photo"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        style={{ display: "none" }}
                        onChange={handleAddPhotos}
                      />
                    </label>
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: "var(--muted)",
                      marginTop: 6,
                    }}
                  >
                    Photos stay on your device for preview only. After you send
                    your request, you can attach the reference photo(s) directly
                    in the WhatsApp chat or the email.
                  </div>
                </div>

                <label style={{ fontSize: 13, fontWeight: 600 }}>
                  Choose the style you're imagining
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                      marginTop: 6,
                    }}
                  >
                    {ART_STYLES.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setStyle(s)}
                        className="btn"
                        style={{
                          padding: "8px 14px",
                          borderRadius: 20,
                          fontSize: 12.5,
                          border:
                            "1.5px solid " +
                            (style === s ? "var(--ink)" : "var(--line)"),
                          background:
                            style === s ? "var(--ink)" : "transparent",
                          color: style === s ? "var(--paper)" : "var(--ink)",
                          display: "flex",
                          alignItems: "center",
                          gap: 5,
                        }}
                      >
                        {style === s && <Sparkles size={12} />}
                        {s}
                      </button>
                    ))}
                  </div>
                </label>

                <label style={{ fontSize: 13, fontWeight: 600 }}>
                  Any special details?{" "}
                  <span style={{ fontWeight: 400, color: "var(--muted)" }}>
                    (optional)
                  </span>
                  <textarea
                    className="input"
                    rows={3}
                    style={{ marginTop: 6, resize: "vertical" }}
                    placeholder="Colors, background, mood, cropping, anything to keep or leave out…"
                    value={form.details}
                    onChange={(e) =>
                      setForm({ ...form, details: e.target.value })
                    }
                  />
                </label>
              </>
            ) : (
              <label style={{ fontSize: 13, fontWeight: 600 }}>
                Describe your idea
                <textarea
                  className="input"
                  rows={4}
                  required
                  style={{ marginTop: 6, resize: "vertical" }}
                  placeholder="Example: a futuristic city in the clouds at sunset…"
                  value={form.idea}
                  onChange={(e) => setForm({ ...form, idea: e.target.value })}
                />
              </label>
            )}

            <label style={{ fontSize: 13, fontWeight: 600 }}>
              Orientation
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                {["Portrait", "Landscape"].map((o) => (
                  <button
                    type="button"
                    key={o}
                    onClick={() => setForm({ ...form, orientation: o })}
                    className="btn"
                    style={{
                      flex: 1,
                      padding: 11,
                      borderRadius: 4,
                      border:
                        "1.5px solid " +
                        (form.orientation === o ? "var(--ink)" : "var(--line)"),
                      background:
                        form.orientation === o ? "var(--ink)" : "#fff",
                      color: form.orientation === o ? "#fff" : "var(--ink)",
                    }}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </label>
            <label style={{ fontSize: 13, fontWeight: 600 }}>
              Your email{" "}
              <span style={{ fontWeight: 400, color: "var(--muted)" }}>
                (optional for WhatsApp)
              </span>
              <input
                className="input"
                type="email"
                style={{ marginTop: 6 }}
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginTop: 8,
              }}
            >
              <button
                type="button"
                className="btn"
                onClick={() => send("whatsapp")}
                style={{
                  flex: 1,
                  minWidth: 200,
                  background: NAVY,
                  color: "#F7EBD3",
                  border: `1.5px solid ${GOLD}`,
                  padding: "12px 20px",
                  borderRadius: 999,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 9,
                }}
              >
                <WhatsAppIcon size={18} /> Send via WhatsApp
              </button>
              <button
                className="btn btn-outline"
                type="submit"
                style={{
                  flex: 1,
                  minWidth: 200,
                  borderRadius: 999,
                  color: NAVY,
                  borderColor: NAVY,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <Mail size={16} /> Send via Email
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer({ socialLinks = {}, flash, ownerInfo }) {
  const socials = [
    {
      key: "whatsapp",
      label: "WhatsApp",
      Icon: WhatsAppIcon,
      href: whatsappHref(socialLinks.whatsapp),
    },
    {
      key: "instagram",
      label: "Instagram",
      Icon: InstagramIcon,
      href: socialLinks.instagram,
    },
    {
      key: "facebook",
      label: "Facebook",
      Icon: FacebookIcon,
      href: socialLinks.facebook,
    },
    {
      key: "twitter",
      label: "Twitter / X",
      Icon: TwitterXIcon,
      href: socialLinks.twitter,
    },
  ];
  function handleClick(e, social) {
    if (!social.href) {
      e.preventDefault();
      flash?.(`${social.label} link not set up yet`);
    }
  }
  return (
    <footer className="site-footer">
      <div className="footer-topline">
        <span>WILD SOUL</span>
        <i />
        <span>ART · COLOR · EXPRESSION</span>
      </div>
      <div className="footer-main">
        <div className="footer-brand-block">
          <div className="footer-brand disp">
            Wild Soul<span>.</span>
          </div>
          <p>
            Art that carries a feeling
            <br />
            and makes a space your own.
          </p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">STAY CONNECTED</span>
          <div>
            {socials.map((social) => (
              <a
                key={social.key}
                href={social.href || "#"}
                target={social.href ? "_blank" : undefined}
                rel="noreferrer"
                onClick={(e) => handleClick(e, social)}
                title={social.label}
                aria-label={social.label}
              >
                <social.Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-contact">
          <span className="eyebrow">SAY HELLO</span>
          <a href={`mailto:${ownerInfo?.email}`}>{ownerInfo?.email}</a>
          <span>For artwork questions and custom requests.</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Wild Soul. All rights reserved.</span>
        <span>
          Made with feeling <b>✳</b>
        </span>
      </div>
    </footer>
  );
}
