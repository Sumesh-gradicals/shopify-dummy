import Image from "next/image";
import { shopifyFetch } from "@/lib/shopify";

async function getProduct(handle: string) {
  const data = await shopifyFetch(`
  {
    product(handle:"${handle}"){
      id
      title
      description
      featuredImage { url }
      priceRange {
        minVariantPrice { amount currencyCode }
      }
      variants(first:1){
        edges { node { id } }
      }
    }
  }
  `);
  return data.data.product;
}

export default async function ProductPage({
  params,
}: {
  params: { handle: string };
}) {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) {
    return (
      <div
        style={{
          minHeight: "100svh",
          background: "#0D0C0A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Archivo', sans-serif",
          color: "rgba(242,237,228,0.4)",
          fontSize: "0.7rem",
          letterSpacing: "0.4em",
          textTransform: "uppercase",
        }}
      >
        Object not found
      </div>
    );
  }

  return (
    <>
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
        }

        html, body { background: var(--ink); }

        .pdp-wrap {
          min-height: 100svh;
          background: var(--ink);
          font-family: 'Archivo', sans-serif;
          font-weight: 300;
          color: var(--bone);
        }

        /* ── NAV ── */
        .nav {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.5rem 3rem;
          border-bottom: 1px solid rgba(184,151,90,0.12);
        }
        .nav-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem; font-weight: 300;
          letter-spacing: 0.35em; text-transform: uppercase;
          color: var(--bone); text-decoration: none;
        }
        .nav-back {
          display: flex; align-items: center; gap: 0.75rem;
          font-size: 0.6rem; letter-spacing: 0.3em;
          text-transform: uppercase; color: rgba(184,151,90,0.6);
          text-decoration: none; cursor: pointer; background: none; border: none;
          transition: color 0.2s;
        }
        .nav-back:hover { color: var(--gold); }
        .nav-back-line {
          width: 1.5rem; height: 1px; background: currentColor;
          transition: width 0.2s;
        }
        .nav-back:hover .nav-back-line { width: 2.5rem; }
        .nav-right {
          font-size: 0.6rem; letter-spacing: 0.3em;
          text-transform: uppercase; color: rgba(242,237,228,0.25);
        }

        /* ── MAIN GRID ── */
        .pdp-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: calc(100svh - 73px);
        }

        /* ── LEFT: IMAGE ── */
        .pdp-image-panel {
          position: sticky; top: 0;
          height: calc(100svh - 73px);
          background: var(--smoke);
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .pdp-image-bg-text {
          position: absolute;
          font-family: 'Cormorant Garamond', serif;
          font-size: 28rem; line-height: 1; font-weight: 600;
          color: rgba(255,255,255,0.025);
          pointer-events: none; user-select: none;
          letter-spacing: -0.05em;
          bottom: -4rem; right: -3rem;
        }
        .pdp-image-inner {
          position: relative; width: 72%; aspect-ratio: 1;
          z-index: 1;
        }
        .pdp-image-inner img {
          transition: transform 1.2s cubic-bezier(0.25,0.46,0.45,0.94);
        }
        .pdp-image-inner:hover img { transform: scale(1.04); }

        /* Corner accents */
        .corner {
          position: absolute; width: 1.5rem; height: 1.5rem;
          border-color: rgba(184,151,90,0.35); border-style: solid;
          z-index: 2; pointer-events: none;
        }
        .corner-tl { top: -0.75rem; left: -0.75rem; border-width: 1px 0 0 1px; }
        .corner-tr { top: -0.75rem; right: -0.75rem; border-width: 1px 1px 0 0; }
        .corner-bl { bottom: -0.75rem; left: -0.75rem; border-width: 0 0 1px 1px; }
        .corner-br { bottom: -0.75rem; right: -0.75rem; border-width: 0 1px 1px 0; }

        /* ── RIGHT: DETAILS ── */
        .pdp-details {
          padding: 5rem 4rem 5rem 5rem;
          display: flex; flex-direction: column;
          border-left: 1px solid rgba(242,237,228,0.05);
          overflow-y: auto;
        }

        .pdp-eyebrow {
          display: flex; align-items: center; gap: 1rem;
          font-size: 0.6rem; letter-spacing: 0.4em;
          text-transform: uppercase; color: var(--gold);
          margin-bottom: 2rem;
        }
        .pdp-eyebrow::before {
          content: ''; display: block;
          width: 2rem; height: 1px; background: var(--gold);
        }

        .pdp-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.5rem, 3.5vw, 4rem);
          font-weight: 300; line-height: 1;
          letter-spacing: -0.02em; color: var(--bone);
          margin-bottom: 2rem;
        }

        .pdp-price-row {
          display: flex; align-items: baseline; gap: 0.75rem;
          margin-bottom: 2.5rem;
          padding-bottom: 2.5rem;
          border-bottom: 1px solid rgba(242,237,228,0.07);
        }
        .pdp-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.5rem; font-weight: 300;
          color: var(--gold-lt); line-height: 1;
        }
        .pdp-currency {
          font-size: 0.65rem; letter-spacing: 0.2em;
          text-transform: uppercase; color: rgba(184,151,90,0.5);
        }

        .pdp-desc {
          font-size: 0.82rem; line-height: 2;
          color: rgba(242,237,228,0.5);
          margin-bottom: 3rem;
          font-weight: 300;
        }

        /* Attributes */
        .pdp-attrs {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 0; margin-bottom: 3rem;
          border: 1px solid rgba(242,237,228,0.07);
        }
        .pdp-attr {
          padding: 1rem 1.25rem;
          border-right: 1px solid rgba(242,237,228,0.07);
          border-bottom: 1px solid rgba(242,237,228,0.07);
        }
        .pdp-attr:nth-child(even) { border-right: none; }
        .pdp-attr-label {
          font-size: 0.55rem; letter-spacing: 0.35em;
          text-transform: uppercase; color: rgba(184,151,90,0.5);
          margin-bottom: 0.4rem;
        }
        .pdp-attr-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem; font-weight: 400;
          color: rgba(242,237,228,0.75);
        }

        /* Qty label */
        .pdp-qty-label {
          font-size: 0.6rem; letter-spacing: 0.35em;
          text-transform: uppercase; color: rgba(184,151,90,0.6);
          margin-bottom: 0.75rem; display: block;
        }
        .pdp-qty-input {
          width: 5rem; padding: 0.75rem 1rem;
          background: var(--smoke);
          border: 1px solid rgba(184,151,90,0.2);
          color: var(--bone);
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem; font-weight: 300;
          letter-spacing: 0.1em;
          outline: none;
          transition: border-color 0.2s;
          margin-bottom: 2rem;
          -moz-appearance: textfield;
        }
        .pdp-qty-input:focus { border-color: rgba(184,151,90,0.5); }
        .pdp-qty-input::-webkit-inner-spin-button { -webkit-appearance: none; }

        /* Buttons */
        .pdp-btns {
          display: flex; flex-direction: column; gap: 0.75rem;
        }
        .btn-primary {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.1rem 1.5rem;
          background: var(--bone); color: var(--ink);
          border: none; cursor: pointer;
          font-family: 'Archivo', sans-serif;
          font-size: 0.65rem; letter-spacing: 0.35em;
          text-transform: uppercase; font-weight: 500;
          transition: background 0.25s;
        }
        .btn-primary:hover { background: var(--gold-lt); }
        .btn-primary-icon {
          width: 1.75rem; height: 1.75rem;
          background: var(--ink);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.85rem; flex-shrink: 0;
          transition: background 0.25s;
        }
        .btn-primary:hover .btn-primary-icon { background: rgba(13,12,10,0.7); }

        .btn-secondary {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.1rem 1.5rem;
          background: transparent; color: var(--bone);
          border: 1px solid rgba(184,151,90,0.3); cursor: pointer;
          font-family: 'Archivo', sans-serif;
          font-size: 0.65rem; letter-spacing: 0.35em;
          text-transform: uppercase; font-weight: 400;
          transition: border-color 0.25s, background 0.25s;
        }
        .btn-secondary:hover {
          border-color: var(--gold);
          background: rgba(184,151,90,0.06);
        }
        .btn-secondary-icon {
          font-size: 0.75rem; color: var(--gold);
          transition: transform 0.2s;
        }
        .btn-secondary:hover .btn-secondary-icon { transform: translateX(3px); }

        /* Trust strip */
        .pdp-trust {
          display: flex; gap: 2rem; margin-top: 2.5rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(242,237,228,0.06);
        }
        .pdp-trust-item {
          display: flex; align-items: center; gap: 0.6rem;
          font-size: 0.6rem; letter-spacing: 0.2em;
          text-transform: uppercase; color: rgba(242,237,228,0.3);
        }
        .pdp-trust-dot {
          width: 3px; height: 3px; border-radius: 50%;
          background: var(--gold); opacity: 0.5; flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .nav { padding: 1.25rem 1.5rem; }
          .pdp-grid { grid-template-columns: 1fr; }
          .pdp-image-panel { position: relative; height: 60vw; }
          .pdp-image-bg-text { display: none; }
          .pdp-details { padding: 2.5rem 1.5rem 4rem; }
          .pdp-attrs { grid-template-columns: 1fr; }
          .pdp-attr:nth-child(even) { border-right: 1px solid rgba(242,237,228,0.07); }
        }
      `}</style>

      <div className="pdp-wrap">
        {/* NAV */}
        <nav className="nav">
          <a href="/" className="nav-back">
            <span className="nav-back-line" />
            Back
          </a>
          <a href="/" className="nav-logo">
            Maison
          </a>
          <span className="nav-right">Product Detail</span>
        </nav>

        {/* MAIN */}
        <div className="pdp-grid">
          {/* IMAGE PANEL */}
          <div className="pdp-image-panel">
            <span className="pdp-image-bg-text">M</span>
            <div className="pdp-image-inner">
              <span className="corner corner-tl" />
              <span className="corner corner-tr" />
              <span className="corner corner-bl" />
              <span className="corner corner-br" />
              {product.featuredImage ? (
                <Image
                  src={product.featuredImage.url}
                  alt={product.title}
                  fill
                  priority
                  style={{ objectFit: "contain" }}
                />
              ) : (
                <div
                  style={{
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(184,151,90,0.2)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                  }}
                >
                  No Image
                </div>
              )}
            </div>
          </div>

          {/* DETAILS PANEL */}
          <div className="pdp-details">
            <p className="pdp-eyebrow">The Collection</p>

            <h1 className="pdp-title">{product.title}</h1>

            <div className="pdp-price-row">
              <span className="pdp-price">
                ${Number(product.priceRange.minVariantPrice.amount).toFixed(0)}
              </span>
              <span className="pdp-currency">
                {product.priceRange.minVariantPrice.currencyCode}
              </span>
            </div>

            {product.description && (
              <p className="pdp-desc">{product.description}</p>
            )}

            {/* Attribute grid */}
            <div className="pdp-attrs">
              <div className="pdp-attr">
                <div className="pdp-attr-label">Availability</div>
                <div className="pdp-attr-value">In Stock</div>
              </div>
              <div className="pdp-attr">
                <div className="pdp-attr-label">Shipping</div>
                <div className="pdp-attr-value">Worldwide</div>
              </div>
              <div className="pdp-attr">
                <div className="pdp-attr-label">Returns</div>
                <div className="pdp-attr-value">30 Days</div>
              </div>
              <div className="pdp-attr">
                <div className="pdp-attr-label">Origin</div>
                <div className="pdp-attr-value">Artisan Made</div>
              </div>
            </div>

            {/* FORM */}
            <form action="/api/cart" method="POST">
              <input
                type="hidden"
                name="variantId"
                value={product.variants.edges[0].node.id}
              />

              <label className="pdp-qty-label">Quantity</label>
              <input
                type="number"
                defaultValue={1}
                min={1}
                name="qty"
                className="pdp-qty-input"
              />

              <div className="pdp-btns">
                <button type="submit" className="btn-primary">
                  <span>Add to Cart</span>
                  <span className="btn-primary-icon">+</span>
                </button>
                <button
                  type="submit"
                  name="buyNow"
                  value="true"
                  className="btn-secondary"
                >
                  <span>Buy Now</span>
                  <span className="btn-secondary-icon">→</span>
                </button>
              </div>
            </form>

            {/* Trust strip */}
            <div className="pdp-trust">
              <span className="pdp-trust-item">
                <span className="pdp-trust-dot" />
                Free Shipping
              </span>
              <span className="pdp-trust-item">
                <span className="pdp-trust-dot" />
                Secure Payment
              </span>
              <span className="pdp-trust-item">
                <span className="pdp-trust-dot" />
                Easy Returns
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
