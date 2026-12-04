"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { createOrderRequest } from "@/app/(frontend)/checkout/actions";
import { trackOrder, type TrackingResult } from "@/app/(frontend)/track/actions";
import { toggleWishlist } from "@/app/(frontend)/shop-actions";

type IconName =
  | "arrow"
  | "bag"
  | "box"
  | "cart"
  | "check"
  | "chevron"
  | "clock"
  | "heart"
  | "location"
  | "menu"
  | "minus"
  | "phone"
  | "plus"
  | "search"
  | "shield"
  | "truck"
  | "user"
  | "x";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    bag: <><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    box: <><path d="m4 7 8-4 8 4-8 4-8-4Z" /><path d="m4 7 8 4 8-4v10l-8 4-8-4V7Zm8 4v10" /></>,
    cart: <><path d="M3 4h2l2.2 10h9.8l2-7H6" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    heart: <path d="M20.8 5.7a5.4 5.4 0 0 0-7.7 0L12 6.8l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7L12 22l8.8-8.6a5.4 5.4 0 0 0 0-7.7Z" />,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    minus: <path d="M5 12h14" />,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></>,
    truck: <><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export type StoreCategory = { id: string; name: string; image: string };
export type StoreProduct = {
  id: string;
  slug: string;
  rating?: number;
  ratingCount?: number;
  name: string;
  category: string;
  price: number;
  old?: number;
  tag?: string;
  image: string;
  available: boolean;
  availabilityLabel: string;
};

type Cart = Record<string, number>;

function Logo() {
  return <button className="logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="SA2ZIM home">
    <span className="logo-mark"><Icon name="bag" size={25} /><i /></span>
    <span><strong>SA<span>2</span>ZIM</strong><small>SHOP SA. DELIVER ZIM.</small></span>
  </button>;
}

export default function Storefront({
  initialProducts,
  initialCategories,
  initialView = "home",
  initialWishlist = [],
  customer,
}: {
  initialProducts: StoreProduct[];
  initialCategories: StoreCategory[];
  initialView?: "home" | "shop" | "track" | "wholesale";
  initialWishlist?: string[] | null;
  customer?: { fullName: string; email: string; phone: string } | null;
}) {
  const products = initialProducts;
  const categories = initialCategories;
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [view, setView] = useState<"home" | "shop" | "track" | "checkout" | "confirmed" | "wholesale">(initialView);
  const [tracking, setTracking] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>(initialWishlist ?? []);
  const liked = likedIds;
  const setLiked = (updater: string[] | ((prev: string[]) => string[])) => {
    const next = typeof updater === "function" ? updater(likedIds) : updater;
    const changed = [...next.filter((id) => !likedIds.includes(id)), ...likedIds.filter((id) => !next.includes(id))];
    if (initialWishlist === null || !customer) { window.location.href = "/account/login"; return; }
    setLikedIds(next);
    changed.forEach((id) => { void toggleWishlist(id); });
  };
  const [toast, setToast] = useState("");
  const [basketPulse, setBasketPulse] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState("");
  const [paymentNote, setPaymentNote] = useState("");
  const cartLoaded = useRef(false);

  // Keep the basket across pages and visits (shared with the product pages).
  useEffect(() => {
    const load = () => { try { setCart(JSON.parse(localStorage.getItem("sa2zim-cart") || "{}")); } catch { /* ignore */ } };
    load();
    cartLoaded.current = true;
    if (new URLSearchParams(window.location.search).get("cart")) setCartOpen(true);
    window.addEventListener("sa2zim-cart-updated", load);
    return () => window.removeEventListener("sa2zim-cart-updated", load);
  }, []);
  useEffect(() => {
    if (!cartLoaded.current) return;
    try { localStorage.setItem("sa2zim-cart", JSON.stringify(cart)); } catch { /* ignore */ }
  }, [cart]);

  useEffect(() => {
    const header = document.querySelector("header");
    const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = document.querySelectorAll(
      ".section, .promise-bar, .packages-section, .family-section, .testimonial-section, .footer-top",
    );
    targets.forEach((target) => target.classList.add("reveal-section"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.1, rootMargin: "0px 0px -45px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [view]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = products.reduce((sum, p) => sum + (cart[p.id] || 0) * p.price, 0);
  const filtered = products.filter((p) =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const add = (id: string) => {
    const source = document.querySelector(`[data-product-id="${id}"] img`);
    const target = document.querySelector(".cart-button");
    if (source && target && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const from = source.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const flyer = (source as HTMLImageElement).cloneNode(true) as HTMLImageElement;
      flyer.className = "flying-product";
      Object.assign(flyer.style, {
        left: `${from.left + from.width / 2 - 24}px`,
        top: `${from.top + from.height / 2 - 24}px`,
        "--fly-x": `${to.left + to.width / 2 - from.left - from.width / 2}px`,
        "--fly-y": `${to.top + to.height / 2 - from.top - from.height / 2}px`,
      });
      document.body.appendChild(flyer);
      flyer.addEventListener("animationend", () => flyer.remove());
    }
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setToast("Added to your basket");
    setBasketPulse(true);
    window.setTimeout(() => setToast(""), 2200);
    window.setTimeout(() => setBasketPulse(false), 520);
  };
  const update = (id: string, amount: number) => {
    setCart((c) => {
      const next = { ...c, [id]: Math.max(0, (c[id] || 0) + amount) };
      if (!next[id]) delete next[id];
      return next;
    });
  };
  const navigate = (next: typeof view) => {
    setView(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cartItems = useMemo(() => products.filter((p) => cart[p.id]), [cart]);

  return <div className="app">
    <div className="announcement">
      <span>South African Products Delivered Across Zimbabwe</span>
      <strong>Shop online today <Icon name="arrow" size={15} /></strong>
    </div>

    <header>
      <div className="nav-shell">
        <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "x" : "menu"} /></button>
        <Logo />
        <nav className={menuOpen ? "open" : ""}>
          <button onClick={() => navigate("home")}>Home</button>
          <button onClick={() => navigate("shop")}>Shop</button>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#packages" onClick={() => setMenuOpen(false)}>Grocery Packages</a>
          <button onClick={() => navigate("wholesale")}>Wholesale</button>
          <a href="#how">How it works</a>
        </nav>
        <div className="nav-actions">
          <button className="track-link" onClick={() => navigate("track")}><Icon name="location" size={18} /> Track order</button>
          <button className="icon-button desktop-only" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Icon name={searchOpen ? "x" : "search"} /></button>
          <button className="icon-button desktop-only" onClick={() => { window.location.href = "/account"; }} aria-label="My account"><Icon name="user" /></button>
          <button className={`icon-button cart-button ${basketPulse ? "pulse" : ""}`} onClick={() => setCartOpen(true)}><Icon name="cart" /><b key={count}>{count}</b></button>
        </div>
      </div>
      <div className={`nav-search ${searchOpen ? "open" : ""}`}>
        <label><Icon name="search" /><input autoFocus={searchOpen} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search South African products..." onKeyDown={(e) => { if (e.key === "Enter") { setSearchOpen(false); navigate("shop"); } }} /></label>
        <button onClick={() => { setSearchOpen(false); navigate("shop"); }}>View results <Icon name="arrow" /></button>
      </div>
    </header>

    {view === "home" && <>
      <main className="page-enter">
        <section className="hero">
          <Image src="/assets/sa2zim-hero.png" alt="Family unpacking a SA2ZIM grocery delivery" fill priority unoptimized sizes="100vw" />
          <div className="hero-shade" />
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
          <div className="hero-route" aria-label="Illustrated delivery route from South Africa to Zimbabwe">
            <span className="route-label route-sa">South Africa</span>
            <svg viewBox="0 0 250 105" role="img"><path d="M21 82 C70 12 156 108 229 25" /><circle cx="21" cy="82" r="5" /><circle cx="229" cy="25" r="5" /></svg>
            <i><Icon name="truck" size={17} /></i>
            <span className="route-label route-zim">Zimbabwe</span>
          </div>
          <div className="hero-content">
            <span className="eyebrow light"><i /> SOUTH AFRICA TO ZIMBABWE</span>
            <h1>Shop South Africa.<br />We Deliver <em>Zimbabwe.</em></h1>
            <p>Your favourite groceries, home essentials and more—carefully shopped, packed and delivered to your doorstep.</p>
            <div className="hero-buttons">
              <button className="btn btn-orange" onClick={() => navigate("shop")}>Shop now <Icon name="arrow" /></button>
              <a className="btn btn-glass" href="#packages">Explore packages</a>
            </div>
            <div className="hero-trust">
              <span><Icon name="shield" /> Secure payments</span>
              <span><Icon name="truck" /> Reliable delivery</span>
              <span><Icon name="phone" /> Local support</span>
            </div>
          </div>
          <div className="delivery-badge">
            <span><Icon name="truck" /></span>
            <div><small>CROSS-BORDER DELIVERY</small><strong>SA → ZIM</strong></div>
          </div>
        </section>

        <section className="promise-bar">
          <div><Icon name="shield" /><span><strong>Shop with confidence</strong><small>Secure, transparent payments</small></span></div>
          <div><Icon name="box" /><span><strong>Carefully packed</strong><small>Handled with care in South Africa</small></span></div>
          <div><Icon name="truck" /><span><strong>Reliable delivery</strong><small>Across major Zimbabwe cities</small></span></div>
          <div><Icon name="phone" /><span><strong>We’re here to help</strong><small>Friendly WhatsApp support</small></span></div>
        </section>

        <section className="section" id="categories">
          <div className="section-heading">
            <div><span className="eyebrow">EVERYDAY ESSENTIALS</span><h2>Shop by category</h2></div>
            <button className="text-link" onClick={() => navigate("shop")}>View all categories <Icon name="arrow" /></button>
          </div>
          <div className="category-grid">
            {categories.map((c) => <button className="category-card" key={c.name} onClick={() => { setCategory(c.name); navigate("shop"); }}>
              <Image src={c.image} alt={`${c.name} category`} fill sizes="(max-width: 720px) 154px, 17vw" />
              <span>{c.name}<i><Icon name="arrow" size={18} /></i></span>
            </button>)}
          </div>
          {!categories.length && <div className="catalogue-empty"><Icon name="box" size={30} /><strong>Categories are being prepared</strong><span>SA2ZIM staff can publish categories from the secure admin workspace.</span></div>}
        </section>

        <section className="section product-section">
          <div className="section-heading">
            <div><span className="eyebrow">CUSTOMER FAVOURITES</span><h2>Popular right now</h2><p>South African essentials at prices you can trust.</p></div>
            <button className="text-link" onClick={() => navigate("shop")}>Shop all products <Icon name="arrow" /></button>
          </div>
          <div className="product-grid">
            {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} onAdd={add} liked={liked.includes(p.id)} onLike={() => setLiked((l) => l.includes(p.id) ? l.filter((x) => x !== p.id) : [...l, p.id])} />)}
          </div>
          {!products.length && <div className="catalogue-empty"><Icon name="bag" size={30} /><strong>The live catalogue is being stocked</strong><span>No product is shown until its price, stock and import eligibility are verified in Payload.</span></div>}
        </section>

        <section className="packages-section" id="packages">
          <div className="package-copy">
            <span className="eyebrow light">MORE VALUE. LESS WORRY.</span>
            <h2>Family grocery<br />packages</h2>
            <p>Thoughtfully selected everyday staples for every household size. One simple order, everything your family needs.</p>
            <button className="btn btn-white" onClick={() => navigate("shop")}>Explore all packages <Icon name="arrow" /></button>
            <small>Packages can be customised to suit your family.</small>
          </div>
          <div className="package-cards">
            {[
              { name: "Small Family", meta: "Essentials for 2–3 people", price: 849, image: "https://images.unsplash.com/photo-1601598851547-4302969d0614?auto=format&fit=crop&w=700&q=85" },
              { name: "Medium Family", meta: "Our most popular package", price: 1499, image: "https://images.unsplash.com/photo-1584473457493-17c4c24290c8?auto=format&fit=crop&w=700&q=85", popular: true },
              { name: "Large Family", meta: "Maximum value for 6+", price: 2399, image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=700&q=85" },
            ].map((p) => <article className="package-card" key={p.name}>
              <div className="package-image"><Image src={p.image} alt={`${p.name} package`} fill unoptimized sizes="245px" />{p.popular && <span>Most popular</span>}</div>
              <div className="package-info"><h3>{p.name}</h3><p>{p.meta}</p><ul><li>Pantry staples</li><li>Cleaning essentials</li><li>Breakfast favourites</li></ul><div><span>from <strong>R {p.price.toLocaleString()}</strong></span><button onClick={() => { if (products[0]) add(products[0].id); if (products[1]) add(products[1].id); setCartOpen(true); }}><Icon name="arrow" /></button></div></div>
            </article>)}
          </div>
        </section>

        <section className="section how-section" id="how">
          <div className="center-heading"><span className="eyebrow">SIMPLE & RELIABLE</span><h2>From South Africa to your doorstep</h2><p>We make cross-border shopping feel easy.</p></div>
          <div className="steps">
            {[
              ["01", "bag", "Browse & shop", "Choose products or a ready-made grocery package."],
              ["02", "check", "Place your order", "Pay securely with a clear breakdown of every cost."],
              ["03", "box", "We shop & pack", "Our team carefully purchases and packs your order."],
              ["04", "truck", "Delivered to Zimbabwe", "Track your delivery right to its destination."],
            ].map(([n, icon, title, text], i) => <article className="step" key={n}>
              <span className="step-num">{n}</span><div className="step-icon"><Icon name={icon as IconName} size={30} /></div>
              <h3>{title}</h3><p>{text}</p>{i < 3 && <i className="step-line"><Icon name="arrow" /></i>}
            </article>)}
          </div>
        </section>

        <section className="family-section">
          <div className="family-image"><Image src="https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=1200&q=90" alt="Happy family together" fill unoptimized sizes="(max-width: 720px) 100vw, 50vw" /><span><Icon name="heart" /> Made for families, near and far</span></div>
          <div className="family-copy">
            <span className="eyebrow">SEND LOVE HOME</span>
            <h2>Shop for your loved ones in Zimbabwe.</h2>
            <p>Wherever you are in the world, you can fill their pantry and make everyday life a little easier. You choose. We handle the rest.</p>
            <ol>
              <li><span>1</span><div><strong>Choose their favourites</strong><small>Shop products or pick a family package.</small></div></li>
              <li><span>2</span><div><strong>Add their Zimbabwe address</strong><small>Tell us where your loved ones are.</small></div></li>
              <li><span>3</span><div><strong>We deliver with care</strong><small>Follow every step with live order tracking.</small></div></li>
            </ol>
            <button className="btn btn-green" onClick={() => navigate("shop")}>Start shopping for family <Icon name="arrow" /></button>
          </div>
        </section>

        <section className="section destinations">
          <div className="section-heading"><div><span className="eyebrow">GROWING EVERY WEEK</span><h2>Delivering across Zimbabwe</h2><p>Reliable delivery to major cities, towns and collection points.</p></div></div>
          <div className="city-grid">
            {["Harare", "Bulawayo", "Gweru", "Mutare", "Masvingo", "Kwekwe", "Chitungwiza"].map((city, i) => <div className={i === 0 ? "city featured" : "city"} key={city}><Icon name="location" /><span><strong>{city}</strong><small>{i < 4 ? "Doorstep & collection" : "Collection points"}</small></span><Icon name="chevron" /></div>)}
            <div className="city-more"><strong>More locations coming soon</strong><small>Expanding our delivery network across Zimbabwe.</small></div>
          </div>
        </section>

        <section className="testimonial-section">
          <div className="center-heading"><span className="eyebrow light">SAMPLE CUSTOMER STORIES</span><h2>Why families choose SA2ZIM</h2></div>
          <div className="testimonials">
            {[
              ["“The process was so simple. I ordered groceries for my mum in Harare and could follow the whole journey.”", "Tariro M.", "Johannesburg → Harare"],
              ["“Clear prices, friendly WhatsApp updates, and everything arrived properly packed. Exactly what we needed.”", "Rudo N.", "Bulawayo"],
              ["“The family package saves me so much time every month. It’s now my easiest way to send support home.”", "Simba K.", "London → Gweru"],
            ].map((t) => <article key={t[1]}><div className="stars">★★★★★</div><blockquote>{t[0]}</blockquote><div><span>{t[1][0]}</span><p><strong>{t[1]}</strong><small>{t[2]}</small></p></div></article>)}
          </div>
          <p className="sample-note">Sample testimonials shown for design demonstration.</p>
        </section>
      </main>
    </>}

    {view === "shop" && <ShopView products={products} filtered={filtered} search={search} setSearch={setSearch} category={category} setCategory={setCategory} add={add} liked={liked} setLiked={setLiked} />}
    {view === "track" && <TrackingView tracking={tracking} setTracking={setTracking} />}
    {view === "wholesale" && <WholesaleView />}
    {view === "checkout" && <CheckoutView subtotal={subtotal} products={products} cart={cart} customer={customer} onBack={() => setCartOpen(true)} onConfirm={(orderNumber, note) => { setConfirmedOrder(orderNumber); setPaymentNote(note || ""); setCart({}); navigate("confirmed"); }} />}
    {view === "confirmed" && <ConfirmationView note={paymentNote} orderNumber={confirmedOrder} onTrack={() => navigate("track")} onHome={() => navigate("home")} />}

    <footer>
      <div className="footer-top"><div><Logo /><p>Your South African shopping experience, delivered to your doorstep in Zimbabwe.</p><button className="whatsapp"><Icon name="phone" /> Chat with us on WhatsApp</button></div>
        <div><strong>Shop</strong><button onClick={() => navigate("shop")}>All products</button><a href="#categories">Categories</a><a href="#packages">Grocery packages</a><button onClick={() => navigate("wholesale")}>Wholesale</button></div>
        <div><strong>Help & support</strong><a href="#how">How it works</a><button onClick={() => navigate("track")}>Track your order</button><a href="#">Delivery information</a><a href="#">Returns & refunds</a><a href="#">FAQs</a></div>
        <div><strong>Stay in the loop</strong><p>Get offers and delivery updates in your inbox.</p><label><input placeholder="Your email address" /><button><Icon name="arrow" /></button></label><small>Secure payments in ZAR • Visa • Mastercard • EFT</small></div>
      </div>
      <div className="footer-bottom"><span>© 2026 SA2ZIM. All rights reserved.</span><span><a href="#">Privacy policy</a><a href="#">Terms & conditions</a></span></div>
    </footer>

    <div className={`support-popover ${supportOpen ? "open" : ""}`}>
      <button onClick={() => setSupportOpen(false)}><Icon name="x" size={16} /></button>
      <span>SA2ZIM SUPPORT</span><strong>How can we help?</strong>
      <p>Chat with our friendly team about products, orders or delivery.</p>
      <a href="https://wa.me/" target="_blank" rel="noreferrer"><Icon name="phone" size={17} /> Start WhatsApp chat</a>
    </div>
    <button className={`float-whatsapp ${supportOpen ? "active" : ""}`} onClick={() => setSupportOpen(!supportOpen)} aria-label="WhatsApp support"><Icon name={supportOpen ? "x" : "phone"} /></button>
    {toast && <div className="success-toast" role="status"><span><Icon name="check" size={15} /></span>{toast}<button onClick={() => setCartOpen(true)}>View basket</button></div>}
    <div className="mobile-bottom">
      <button onClick={() => navigate("home")}><Icon name="bag" /><span>Home</span></button>
      <button onClick={() => navigate("shop")}><Icon name="search" /><span>Shop</span></button>
      <button onClick={() => navigate("track")}><Icon name="location" /><span>Track</span></button>
      <button onClick={() => setCartOpen(true)}><Icon name="cart" /><span>Basket</span><b>{count}</b></button>
    </div>

    {cartOpen && <div className="overlay" onMouseDown={() => setCartOpen(false)}>
      <aside className="cart-drawer" onMouseDown={(e) => e.stopPropagation()}>
        <div className="drawer-head"><div><span>Your basket</span><small>{count} {count === 1 ? "item" : "items"}</small></div><button onClick={() => setCartOpen(false)}><Icon name="x" /></button></div>
        {cartItems.length ? <>
          <div className="cart-list">{cartItems.map((p) => <div className="cart-item" key={p.id}>
            <Image src={p.image} alt={p.name} width={74} height={74} /><div><strong>{p.name}</strong><small>In stock</small><div className="qty"><button onClick={() => update(p.id, -1)}><Icon name="minus" size={15} /></button><span>{cart[p.id]}</span><button onClick={() => update(p.id, 1)}><Icon name="plus" size={15} /></button></div></div><b>R {(p.price * cart[p.id]).toFixed(2)}</b>
          </div>)}</div>
          <div className="cart-summary"><p><span>Products subtotal</span><strong>R {subtotal.toFixed(2)}</strong></p><p><span>Service fee</span><strong>Calculated at checkout</strong></p><p><span>Delivery</span><strong>Calculated by destination</strong></p><div><span>Estimated subtotal</span><strong>R {subtotal.toFixed(2)}</strong></div><button className="btn btn-green" onClick={() => { setCartOpen(false); navigate("checkout"); }}>Proceed to checkout <Icon name="arrow" /></button><small><Icon name="shield" size={15} /> Secure checkout. No hidden charges.</small></div>
        </> : <div className="empty-cart"><span><Icon name="cart" size={38} /></span><h3>Your basket is empty</h3><p>Add a few South African favourites and they’ll appear here.</p><button className="btn btn-green" onClick={() => { setCartOpen(false); navigate("shop"); }}>Start shopping</button></div>}
      </aside>
    </div>}
  </div>;
}

function ProductCard({ product: p, onAdd, liked, onLike }: { product: StoreProduct; onAdd: (id: string) => void; liked: boolean; onLike: () => void }) {
  const [addState, setAddState] = useState<"idle" | "loading" | "added">("idle");
  const handleAdd = () => {
    if (addState !== "idle") return;
    setAddState("loading");
    window.setTimeout(() => {
      onAdd(p.id);
      setAddState("added");
      window.setTimeout(() => setAddState("idle"), 1200);
    }, 280);
  };
  return <article className="product-card" data-product-id={p.id}>
    <div className="product-image"><a href={`/product/${p.slug}`} aria-label={`View ${p.name}`}><Image src={p.image} alt={p.name} fill sizes="(max-width: 720px) 50vw, 25vw" /></a>{p.tag && <span>{p.tag}</span>}<button className={liked ? "liked" : ""} onClick={onLike}><Icon name="heart" size={19} /></button></div>
    <div className="product-info"><small>{p.category}</small><h3><a href={`/product/${p.slug}`}>{p.name}</a></h3>{!!p.ratingCount && <small className="rating-line">★ {p.rating?.toFixed(1)} ({p.ratingCount})</small>}<span className={`stock ${p.available ? "" : "review"}`}><i /> {p.availabilityLabel}</span><div className="product-buy"><p><strong>R {p.price.toFixed(2)}</strong>{p.old && <del>R {p.old}</del>}</p><button className={addState} disabled={!p.available || addState !== "idle"} onClick={handleAdd} aria-label={p.available ? `Add ${p.name} to basket` : `${p.name} requires eligibility review`}>{addState === "loading" ? <i className="button-spinner" /> : addState === "added" ? <Icon name="check" /> : <Icon name="plus" />}</button></div></div>
  </article>;
}

function ShopView({ products, filtered, search, setSearch, category, setCategory, add, liked, setLiked }: any) {
  const filters = ["All", "Groceries & Food", "Household", "Electronics", "Beauty & Care"];
  const [loading, setLoading] = useState(false);
  const updateSearch = (value: string) => {
    setSearch(value);
    setLoading(true);
    window.setTimeout(() => setLoading(false), 320);
  };
  const updateCategory = (value: string) => {
    setCategory(value);
    setLoading(true);
    window.setTimeout(() => setLoading(false), 320);
  };
  return <main className="page shop-page page-enter">
    <div className="page-intro"><span className="eyebrow">SHOP SOUTH AFRICA</span><h1>Everyday favourites,<br /><em>delivered home.</em></h1><p>Browse quality groceries, household essentials, electronics and more.</p></div>
    <div className="shop-toolbar"><label><Icon name="search" /><input value={search} onChange={(e) => updateSearch(e.target.value)} placeholder="Search products..." /></label><select><option>Sort: Popular</option><option>Price: Low to high</option><option>Price: High to low</option></select></div>
    <div className="shop-layout"><aside><strong>Categories</strong>{filters.map((f) => <button className={category === f ? "active" : ""} onClick={() => updateCategory(f)} key={f}><span>{f}</span><small>{f === "All" ? products.length : products.filter((p: StoreProduct) => p.category === f).length}</small></button>)}<hr /><strong>Price range</strong><input type="range" min="0" max="3500" /><div className="range-label"><span>R 0</span><span>R 3,500+</span></div></aside>
      <div><div className="results-head"><strong>{filtered.length} products</strong><span>Available to order from South Africa</span></div>{loading ? <div className="product-grid skeleton-grid">{[1,2,3,4,5,6].map((n) => <div className="product-skeleton" key={n}><i /><span /><span /><b /></div>)}</div> : filtered.length ? <div className="product-grid results-grid">{filtered.map((p: StoreProduct) => <ProductCard key={p.id} product={p} onAdd={add} liked={liked.includes(p.id)} onLike={() => setLiked((l: string[]) => l.includes(p.id) ? l.filter((x) => x !== p.id) : [...l, p.id])} />)}</div> : <div className="catalogue-empty"><Icon name="search" size={30} /><strong>No verified products found</strong><span>Try another search, or check back after the catalogue team publishes stock.</span></div>}</div>
    </div>
  </main>;
}

function TrackingView({ tracking, setTracking }: { tracking: boolean; setTracking: (v: boolean) => void }) {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const stages = ["order-received", "payment-verified", "confirmed", "shopping-in-progress", "goods-packed", "dispatched", "customs-processing", "arrived-zimbabwe", "out-for-delivery", "delivered"];
  const activeIndex = result?.found ? Math.max(0, stages.indexOf(result.status)) : 0;
  return <main className="page tracking-page page-enter">
    <div className="track-hero"><span className="track-icon"><Icon name="truck" size={34} /></span><span className="eyebrow">FOLLOW EVERY STEP</span><h1>Track your SA2ZIM order</h1><p>Enter your order number to see its latest journey from South Africa to Zimbabwe.</p>
      <div className="track-search track-search-secure"><input placeholder="e.g. SA2ZIM-2026-000001" value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} /><input type="email" placeholder="Checkout email" value={email} onChange={(event) => setEmail(event.target.value)} /><button className="btn btn-orange" disabled={loading} onClick={async () => { setLoading(true); const response = await trackOrder(orderNumber, email); setResult(response); setTracking(response.found); setLoading(false); }}>{loading ? "Checking..." : "Track order"} <Icon name="arrow" /></button></div>
      <small><Icon name="shield" size={15} /> Both the order reference and checkout email are required to protect your delivery details.</small>
      {result && !result.found && <p className="tracking-error" role="alert">{result.error}</p>}
    </div>
    {tracking && result?.found && <section className="tracking-result">
      <div className="order-summary"><div><small>ORDER NUMBER</small><strong>#{result.orderNumber}</strong></div><div><small>DESTINATION</small><strong>{result.destination}, Zimbabwe</strong></div><div><small>PAYMENT STATUS</small><strong>{result.paymentStatus.replaceAll("-", " ")}</strong></div><span>{result.status.replaceAll("-", " ")}</span></div>
      <div className="timeline">
        {stages.map((stage, i) => { const event = result.history.find((entry) => entry.status === stage); return <div className={i < activeIndex ? "done" : i === activeIndex ? "current" : ""} key={stage}><i>{i < activeIndex ? <Icon name="check" size={15} /> : i + 1}</i><span><strong>{stage.replaceAll("-", " ")}</strong><small>{event ? new Date(event.changedAt).toLocaleDateString() : i === activeIndex ? "Current status" : "Pending"}</small></span></div>; })}
      </div>
    </section>}
  </main>;
}

function WholesaleView() {
  return <main className="page wholesale-page page-enter">
    <div className="wholesale-hero"><div><span className="eyebrow light">SA2ZIM FOR BUSINESS</span><h1>Buy in bulk.<br />Save more.<br /><em>Grow your business.</em></h1><p>Direct access to South African products, transparent bulk pricing and organised delivery for Zimbabwean retailers.</p><a className="btn btn-orange" href="#quote">Request a wholesale quote <Icon name="arrow" /></a></div><div className="wholesale-image"><Image src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=90" alt="Warehouse shelves with wholesale products" fill unoptimized sizes="(max-width: 720px) 100vw, 50vw" /></div></div>
    <section className="section wholesale-benefits">{[["box", "Bulk product sourcing", "Groceries, household goods and general merchandise."], ["check", "Better volume pricing", "Clear quotations tailored to your order size."], ["truck", "Cross-border logistics", "Consolidated packing and delivery to Zimbabwe."]].map(([i, h, p]) => <article key={h}><span><Icon name={i as IconName} /></span><h3>{h}</h3><p>{p}</p></article>)}</section>
    <section className="quote-section" id="quote"><div><span className="eyebrow">LET’S GROW TOGETHER</span><h2>Tell us what your business needs.</h2><p>Our wholesale team will prepare a clear, no-obligation quotation.</p></div><form onSubmit={(e) => { e.preventDefault(); alert("Thanks! Your wholesale enquiry has been received."); }}><input required placeholder="Business or shop name" /><input required placeholder="Your full name" /><input required placeholder="WhatsApp number" /><select required><option value="">Delivery city</option><option>Harare</option><option>Bulawayo</option><option>Gweru</option></select><textarea placeholder="Products and quantities you need" /><button className="btn btn-green">Submit quote request <Icon name="arrow" /></button></form></section>
  </main>;
}

function CheckoutView({ subtotal, products, cart, customer, onBack, onConfirm }: { subtotal: number; products: StoreProduct[]; cart: Cart; customer?: { fullName: string; email: string; phone: string } | null; onBack: () => void; onConfirm: (orderNumber: string, note?: string) => void }) {
  const service = subtotal * .08;
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  return <main className="page checkout-page page-enter"><div className="checkout-title"><span className="eyebrow">SECURE CHECKOUT</span><h1>Where should we deliver?</h1><p>All costs are recalculated securely before your order is created.</p><div className="checkout-progress"><i className="active" /><i /><i /><span>Details</span><span>Delivery</span><span>Payment</span></div></div><form onSubmit={async (e) => { e.preventDefault(); setSubmitting(true); setError(""); const result = await createOrderRequest(new FormData(e.currentTarget), products.filter((p) => cart[p.id]).map((p) => ({ productId: p.id, quantity: cart[p.id] }))); setSubmitting(false); if (result.success) { if (result.redirectURL) { window.location.href = result.redirectURL; return; } onConfirm(result.orderNumber, result.paymentNote); } else setError(result.error); }} className="checkout-grid"><div className="checkout-form"><section><span>1</span><h2>Your details</h2><div className="form-grid"><label>Full name<input name="fullName" required defaultValue={customer?.fullName} placeholder="e.g. Tendai Moyo" /></label><label>Phone / WhatsApp<input name="phone" required defaultValue={customer?.phone} placeholder="+263 7..." /></label><label className="wide">Email address<input name="email" required type="email" defaultValue={customer?.email} placeholder="you@example.com" /></label></div></section><section><span>2</span><h2>Delivery information</h2><div className="form-grid"><label>Province<select name="province" required><option>Harare</option><option>Bulawayo</option><option>Midlands</option><option>Manicaland</option></select></label><label>City or town<select name="city" required><option>Harare</option><option>Bulawayo</option><option>Gweru</option><option>Mutare</option><option>Masvingo</option><option>Kwekwe</option><option>Chitungwiza</option></select></label><label className="wide">Residential address<input name="address" required placeholder="Street, suburb and nearby landmark" /></label><label className="wide">Discount code (optional)<input name="discountCode" placeholder="e.g. WELCOME10" autoCapitalize="characters" /></label><label className="wide">Delivery method<select name="deliveryMethod" required><option value="home-delivery">Home delivery</option><option value="collection-point">Collection point</option></select></label></div></section><section><span>3</span><h2>Payment</h2><div className="payment-unavailable"><Icon name="shield" /><span><strong>Secure payment with Paystack</strong><small>After you place the order you’ll be taken to Paystack to pay by card or mobile money. We only mark an order paid once Paystack confirms it.</small></span></div></section>{error && <p className="checkout-error" role="alert">{error}</p>}</div>
    <aside className="checkout-summary"><h3>Order estimate</h3><p><span>Products subtotal</span><strong>R {subtotal.toFixed(2)}</strong></p><p><span>Service fee (8%)</span><strong>R {service.toFixed(2)}</strong></p><p><span>Delivery</span><strong>Calculated from configured location</strong></p><div><span>Current estimate</span><strong>R {(subtotal + service).toFixed(2)}+</strong></div><small>The server validates current product prices, stock and configured delivery fees before creating your order.</small><button className={`btn btn-green ${submitting ? "is-loading" : ""}`} disabled={submitting} type="submit">{submitting ? <><i className="button-spinner" /> Validating order...</> : <>Place order & pay <Icon name="arrow" /></>}</button><button type="button" className="back-button" onClick={onBack}>Back to basket</button></aside></form></main>;
}

function ConfirmationView({ orderNumber, note, onTrack, onHome }: { orderNumber: string; note?: string; onTrack: () => void; onHome: () => void }) {
  return <main className="page confirmation page-enter"><span><Icon name="check" size={42} /></span><small>ORDER REQUEST RECEIVED • AWAITING PAYMENT</small><h1>Thank you! Your SA2ZIM order has been received.</h1><p>Your order <strong>#{orderNumber}</strong> has been saved. It is not yet paid or confirmed. {note || "We’ll only update payment status after the payment provider verifies the transaction."}</p><div><button className="btn btn-green" onClick={onTrack}>Track this order <Icon name="arrow" /></button><button className="btn btn-outline" onClick={onHome}>Back to home</button></div></main>;
}
