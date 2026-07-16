import React, { useState, useMemo } from "react";

/* ---------- fake data (swap with your real catalog / API later) ---------- */
const PRODUCTS = [
  { id: 1, name: "Vantage 002", cat: "runners", price: 148, tag: "new", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80" },
  { id: 2, name: "Drift Low", cat: "runners", price: 129, tag: null, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { id: 3, name: "Cinder Mid", cat: "boots", price: 189, tag: "sale", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80" },
  { id: 4, name: "Static Hi", cat: "hi-tops", price: 165, tag: null, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80" },
  { id: 5, name: "Nomad Trail", cat: "boots", price: 172, tag: "new", img: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=80" },
  { id: 6, name: "Glide 001", cat: "runners", price: 139, tag: null, img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80" },
  { id: 7, name: "Recon Hi", cat: "hi-tops", price: 158, tag: "sale", img: "https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=600&q=80" },
  { id: 8, name: "Ashline Low", cat: "runners", price: 132, tag: null, img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&q=80" },
];

const CATS = ["all", "runners", "boots", "hi-tops"];

export default function Store() {
  const [activeCat, setActiveCat] = useState("all");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState(new Set());

  const filtered = useMemo(
    () => (activeCat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === activeCat)),
    [activeCat]
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .vd-card { transition: transform .18s ease, border-color .18s ease; }
        .vd-card:hover { transform: translateY(-4px); border-color: #C6FF3D; }
        .vd-card:hover .vd-img { transform: scale(1.05); }
        .vd-img { transition: transform .4s ease; }
        .vd-chip { transition: background .15s ease, color .15s ease; }
        .vd-addbtn { transition: background .15s ease, transform .1s ease; }
        .vd-addbtn:hover { background: #d9ff6b; }
        .vd-addbtn:active { transform: scale(0.96); }
        .vd-icon-btn:hover { color: #C6FF3D; }
        * { box-sizing: border-box; }
      `}</style>

      {/* header */}
      <header style={styles.header}>
        <div style={styles.logo}>VOID<span style={{ color: "#C6FF3D" }}>DROP</span></div>
        <nav style={styles.nav}>
          {CATS.map((c) => (
            <button
              key={c}
              className="vd-chip"
              onClick={() => setActiveCat(c)}
              style={{
                ...styles.chip,
                background: activeCat === c ? "#C6FF3D" : "transparent",
                color: activeCat === c ? "#0E0E10" : "#F3F1EC",
                borderColor: activeCat === c ? "#C6FF3D" : "#2A2A2E",
              }}
            >
              {c}
            </button>
          ))}
        </nav>
        <button className="vd-icon-btn" style={styles.cartBtn} onClick={() => setCartOpen(true)}>
          BAG ({cartCount})
        </button>
      </header>

      {/* hero */}
      <section style={styles.hero}>
        <div>
          <p style={styles.heroEyebrow}>SPRING CAPSULE / NO. 004</p>
          <h1 style={styles.heroTitle}>SOLES BUILT<br />FOR THE PAVEMENT</h1>
          <p style={styles.heroSub}>
            Eight silhouettes. Zero filler. Built for people who walk like they mean it.
          </p>
          <button style={styles.heroBtn} onClick={() => setActiveCat("all")}>SHOP THE DROP →</button>
        </div>
        <div style={styles.heroImgWrap}>
          <img
            src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=80"
            alt="Featured sneaker"
            style={styles.heroImg}
          />
        </div>
      </section>

      {/* grid */}
      <section style={styles.gridSection}>
        <div style={styles.gridHead}>
          <h2 style={styles.gridTitle}>{activeCat === "all" ? "all styles" : activeCat}</h2>
          <span style={styles.gridCount}>{filtered.length} items</span>
        </div>
        <div style={styles.grid}>
          {filtered.map((p) => (
            <div key={p.id} className="vd-card" style={styles.card}>
              <div style={styles.cardImgWrap}>
                <img src={p.img} alt={p.name} className="vd-img" style={styles.cardImg} />
                {p.tag && (
                  <span style={{ ...styles.tag, background: p.tag === "sale" ? "#FF4D3D" : "#C6FF3D", color: "#0E0E10" }}>
                    {p.tag}
                  </span>
                )}
                <button
                  className="vd-icon-btn"
                  onClick={() => toggleWishlist(p.id)}
                  style={styles.wishBtn}
                  aria-label="wishlist"
                >
                  {wishlist.has(p.id) ? "♥" : "♡"}
                </button>
              </div>
              <div style={styles.cardBody}>
                <p style={styles.cardCat}>{p.cat}</p>
                <p style={styles.cardName}>{p.name}</p>
                <div style={styles.cardFooter}>
                  <span style={styles.cardPrice}>${p.price}</span>
                  <button className="vd-addbtn" style={styles.addBtn} onClick={() => addToCart(p)}>
                    add +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* cart drawer */}
      {cartOpen && (
        <div style={styles.drawerBackdrop} onClick={() => setCartOpen(false)}>
          <div style={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div style={styles.drawerHead}>
              <h3 style={styles.drawerTitle}>your bag</h3>
              <button style={styles.closeBtn} onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p style={styles.emptyText}>nothing in here yet — go pick something.</p>
            ) : (
              <div style={styles.drawerItems}>
                {cart.map((i) => (
                  <div key={i.id} style={styles.drawerItem}>
                    <img src={i.img} alt={i.name} style={styles.drawerImg} />
                    <div style={{ flex: 1 }}>
                      <p style={styles.drawerItemName}>{i.name}</p>
                      <p style={styles.drawerItemPrice}>${i.price}</p>
                      <div style={styles.qtyRow}>
                        <button style={styles.qtyBtn} onClick={() => changeQty(i.id, -1)}>-</button>
                        <span style={styles.qtyNum}>{i.qty}</span>
                        <button style={styles.qtyBtn} onClick={() => changeQty(i.id, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={styles.drawerFooter}>
              <div style={styles.totalRow}>
                <span>total</span>
                <span>${cartTotal}</span>
              </div>
              <button style={styles.checkoutBtn} disabled={cart.length === 0}>
                checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0E0E10", color: "#F3F1EC", fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif", overflow: "hidden" },

  marqueeWrap: { background: "#C6FF3D", overflow: "hidden", whiteSpace: "nowrap", padding: "6px 0" },
  marqueeTrack: { display: "inline-flex", animation: "marquee 14s linear infinite" },
  marqueeText: { color: "#0E0E10", fontWeight: 800, fontSize: 12, letterSpacing: "0.08em", paddingRight: 8 },

  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 40px", borderBottom: "1px solid #222226", flexWrap: "wrap", gap: 16 },
  logo: { fontFamily: "'Arial Black', Impact, sans-serif", fontSize: 22, letterSpacing: "-0.02em" },
  nav: { display: "flex", gap: 8, flexWrap: "wrap" },
  chip: { border: "1px solid #2A2A2E", borderRadius: 999, padding: "8px 16px", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.05em", cursor: "pointer", fontWeight: 600 },
  cartBtn: { background: "transparent", border: "1px solid #2A2A2E", color: "#F3F1EC", borderRadius: 999, padding: "10px 18px", fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", cursor: "pointer" },

  hero: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "70px 40px", gap: 40, flexWrap: "wrap" },
  heroEyebrow: { color: "#C6FF3D", fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", marginBottom: 16 },
  heroTitle: { fontFamily: "'Arial Black', Impact, sans-serif", fontSize: "clamp(32px, 5vw, 58px)", lineHeight: 1.02, letterSpacing: "-0.02em", margin: "0 0 20px" },
  heroSub: { color: "#9C9C9F", fontSize: 15, maxWidth: 380, lineHeight: 1.6, marginBottom: 28 },
  heroBtn: { background: "#F3F1EC", color: "#0E0E10", border: "none", borderRadius: 999, padding: "14px 28px", fontWeight: 800, fontSize: 13, letterSpacing: "0.05em", cursor: "pointer" },
  heroImgWrap: { flex: "1 1 320px", maxWidth: 420, borderRadius: 20, overflow: "hidden", background: "#17171A" },
  heroImg: { width: "100%", height: 320, objectFit: "cover", display: "block" },

  gridSection: { padding: "10px 40px 80px" },
  gridHead: { display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24, borderBottom: "1px solid #222226", paddingBottom: 16 },
  gridTitle: { fontSize: 20, textTransform: "uppercase", letterSpacing: "0.04em", margin: 0 },
  gridCount: { color: "#7A7A80", fontSize: 13 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 24 },

  card: { background: "#17171A", border: "1px solid #222226", borderRadius: 16, overflow: "hidden", cursor: "pointer" },
  cardImgWrap: { position: "relative", height: 220, overflow: "hidden", background: "#1D1D20" },
  cardImg: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
  tag: { position: "absolute", top: 12, left: 12, fontSize: 10, fontWeight: 800, textTransform: "uppercase", padding: "4px 10px", borderRadius: 999, letterSpacing: "0.04em" },
  wishBtn: { position: "absolute", top: 10, right: 10, background: "rgba(14,14,16,0.6)", border: "none", color: "#F3F1EC", width: 32, height: 32, borderRadius: "50%", fontSize: 16, cursor: "pointer" },
  cardBody: { padding: "16px 18px 18px" },
  cardCat: { color: "#7A7A80", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 6px" },
  cardName: { fontSize: 15, fontWeight: 700, margin: "0 0 14px" },
  cardFooter: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  cardPrice: { fontSize: 15, fontWeight: 700 },
  addBtn: { background: "#C6FF3D", color: "#0E0E10", border: "none", borderRadius: 999, padding: "8px 16px", fontSize: 12, fontWeight: 800, cursor: "pointer", textTransform: "lowercase" },

  drawerBackdrop: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", justifyContent: "flex-end", zIndex: 50 },
  drawer: { width: 380, maxWidth: "90vw", height: "100%", background: "#0E0E10", borderLeft: "1px solid #222226", display: "flex", flexDirection: "column", animation: "slideIn .25s ease" },
  drawerHead: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 24px 16px", borderBottom: "1px solid #222226" },
  drawerTitle: { margin: 0, fontSize: 18, textTransform: "lowercase" },
  closeBtn: { background: "transparent", border: "none", color: "#F3F1EC", fontSize: 18, cursor: "pointer" },
  emptyText: { color: "#7A7A80", padding: "40px 24px", fontSize: 14, lineHeight: 1.6 },
  drawerItems: { flex: 1, overflowY: "auto", padding: "16px 24px" },
  drawerItem: { display: "flex", gap: 14, padding: "14px 0", borderBottom: "1px solid #1D1D20" },
  drawerImg: { width: 64, height: 64, objectFit: "cover", borderRadius: 10, background: "#17171A" },
  drawerItemName: { fontSize: 14, fontWeight: 700, margin: "0 0 4px" },
  drawerItemPrice: { fontSize: 13, color: "#9C9C9F", margin: "0 0 8px" },
  qtyRow: { display: "flex", alignItems: "center", gap: 10 },
  qtyBtn: { width: 24, height: 24, borderRadius: "50%", border: "1px solid #2A2A2E", background: "transparent", color: "#F3F1EC", cursor: "pointer", fontSize: 13, lineHeight: 1 },
  qtyNum: { fontSize: 13, minWidth: 12, textAlign: "center" },
  drawerFooter: { padding: 24, borderTop: "1px solid #222226" },
  totalRow: { display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 700, marginBottom: 16, textTransform: "lowercase" },
  checkoutBtn: { width: "100%", background: "#C6FF3D", color: "#0E0E10", border: "none", borderRadius: 999, padding: "14px", fontWeight: 800, fontSize: 13, letterSpacing: "0.05em", cursor: "pointer", textTransform: "lowercase" },
};
