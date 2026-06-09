import Image from "next/image";
import { shopifyFetch } from "@/lib/shopify";
import Link from "next/link";

async function getProducts() {
  const data = await shopifyFetch(`
  {
    products(first: 50) {
      edges {
   node {
 id
 title
 handle

 featuredImage {
  url
 }

 priceRange {
  minVariantPrice {
   amount
  }
 }
}
      }
    }
  }
  `);
  return data.data.products.edges;
}

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      {/* ── GLOBAL STYLES injected via a <style> tag ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Archivo:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --ink:    #0D0C0A;
          --bone:   #F2EDE4;
          --gold:   #B8975A;
          --gold-lt:#D4B47A;
          --mist:   #2A2720;
          --smoke:  #1A1916;
          --type-display: 'Cormorant Garamond', Georgia, serif;
          --type-body:    'Archivo', sans-serif;
        }

        html { background: var(--ink); color: var(--bone); }

        .page-wrap {
          min-height: 100svh;
          background: var(--ink);
          font-family: var(--type-body);
          font-weight: 300;
          overflow-x: hidden;
        }

        /* ── NAV ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.5rem 3rem;
          background: linear-gradient(to bottom, rgba(13,12,10,0.95) 0%, transparent 100%);
          backdrop-filter: blur(2px);
        }
        .nav-logo {
          font-family: var(--type-display);
          font-size: 1.6rem;
          font-weight: 300;
          letter-spacing: 0.35em;
          color: var(--bone);
          text-transform: uppercase;
        }
        .nav-meta {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--gold);
        }
        .nav-links {
          display: flex; gap: 2.5rem;
        }
        .nav-links a {
          font-size: 0.65rem; letter-spacing: 0.25em;
          text-transform: uppercase; color: rgba(242,237,228,0.5);
          text-decoration: none;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--bone); }

        /* ── HERO ── */
        .hero {
          position: relative;
          min-height: 100svh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
        }
        .hero-left {
          display: flex; flex-direction: column;
          justify-content: flex-end;
          padding: 8rem 4rem 6rem 3rem;
          position: relative; z-index: 2;
        }
        .hero-eyebrow {
          font-size: 0.6rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 2rem;
          display: flex; align-items: center; gap: 1rem;
        }
        .hero-eyebrow::before {
          content: '';
          display: block; width: 2.5rem; height: 1px;
          background: var(--gold);
        }
        .hero-h1 {
          font-family: var(--type-display);
          font-size: clamp(4.5rem, 7vw, 8rem);
          font-weight: 300;
          line-height: 0.88;
          letter-spacing: -0.01em;
          color: var(--bone);
          margin-bottom: 2.5rem;
        }
        .hero-h1 em {
          font-style: italic;
          color: var(--gold-lt);
        }
        .hero-desc {
          font-size: 0.85rem;
          line-height: 1.9;
          color: rgba(242,237,228,0.55);
          max-width: 28rem;
          margin-bottom: 3.5rem;
          font-weight: 300;
        }
        .hero-cta {
          display: inline-flex; align-items: center; gap: 1rem;
          padding: 1rem 2rem 1rem 1.75rem;
          border: 1px solid rgba(184,151,90,0.4);
          color: var(--bone);
          font-family: var(--type-body);
          font-size: 0.65rem; letter-spacing: 0.3em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: pointer;
          background: transparent;
          transition: border-color 0.3s, background 0.3s;
        }
        .hero-cta:hover {
          border-color: var(--gold);
          background: rgba(184,151,90,0.08);
        }
        .hero-cta-arrow {
          width: 2rem; height: 1px;
          background: var(--gold);
          position: relative;
          transition: width 0.3s;
        }
        .hero-cta:hover .hero-cta-arrow { width: 3rem; }

        .hero-right {
          position: relative;
          background: var(--smoke);
        }
        .hero-right::before {
          content: '';
          position: absolute; inset: 0; z-index: 1;
          background: linear-gradient(135deg, rgba(13,12,10,0.6) 0%, transparent 60%);
        }
        .hero-big-text {
          position: absolute; bottom: -2rem; right: -1rem; z-index: 0;
          font-family: var(--type-display);
          font-size: 22rem; line-height: 1;
          font-weight: 600;
          color: rgba(255,255,255,0.025);
          pointer-events: none; user-select: none;
          letter-spacing: -0.05em;
        }
        .hero-stats {
          position: absolute; bottom: 3.5rem; left: 3rem; z-index: 3;
          display: flex; gap: 3rem;
        }
        .hero-stat-num {
          font-family: var(--type-display);
          font-size: 2.5rem; font-weight: 300;
          color: var(--bone); line-height: 1;
          margin-bottom: 0.25rem;
        }
        .hero-stat-label {
          font-size: 0.6rem; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--gold);
        }

        /* ── MARQUEE STRIP ── */
        .marquee-strip {
          border-top: 1px solid rgba(184,151,90,0.2);
          border-bottom: 1px solid rgba(184,151,90,0.2);
          padding: 0.9rem 0;
          overflow: hidden;
          background: var(--smoke);
        }
        .marquee-inner {
          display: flex; gap: 5rem;
          animation: marquee 22s linear infinite;
          white-space: nowrap;
          width: max-content;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-item {
          font-size: 0.6rem; letter-spacing: 0.4em;
          text-transform: uppercase; color: rgba(184,151,90,0.6);
          display: flex; align-items: center; gap: 5rem;
        }
        .marquee-item::after {
          content: '✦';
          color: var(--gold); font-size: 0.5rem;
        }

        /* ── SECTION HEADER ── */
        .section-header {
          padding: 5rem 3rem 3rem;
          display: flex; align-items: flex-end;
          justify-content: space-between;
          border-bottom: 1px solid rgba(242,237,228,0.06);
        }
        .section-title {
          font-family: var(--type-display);
          font-size: clamp(2.5rem, 4vw, 4rem);
          font-weight: 300; letter-spacing: -0.02em;
          color: var(--bone); line-height: 1;
        }
        .section-title span { color: var(--gold); font-style: italic; }
        .section-count {
          font-size: 0.65rem; letter-spacing: 0.3em;
          text-transform: uppercase; color: rgba(184,151,90,0.6);
          padding-bottom: 0.25rem;
        }

        /* ── PRODUCT GRID ── */
        .grid-wrap {
          padding: 3rem;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5px;
          background: rgba(242,237,228,0.04);
        }

        /* ── PRODUCT CARD ── */
        .card {
          position: relative;
          background: var(--ink);
          cursor: pointer;
          overflow: hidden;
          display: flex; flex-direction: column;
        }
        .card-image-wrap {
          position: relative;
          aspect-ratio: 3/4;
          background: var(--smoke);
          overflow: hidden;
          flex-shrink: 0;
        }
        .card-image-wrap img {
          transition: transform 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          object-fit: contain;
          padding: 2rem;
        }
        .card:hover .card-image-wrap img {
          transform: scale(1.07);
        }

        /* Overlay */
        .card-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(
            to top,
            rgba(13,12,10,0.88) 0%,
            rgba(13,12,10,0.3) 35%,
            transparent 65%
          );
          opacity: 0;
          transition: opacity 0.5s ease;
          display: flex; flex-direction: column;
          justify-content: flex-end;
          padding: 1.75rem;
        }
        .card:hover .card-overlay { opacity: 1; }

        /* CTA button inside overlay */
        .card-btn {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.9rem 1.1rem 0.9rem 1.4rem;
          background: transparent;
          border: 1px solid rgba(184,151,90,0.55);
          color: var(--bone);
          font-family: var(--type-body);
          font-size: 0.6rem; letter-spacing: 0.3em;
          text-transform: uppercase;
          transform: translateY(12px);
          opacity: 0;
          transition: transform 0.35s ease 0.08s, opacity 0.35s ease 0.08s, border-color 0.2s, background 0.2s;
          cursor: pointer;
        }
        .card:hover .card-btn {
          transform: translateY(0); opacity: 1;
        }
        .card-btn:hover {
          border-color: var(--gold);
          background: rgba(184,151,90,0.1);
        }
        .card-btn-icon {
          width: 1.75rem; height: 1.75rem;
          border: 1px solid rgba(184,151,90,0.4);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.75rem; color: var(--gold);
          flex-shrink: 0;
          transition: background 0.2s, border-color 0.2s;
        }
        .card-btn:hover .card-btn-icon {
          background: var(--gold);
          color: var(--ink);
          border-color: var(--gold);
        }

        /* Card number */
        .card-num {
          position: absolute; top: 1.25rem; left: 1.25rem;
          font-family: var(--type-display);
          font-size: 0.7rem; font-weight: 400;
          letter-spacing: 0.1em;
          color: rgba(184,151,90,0.7);
          z-index: 2;
        }

        /* Card info */
        .card-info {
          padding: 1.4rem 1.5rem 1.75rem;
          border-top: 1px solid rgba(242,237,228,0.05);
          display: flex; align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }
        .card-title {
          font-family: var(--type-display);
          font-size: 1.05rem; font-weight: 400;
          line-height: 1.3;
          color: rgba(242,237,228,0.85);
          display: -webkit-box;
          -webkit-line-clamp: 2; -webkit-box-orient: vertical;
          overflow: hidden;
          transition: color 0.2s;
        }
        .card:hover .card-title { color: var(--bone); }
        .card-price {
          font-family: var(--type-display);
          font-size: 1.4rem; font-weight: 300;
          color: var(--gold-lt);
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* ── FOOTER ── */
        .footer {
          margin-top: 1.5px;
          background: var(--smoke);
          padding: 4rem 3rem;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          align-items: center;
          border-top: 1px solid rgba(184,151,90,0.15);
        }
        .footer-logo {
          font-family: var(--type-display);
          font-size: 2rem; font-weight: 300;
          letter-spacing: 0.3em; text-transform: uppercase;
          color: var(--bone);
        }
        .footer-tagline {
          text-align: center;
          font-family: var(--type-display);
          font-style: italic;
          font-size: 1rem;
          color: rgba(184,151,90,0.6);
          letter-spacing: 0.05em;
        }
        .footer-meta {
          text-align: right;
          font-size: 0.6rem; letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(242,237,228,0.25);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 768px) {
          .nav { padding: 1.25rem 1.5rem; }
          .nav-links { display: none; }
          .hero { grid-template-columns: 1fr; }
          .hero-right { display: none; }
          .hero-left { padding: 7rem 1.5rem 4rem; }
          .grid-wrap { padding: 1.5rem; gap: 1rem; grid-template-columns: 1fr 1fr; }
          .section-header { padding: 3rem 1.5rem 2rem; }
          .footer { grid-template-columns: 1fr; gap: 1.5rem; text-align: center; }
          .footer-meta { text-align: center; }
        }
      `}</style>

      <div className="page-wrap">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-links">
            <a href="#">Collection</a>
            <a href="#">About</a>
            <a href="#">Journal</a>
          </div>
          <span className="nav-logo">Maison</span>
          <span className="nav-meta">{products.length} Objects</span>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="hero-left">
            <p className="hero-eyebrow">New Collection — 2024</p>
            <h1 className="hero-h1">
              Objects
              <br />
              <em>of desire</em>
            </h1>
            <p className="hero-desc">
              Each piece in our collection is chosen for its singularity — the
              quiet confidence of craft executed without compromise. For spaces
              that breathe. For lives lived with intention.
            </p>
            <button className="hero-cta">
              Explore Collection
              <span className="hero-cta-arrow" />
            </button>
          </div>

          <div className="hero-right">
            <span className="hero-big-text">M</span>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">{products.length}</div>
                <div className="hero-stat-label">Pieces</div>
              </div>
              <div>
                <div className="hero-stat-num">01</div>
                <div className="hero-stat-label">Collection</div>
              </div>
              <div>
                <div className="hero-stat-num">∞</div>
                <div className="hero-stat-label">Stories</div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee-strip">
          <div className="marquee-inner">
            {[
              "Free Worldwide Shipping",
              "Considered Design",
              "Artisan Crafted",
              "Est. 2024",
              "Free Returns",
              "Curated Objects",
              "Timeless Quality",
              "Sustainable Materials",
              "Free Worldwide Shipping",
              "Considered Design",
              "Artisan Crafted",
              "Est. 2024",
              "Free Returns",
              "Curated Objects",
              "Timeless Quality",
              "Sustainable Materials",
            ].map((t, i) => (
              <span key={i} className="marquee-item">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* SECTION HEADER */}
        <div className="section-header">
          <h2 className="section-title">
            The <span>Collection</span>
          </h2>
          <span className="section-count">
            {products.length} items available
          </span>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid-wrap">
          {products.map((product: any, index: number) => (
            <article key={product.node.id} className="card">
              <div className="card-image-wrap">
                {product.node.featuredImage ? (
                  <Image
                    src={product.node.featuredImage.url}
                    alt={product.node.title}
                    fill
                    priority={index < 4}
                    style={{
                      objectFit: "contain",
                      padding: "2rem",
                      transition:
                        "transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94)",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "rgba(184,151,90,0.3)",
                      fontSize: "0.65rem",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                    }}
                  >
                    No Image
                  </div>
                )}

                {/* Overlay */}
                <div className="card-overlay">
                  <Link
                    href={`/product/${product.node.handle}`}
                    className="card-btn"
                    style={{
                      textDecoration: "none",
                    }}
                  >
                    <span>View Object</span>

                    <span className="card-btn-icon">→</span>
                  </Link>
                </div>

                {/* Number */}
                <span className="card-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="card-info">
                <h3 className="card-title">{product.node.title}</h3>
                <span className="card-price">
                  $
                  {Number(
                    product.node.priceRange.minVariantPrice.amount,
                  ).toFixed(0)}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}
        <footer className="footer">
          <span className="footer-logo">Maison</span>
          <p className="footer-tagline">
            Crafted with intention. Owned with pride.
          </p>
          <span className="footer-meta">
            © 2024 Maison. All rights reserved.
          </span>
        </footer>
      </div>
    </>
  );
}
