const WHATSAPP_NUMBER = "919704225107";

const products = [
  {
    slug: "peanut-butter-sandwich",
    name: "Peanut Butter Sandwich",
    category: "Sandwiches",
    categoryKey: "sandwiches",
    price: 35,
    image: "/assets/peanut-butter-sandwich.jpg",
    description: "Whole wheat bread, creamy peanut butter, banana and seeds.",
    ingredients: "Whole wheat bread, peanut butter, banana, dry fruits and seeds.",
    calories: 320,
    protein: "12g",
    fibre: "6g",
    note: "A feel-good classic with creamy peanut butter, fresh banana and a little crunch in every bite."
  },
  {
    slug: "overnight-oats",
    name: "Overnight Oats",
    category: "Overnight Oats",
    categoryKey: "overnight",
    price: 49,
    image: "/assets/overnight-oats.jpg",
    description: "Oats, milk, apple, banana, dry fruits and honey.",
    ingredients: "Overnight soaked oats, milk, banana, peanut butter, dry fruits, seeds.",
    calories: 285,
    protein: "10g",
    fibre: "8g",
    note: "Slow-soaked oats topped with fruit and a touch of honey for a fresh start to your day."
  },
  {
    slug: "chocolate-oats",
    name: "Chocolate Oats",
    category: "Chocolate Specials",
    categoryKey: "chocolate",
    price: 59,
    image: "/assets/chocolate-oats.jpg",
    description: "Chocolate oats, milk, banana and a sprinkle of chocolate.",
    ingredients: "Chocolate oats, milk, banana, apple, honey, peanut butter, dry fruits, seeds.",
    calories: 340,
    protein: "11g",
    fibre: "7g",
    note: "Rich cocoa meets wholesome oats for a chocolatey little treat that still feels good."
  },
  {
    slug: "high-protein-oats",
    name: "High Protein Oats",
    category: "High Protein",
    categoryKey: "protein",
    price: 99,
    image: "/assets/high-protein-oats.png",
    description: "Oats, milk, whey protein, banana and nuts.",
    ingredients: "Oats, milk, banana, peanut butter, dry fruits, seeds, whey protein.",
    calories: 390,
    protein: "24g",
    fibre: "9g",
    note: "A satisfying bowl packed with oats, fruit and protein to keep you going for longer."
  }
];

const carouselSlides = [
  ...products.map((product) => ({ ...product, kind: "product" })),
  {
    name: "Eat Smart. Live Healthy.",
    description: "Wholesome choices for a brighter everyday.",
    image: "/assets/nutribite-healthy-living-banner.png",
    kind: "brand"
  },
  {
    name: "Monthly Plans Coming Soon",
    description: "Stay tuned for nutritious meals and convenient monthly plans.",
    image: "/assets/nutribite-monthly-plans-banner.png",
    kind: "brand",
    fit: "contain"
  }
];

const waLink = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Huzurabad, Karimnagar")}`;
const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent("Nutri Bite Huzurabad Karimnagar")}`;
const linkedinSearchUrl = `https://www.linkedin.com/search/results/companies/?keywords=${encodeURIComponent("Nutri Bite")}`;
const money = (price) => `₹${price}`;
const icon = (name) => {
  const paths = {
    cart: `<path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>`,
    quality: `<path d="M12 3 4.5 6v5.2c0 4.8 3.2 8.8 7.5 10.8 4.3-2 7.5-6 7.5-10.8V6L12 3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>`,
    heart: `<path d="M20.8 8.8c0 5.1-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.8A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.5Z"/>`,
    bolt: `<path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/>`,
    protein: `<path d="M4 9v6m3-9v12m10-12v12m3-9v6M7 12h10"/>`,
    check: `<path d="m5 12 4 4L19 6"/>`,
    pin: `<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>`,
    phone: `<path d="M7 3h3l2 5-2 1.5a14 14 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2A16 16 0 0 1 5 5c0-1.1.9-2 2-2Z"/>`,
    mail: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>`
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.check}</svg>`;
};

function header(active) {
  const nav = [
    ["Home", "/", "home"],
    ["Menu", "/menu", "menu"],
    ["About", "/about", "about"],
    ["Contact", "/contact", "contact"]
  ];
  return `<header class="site-header"><div class="header-inner">
    <a class="brand" href="/" aria-label="Nutri Bite home"><img class="brand-logo-image" src="/assets/nutri-bite-logo.png" alt=""/><span class="brand-copy"><span class="brand-name">Nutri Bite</span><span class="brand-tagline">&ldquo;Eat Healthy. Stay Healthy.&rdquo;</span></span></a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="main-nav" aria-label="Main navigation">${nav.map(([label, href, key]) => `<a class="${active === key ? "active" : ""}" href="${href}">${label}</a>`).join("")}</nav>
    <a class="header-cart${active === "cart" ? " active" : ""}" href="/cart" aria-label="My Cart"><span class="header-cart-icon">${icon("cart")}</span><span>My Cart</span><span class="header-cart-count" data-cart-count hidden>0</span></a>
    <a class="button button-dark header-order" href="${waLink("Hi Nutri Bite! I'd like to place an order.")}" target="_blank" rel="noreferrer">Order Now</a>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="footer-main">
    <div class="footer-brand"><a class="brand brand-light" href="/" aria-label="Nutri Bite home"><img class="brand-logo-image" src="/assets/nutri-bite-logo.png" alt=""/></a><p>Eat Healthy. Stay Healthy.</p></div>
    <div class="footer-links"><h3>Quick Links</h3><a href="/">Home</a><a href="/menu">Menu</a><a href="/about">About</a><a href="/contact">Contact</a></div>
    <div class="footer-links"><h3>Our Menu</h3><a href="/menu">Sandwiches</a><a href="/menu">Overnight Oats</a><a href="/menu">Chocolate Specials</a><a href="/menu">High Protein</a></div>
    <div class="footer-contact"><h3>Contact Us</h3><a href="tel:+919704225107">${icon("phone")}<span>+91 97042 25107</span></a><a href="mailto:nutribite121@gmail.com">${icon("mail")}<span>nutribite121@gmail.com</span></a><div class="social-links" aria-label="Social media"><a class="instagram-profile" href="https://www.instagram.com/_nutri_bite_121/" aria-label="Instagram @_nutri_bite_121" target="_blank" rel="noreferrer"><span aria-hidden="true">◎</span><span class="instagram-handle">@_nutri_bite_121</span></a><a href="${youtubeSearchUrl}" aria-label="Search YouTube for Nutri Bite Huzurabad Karimnagar" target="_blank" rel="noreferrer">▶</a><a href="${linkedinSearchUrl}" aria-label="Search LinkedIn for Nutri Bite" target="_blank" rel="noreferrer">in</a></div></div>
  </div><div class="footer-bottom"><span>© 2025 Nutri Bite. All rights reserved.</span><span>Good Food. Good Mood.</span></div></footer><section class="subscribe-bar" aria-labelledby="subscribe-title">
    <div class="subscribe-copy"><h2 id="subscribe-title">Subscribe now</h2><p>Get new launches and collection news by email or WhatsApp.</p></div>
    <div class="subscribe-actions">
      <form class="subscribe-email-form" data-subscribe-form><input type="email" name="email" aria-label="Your email address" placeholder="Your email address" autocomplete="email" required/><button type="submit">${icon("mail")}<span>Subscribe by email</span></button></form>
      <a class="subscribe-whatsapp" href="${waLink("Hi Nutri Bite! I'd like to subscribe to new launches and collection news on WhatsApp.")}" target="_blank" rel="noreferrer"><span aria-hidden="true">◉</span> Subscribe on WhatsApp</a>
    </div>
  </section>`;
}

function productCard(product, compact = false) {
  return `<article class="product-card ${compact ? "compact" : ""}">
    <a class="product-image-link" href="/product/${product.slug}" aria-label="View ${product.name}"><img src="${product.cardImage || product.image}" alt="${product.name}" loading="lazy"/><span class="image-arrow" aria-hidden="true">↗</span></a>
    <div class="product-card-body"><p class="eyebrow">${product.category}</p><h3><a href="/product/${product.slug}">${product.name}</a></h3><p class="product-card-description">${product.description}</p><div class="product-card-bottom"><strong>${money(product.price)}</strong><a class="button button-small button-green" href="${waLink(`Hi Nutri Bite! I'd like to order ${product.name} for ${money(product.price)}.`)}" target="_blank" rel="noreferrer">Order Now <span aria-hidden="true">→</span></a></div><a class="details-link" href="/product/${product.slug}">View details</a></div>
  </article>`;
}

function homePage() {
  return `<main>
    <section class="hero hero-carousel" data-home-carousel aria-label="Featured Nutri Bite products and brand story">
      <div class="hero-carousel-backgrounds" aria-hidden="true">${carouselSlides.map((slide, index) => `<div class="hero-carousel-slide${index === 0 ? " is-active" : ""}" data-slide-kind="${slide.kind}" data-slide-fit="${slide.fit || "cover"}"><img src="${slide.image}" alt="" ${index === 0 ? 'fetchpriority="high"' : 'loading="eager"'}/></div>`).join("")}</div>
      <div class="hero-carousel-shade" aria-hidden="true"></div>
      <div class="hero-carousel-content">
        <div class="hero-copy"><p class="eyebrow hero-eyebrow"><span></span> THE NUTRI BITE</p><h1 data-hero-title>${carouselSlides[0].name}</h1><p class="hero-description" data-hero-description>${carouselSlides[0].description}</p><div class="hero-actions"><a class="button button-green" href="/menu">Explore Menu <span aria-hidden="true">→</span></a><a class="button button-outline" href="${waLink("Hi Nutri Bite! I'd like to place an order.")}" target="_blank" rel="noreferrer"><span aria-hidden="true">◉</span> WhatsApp us</a></div></div>
      </div>
      <div class="hero-carousel-controls" role="group" aria-label="Featured product slideshow">
        <button class="hero-carousel-arrow" type="button" data-carousel-prev aria-label="Previous product">‹</button>
        <div class="hero-carousel-dots">${carouselSlides.map((slide, index) => `<button class="hero-carousel-dot${index === 0 ? " is-active" : ""}" type="button" data-slide-index="${index}" aria-label="Show ${slide.name}" aria-current="${index === 0 ? "true" : "false"}"></button>`).join("")}</div>
        <button class="hero-carousel-arrow" type="button" data-carousel-next aria-label="Next product">›</button>
        <button class="hero-carousel-toggle" type="button" data-carousel-toggle aria-label="Pause slideshow" aria-pressed="false">Ⅱ</button>
      </div>
    </section>
    <section class="section best-sellers"><div class="section-heading"><div><p class="eyebrow">GOOD FOOD, MADE FOR YOU</p><h2>Our Best Sellers</h2></div><a class="text-link" href="/menu">See the full menu <span aria-hidden="true">→</span></a></div><div class="seller-grid">${products.map((product) => productCard(product, true)).join("")}</div></section>
    <section class="brand-promise" id="why-us"><div class="why-inner"><div class="why-title"><p class="eyebrow eyebrow-light">A LITTLE GOODNESS IN EVERY BITE</p><h2>Why Nutri Bite?</h2><p>Everyday food, made with a little more care.</p></div><div class="why-features"><div class="why-feature"><span class="feature-icon">${icon("quality")}</span><span>Quality<br/>Ingredients</span></div><div class="why-feature"><span class="feature-icon">${icon("heart")}</span><span>Fibre-Rich<br/>Options</span></div><div class="why-feature"><span class="feature-icon">${icon("bolt")}</span><span>Convenient<br/>Meals</span></div><div class="why-feature"><span class="feature-icon">${icon("protein")}</span><span>Protein<br/>Options</span></div></div></div><div class="fuel-banner"><div><p class="eyebrow">GOOD FOOD. GREAT TASTE. BETTER YOU.</p><h2>Fuel Your Day with Nutri Bite!</h2><p>Feel-good favourites, made fresh for your everyday.</p><a class="button button-green button-small" href="${waLink("Hi Nutri Bite! I'd like to place an order.")}" target="_blank" rel="noreferrer">Order Now <span aria-hidden="true">→</span></a></div></div></section>
  </main>`;
}

const categories = [["All", "all"], ["Sandwiches", "sandwiches"], ["Overnight Oats", "overnight"], ["Chocolate Specials", "chocolate"], ["High Protein", "protein"]];
function menuPage() {
  return `<main><section class="menu-hero menu-hero-banner" aria-label="Our Menu"><img src="/assets/menu-botanical-banner.png" alt="Our Menu — explore our delicious and nutritious range of healthy food options."/></section>
  <section class="section menu-section" id="menu-items"><div class="category-tabs" role="group" aria-label="Filter menu by category">${categories.map(([label, key], index) => `<button class="category-tab ${index === 0 ? "selected" : ""}" data-category="${key}" aria-pressed="${index === 0}">${label}</button>`).join("")}</div><div class="menu-grid">${products.map((product) => `<article class="menu-product" data-category="${product.categoryKey}"><a class="menu-product-photo" href="/product/${product.slug}"><img src="${product.cardImage || product.image}" alt="${product.name}" loading="lazy"/></a><div class="menu-product-info"><p class="eyebrow">${product.category}</p><h2><a href="/product/${product.slug}">${product.name}</a></h2><p>${product.description}</p><div class="menu-product-order"><strong>${money(product.price)}</strong><a class="button button-small button-green" href="${waLink(`Hi Nutri Bite! I'd like to order ${product.name} for ${money(product.price)}.`)}" target="_blank" rel="noreferrer">Order Now <span aria-hidden="true">→</span></a></div></div></article>`).join("")}</div></section>
  <section class="menu-promo"><div class="menu-promo-content"><p class="eyebrow menu-promo-eyebrow">Good choices. Great taste. Better snacking.</p><h2>More than a snack, a little goodness in every bite.</h2><p>At Nutri Bite, we believe great snacking starts with quality. That's why we bring together carefully selected ingredients, delicious flavours and thoughtful preparation to make every bite worth enjoying. Whether it's your everyday snack or a special moment shared with loved ones, choose Nutri Bite for a taste you'll love.</p><div class="menu-promo-actions"><a class="button button-green" href="#menu-items">Shop wholesome bites <span aria-hidden="true">→</span></a><a class="button button-outline" href="${waLink("Hi Nutri Bite! I'd like help choosing wholesome bites.")}" target="_blank" rel="noreferrer"><span aria-hidden="true">◉</span> Chat on WhatsApp</a></div></div></section></main>`;
}

function productPage(product) {
  const orderUrl = waLink(`Hi Nutri Bite! I'd like to order ${product.name} (${money(product.price)}).`);
  const whatsappUrl = orderUrl;
  const benefits = ["Thoughtfully selected ingredients", "A wholesome option for your everyday", "Satisfying flavour and texture"];
  const carePoints = ["Prepared with care", "Made fresh for your order", "Packed for convenience"];
  return `<main><div class="breadcrumb"><a href="/">Home</a><span>›</span><a href="/menu">Menu</a><span>›</span><span>${product.name}</span></div><section class="product-detail"><div class="detail-image"><img src="${product.image}" alt="${product.name}"/><span class="detail-image-caption">Made fresh, with care</span></div><div class="detail-info"><p class="eyebrow">NUTRI BITE FAVOURITE</p><h1>${product.name}</h1><p class="detail-price">${money(product.price)}</p><div class="product-detail-actions"><button class="button button-green product-add-to-cart" type="button" data-add-to-cart>Add to cart</button><a class="button button-outline product-whatsapp-link" href="${whatsappUrl}" data-order-link target="_blank" rel="noreferrer"><span class="whatsapp-mark" aria-hidden="true">◉</span> WhatsApp us</a></div><p class="cart-status" data-cart-status aria-live="polite"></p><p class="detail-description">${product.description} ${product.note}</p><ul class="product-benefits">${benefits.map((text) => `<li><span aria-hidden="true">✓</span>${text}</li>`).join("")}</ul><div class="ingredients"><h2><span aria-hidden="true">❧</span> Ingredients</h2><p>${product.ingredients}</p></div><p class="product-care-note">Made fresh, with care and wholesome ingredients.</p><div class="nutrition"><h2>Nutritional Info <span>(Approx.)</span></h2><div class="nutrition-values"><div><strong>Calories</strong><b>${product.calories}</b></div><div><strong>Protein</strong><b>${product.protein}</b></div><div><strong>Fibre</strong><b>${product.fibre}</b></div></div></div><div class="detail-order-row"><span>Quantity:</span><div class="quantity-control"><button class="quantity-down" aria-label="Decrease quantity">−</button><output class="quantity-value" aria-live="polite">1</output><button class="quantity-up" aria-label="Increase quantity">+</button></div></div><a class="button button-whatsapp" href="${orderUrl}" data-order-link target="_blank" rel="noreferrer"><span class="whatsapp-mark" aria-hidden="true">◉</span> Order on WhatsApp <span aria-hidden="true">→</span></a></div></section><section class="product-perks"><article class="product-perk-card"><span class="product-perk-icon" aria-hidden="true">✧</span><h2>Why you’ll enjoy it</h2><ul>${benefits.map((text) => `<li>${text}</li>`).join("")}</ul></article><article class="product-perk-card product-perk-card-care"><span class="product-perk-icon" aria-hidden="true">♡</span><h2>Made with care</h2><ul>${carePoints.map((text) => `<li>${text}</li>`).join("")}</ul></article></section></main>`;
}

function aboutPage() {
  return `<main><section class="page-banner about-banner"><div><p class="eyebrow">GOOD FOOD. GOOD MOOD.</p><h1>About Nutri Bite</h1><p>Simple, wholesome food for brighter everyday living.</p></div></section><section class="about-story section"><div class="ingredient-art"><img class="about-food-photo" src="/assets/about-food-photo.jpg" alt="A bowl of nuts and dried fruit"/><span class="art-caption">Simple ingredients.<br/>Thoughtfully put together.</span></div><div class="story-copy"><p class="eyebrow">A LITTLE ABOUT US</p><h2>Good Food.<br/><em>Good Mood.</em></h2><p>Nutri Bite is more than just food — it’s a commitment to healthy living. We create delicious, nutritious meals using natural ingredients, so you can enjoy good food and feel great every day.</p><p>From wholesome oats to satisfying sandwiches, every bite is made to bring a little more goodness into your daily routine.</p><div class="mission-vision"><div><span class="round-check">${icon("check")}</span><h3>Our Mission</h3><p>To make healthy food accessible, delicious and enjoyable for everyone.</p></div><div><span class="round-check">${icon("heart")}</span><h3>Our Vision</h3><p>A healthier, happier and stronger community, one bite at a time.</p></div></div></div></section><section class="about-promise" id="why-us"><div class="about-promise-inner"><div class="about-promise-copy"><p class="eyebrow eyebrow-light">OUR FOOD PROMISE</p><h2>Feel good about every bite.</h2><p>Fresh flavours, familiar ingredients and balanced options—made for real everyday life.</p><div class="value-pills"><span>Quality ingredients</span><span>Thoughtful portions</span><span>Everyday nourishment</span></div></div><div class="about-promise-cta"><p class="eyebrow eyebrow-light">YOUR NEXT GOOD BITE IS WAITING</p><h2>Eat Healthy. Stay Happy.</h2><a class="button button-green button-small" href="/menu">Explore the Menu <span aria-hidden="true">→</span></a></div></div></section></main>`;
}

function contactPage() {
  return `<main>
    <section class="page-banner contact-banner"><div><p class="eyebrow">WE’RE HERE TO HELP</p><h1>Contact Us</h1><p>We’d love to hear from you!</p></div></section>
    <section class="contact-section section">
      <div class="contact-method-grid">
        <a class="contact-method-card" href="tel:+919704225107"><span class="contact-method-icon">${icon("phone")}</span><span class="contact-method-copy"><strong>Call now</strong><span>+91 97042 25107</span></span></a>
        <a class="contact-method-card" href="${waLink("Hi Nutri Bite! I'd like to place an order.")}" target="_blank" rel="noreferrer"><span class="contact-method-icon">◉</span><span class="contact-method-copy"><strong>WhatsApp</strong><span>Chat with our team</span></span></a>
        <a class="contact-method-card" href="mailto:nutribite121@gmail.com"><span class="contact-method-icon">${icon("mail")}</span><span class="contact-method-copy"><strong>Email</strong><span>nutribite121@gmail.com</span></span></a>
        <a class="contact-method-card" href="${mapsSearchUrl}" target="_blank" rel="noreferrer"><span class="contact-method-icon">${icon("pin")}</span><span class="contact-method-copy"><strong>Location</strong><span>Huzurabad, Karimnagar</span></span></a>
        <div class="contact-method-card contact-method-social"><span class="contact-method-icon">◎</span><span class="contact-method-copy"><strong><a href="https://www.instagram.com/_nutri_bite_121/" target="_blank" rel="noreferrer">Instagram</a></strong><span>Follow @_nutri_bite_121</span></span><span class="contact-social-links"><a href="${youtubeSearchUrl}" aria-label="Search YouTube for Nutri Bite Huzurabad Karimnagar" target="_blank" rel="noreferrer">▶</a><a href="${linkedinSearchUrl}" aria-label="Search LinkedIn for Nutri Bite" target="_blank" rel="noreferrer">in</a></span></div>
      </div>
      <aside class="review-card" aria-labelledby="review-card-title">
        <p class="review-stars" aria-hidden="true">★★★★★</p>
        <h2 id="review-card-title">Share Your Nutri Bite Experience</h2>
        <p class="review-card-copy">Your feedback matters to us! Tell us about your Nutri Bite experience and help us make every bite better.</p>
        <p class="review-form-copy">Click the button below to complete our short customer feedback form.</p>
        <a class="review-feedback-button" href="https://forms.gle/eTnQpf4n4gK3HgWMA" target="_blank" rel="noreferrer">Submit Your Feedback</a>
        <p class="review-thanks">Thank you for helping Nutri Bite grow and improve!</p>
      </aside>
    </section>
  </main>`;
}

function cartPage() {
  return `<main class="cart-page"><section class="cart-section"><h1>Your Cart</h1><div class="cart-content" data-cart-content aria-live="polite"></div></section>
    <dialog class="checkout-dialog" data-checkout-dialog aria-labelledby="checkout-title">
      <div class="checkout-dialog-header"><div><h2 id="checkout-title">Delivery details</h2><p>No online payment now. Our team will confirm your order personally.</p></div><button class="checkout-close" type="button" data-close-checkout aria-label="Close delivery details">×</button></div>
      <form class="checkout-form" data-checkout-form>
        <div class="checkout-form-grid">
          <label class="checkout-field">Full name<input name="fullName" autocomplete="name" required/></label>
          <label class="checkout-field">Phone<input name="phone" type="tel" autocomplete="tel" required/></label>
          <label class="checkout-field checkout-field-wide">Email<input name="email" type="email" autocomplete="email"/></label>
          <label class="checkout-field checkout-field-wide">Address<input name="address" autocomplete="street-address" required/></label>
          <label class="checkout-field">City<input name="city" autocomplete="address-level2" required/></label>
          <label class="checkout-field">State<input name="state" autocomplete="address-level1" value="Telangana" required/></label>
          <label class="checkout-field">PIN code<input name="pin" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{6}" maxlength="6" title="Enter a 6-digit PIN code" required/></label>
          <label class="checkout-field">Order note<input name="note"/></label>
        </div>
        <p class="checkout-error" data-checkout-error role="alert" hidden></p>
        <button class="button button-green checkout-submit" type="submit">Save order <span aria-hidden="true">•</span> <span data-checkout-total>₹0</span></button>
      </form>
    </dialog>
  </main>`;
}

const pathname = window.location.pathname.replace(/\/$/, "") || "/";
let page = "home";
let content = homePage();
let active = "home";
if (pathname === "/menu") { page = "menu"; active = "menu"; content = menuPage(); }
else if (pathname === "/about") { page = "about"; active = "about"; content = aboutPage(); }
else if (pathname === "/contact") { page = "contact"; active = "contact"; content = contactPage(); }
else if (pathname === "/cart") { page = "cart"; active = "cart"; content = cartPage(); }
else if (pathname.startsWith("/product/")) {
  const product = products.find((item) => item.slug === pathname.split("/").pop());
  if (product) { page = "product"; content = productPage(product); }
  else { page = "not-found"; content = `<main class="not-found"><p class="eyebrow">OOPS, A LITTLE DETOUR</p><h1>That bite isn’t on our menu.</h1><a class="button button-green" href="/menu">Back to Menu <span aria-hidden="true">→</span></a></main>`; }
}

document.getElementById("app").innerHTML = `${header(active)}${content}${footer()}`;
document.body.dataset.page = page;

const cartStorageKey = "nutribite-cart";
function readSavedCart() {
  let savedCart;
  try {
    savedCart = localStorage.getItem(cartStorageKey);
  } catch (error) {
    if (error instanceof DOMException && error.name === "SecurityError") {
      return { cart: null, error: "Your browser is blocking saved cart access. Enable site storage and try again." };
    }
    throw error;
  }
  if (!savedCart) return { cart: [], error: "" };

  let cart;
  try {
    cart = JSON.parse(savedCart);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { cart: null, error: "Your saved cart could not be read. Clear your browser's saved cart data and try again." };
    }
    throw error;
  }

  const isValidCart = Array.isArray(cart) && cart.every((item) =>
    item &&
    typeof item.slug === "string" &&
    products.some((product) => product.slug === item.slug) &&
    Number.isSafeInteger(item.quantity) &&
    item.quantity > 0
  );
  if (!isValidCart) return { cart: null, error: "Your saved cart is unavailable because its contents are invalid." };
  return { cart, error: "" };
}

function saveCart(cart) {
  localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  window.dispatchEvent(new Event("nutribite-cart-updated"));
}

function updateCartBadge() {
  const count = document.querySelector("[data-cart-count]");
  const link = document.querySelector(".header-cart");
  if (!count || !link) return;
  const result = readSavedCart();
  if (result.error) {
    count.textContent = "!";
    count.hidden = false;
    link.setAttribute("aria-label", "My Cart. Saved cart unavailable.");
    return;
  }
  const quantity = result.cart.reduce((total, item) => total + item.quantity, 0);
  count.textContent = String(quantity);
  count.hidden = quantity === 0;
  link.setAttribute("aria-label", `My Cart, ${quantity} ${quantity === 1 ? "item" : "items"}`);
}

function renderCartContents() {
  const container = document.querySelector("[data-cart-content]");
  if (!container) return;
  const result = readSavedCart();
  if (result.error) {
    container.innerHTML = `<p class="cart-error" role="alert">${result.error}</p>`;
    return;
  }
  if (result.cart.length === 0) {
    container.innerHTML = `<div class="cart-empty"><p>Your cart is empty.</p><a class="button button-green" href="/menu">Explore the menu <span aria-hidden="true">→</span></a></div>`;
    return;
  }

  const lineItems = result.cart.map((item) => {
    const product = products.find((entry) => entry.slug === item.slug);
    return { ...product, quantity: item.quantity };
  });
  const subtotal = lineItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const orderLines = lineItems.map((item) => `${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`);
  const orderUrl = waLink(`Hi Nutri Bite! I'd like to place this order:\n${orderLines.join("\n")}\nSubtotal: ${money(subtotal)}`);
  const checkoutTotal = document.querySelector("[data-checkout-total]");
  if (checkoutTotal) checkoutTotal.textContent = money(subtotal);

  container.innerHTML = `<div class="cart-layout">
    <div class="cart-items-panel" aria-label="Items in your cart">
      ${lineItems.map((item) => `<article class="cart-item">
        <img class="cart-item-image" src="${item.image}" alt="${item.name}"/>
        <div class="cart-item-details"><h2>${item.name}</h2><p>${item.category}</p></div>
        <div class="quantity-control cart-quantity"><button type="button" data-cart-action="decrease" data-cart-slug="${item.slug}" aria-label="Decrease ${item.name} quantity">−</button><output aria-live="polite">${item.quantity}</output><button type="button" data-cart-action="increase" data-cart-slug="${item.slug}" aria-label="Increase ${item.name} quantity">+</button></div>
        <strong class="cart-item-total">${money(item.price * item.quantity)}</strong>
        <button class="cart-remove" type="button" data-cart-action="remove" data-cart-slug="${item.slug}" aria-label="Remove ${item.name} from cart">×</button>
      </article>`).join("")}
    </div>
    <aside class="cart-summary" aria-label="Order summary">
      <div class="cart-subtotal"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
      <p class="cart-summary-note">Shipping and taxes are confirmed when we take your order.</p>
      <button class="button button-green cart-checkout" type="button" data-cart-action="checkout">Save order &amp; continue</button>
      <a class="cart-whatsapp-link" href="${orderUrl}" target="_blank" rel="noreferrer">Or send cart directly on WhatsApp</a>
      <a class="cart-call" href="tel:+${WHATSAPP_NUMBER}">Call +91 97042 25107</a>
      <button class="cart-clear" type="button" data-cart-action="clear">Clear cart</button>
    </aside>
  </div>`;
}

updateCartBadge();
renderCartContents();
window.addEventListener("nutribite-cart-updated", () => {
  updateCartBadge();
  renderCartContents();
});
window.addEventListener("storage", (event) => {
  if (event.key === cartStorageKey) {
    updateCartBadge();
    renderCartContents();
  }
});

const subscribeForm = document.querySelector("[data-subscribe-form]");
subscribeForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = subscribeForm.querySelector('[name="email"]').value.trim();
  const subject = encodeURIComponent("Nutri Bite email updates");
  const body = encodeURIComponent(`Please add ${email} to the Nutri Bite email updates list.`);
  window.location.href = `mailto:nutribite121@gmail.com?subject=${subject}&body=${body}`;
});

const homeCarousel = document.querySelector("[data-home-carousel]");
if (homeCarousel) {
  const slides = [...homeCarousel.querySelectorAll(".hero-carousel-slide")];
  const dots = [...homeCarousel.querySelectorAll(".hero-carousel-dot")];
  const title = homeCarousel.querySelector("[data-hero-title]");
  const description = homeCarousel.querySelector("[data-hero-description]");
  const toggle = homeCarousel.querySelector("[data-carousel-toggle]");
  let activeIndex = 0;
  let isPlaying = true;
  let timer;

  const updateToggle = () => {
    toggle.textContent = isPlaying ? "Ⅱ" : "▶";
    toggle.setAttribute("aria-label", isPlaying ? "Pause slideshow" : "Play slideshow");
    toggle.setAttribute("aria-pressed", String(!isPlaying));
  };
  const start = () => {
    window.clearInterval(timer);
    if (isPlaying && !document.hidden) {
      timer = window.setInterval(() => selectSlide(activeIndex + 1, false), 8000);
    }
  };
  const selectSlide = (index, restartTimer = true) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === activeIndex));
    homeCarousel.classList.toggle("is-brand-slide", carouselSlides[activeIndex].kind === "brand");
    homeCarousel.classList.toggle("is-contained-slide", carouselSlides[activeIndex].fit === "contain");
    dots.forEach((dot, dotIndex) => {
      const selected = dotIndex === activeIndex;
      dot.classList.toggle("is-active", selected);
      dot.setAttribute("aria-current", String(selected));
    });
    title.textContent = carouselSlides[activeIndex].name;
    description.textContent = carouselSlides[activeIndex].description;
    if (restartTimer) start();
  };

  homeCarousel.querySelector("[data-carousel-prev]").addEventListener("click", () => selectSlide(activeIndex - 1));
  homeCarousel.querySelector("[data-carousel-next]").addEventListener("click", () => selectSlide(activeIndex + 1));
  dots.forEach((dot, index) => dot.addEventListener("click", () => selectSlide(index)));
  toggle.addEventListener("click", () => {
    isPlaying = !isPlaying;
    updateToggle();
    start();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.clearInterval(timer);
    else start();
  });
  updateToggle();
  start();
}

document.querySelector(".menu-toggle")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  document.querySelector(".main-nav")?.classList.toggle("is-open", !expanded);
});

document.querySelectorAll(".category-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.category;
    document.querySelectorAll(".category-tab").forEach((other) => {
      const selected = other === tab;
      other.classList.toggle("selected", selected);
      other.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".menu-product").forEach((card) => {
      card.hidden = key !== "all" && card.dataset.category !== key;
    });
  });
});

const quantityOutput = document.querySelector(".quantity-value");
if (quantityOutput) {
  let quantity = 1;
  const updateQuantity = () => {
    quantityOutput.textContent = String(quantity);
    const product = products.find((item) => pathname.endsWith(item.slug));
    if (product) {
      document.querySelectorAll("[data-order-link]").forEach((link) => {
        link.href = waLink(`Hi Nutri Bite! I'd like to order ${quantity} x ${product.name} (${money(product.price)} each).`);
      });
    }
  };
  document.querySelector(".quantity-down")?.addEventListener("click", () => { quantity = Math.max(1, quantity - 1); updateQuantity(); });
  document.querySelector(".quantity-up")?.addEventListener("click", () => { quantity = Math.min(99, quantity + 1); updateQuantity(); });
  document.querySelector("[data-add-to-cart]")?.addEventListener("click", () => {
    const product = products.find((item) => pathname.endsWith(item.slug));
    const status = document.querySelector("[data-cart-status]");
    if (!product || !status) return;

    const savedCart = readSavedCart();
    if (savedCart.error) {
      status.textContent = savedCart.error;
      return;
    }

    const cart = savedCart.cart;
    const item = cart.find((entry) => entry.slug === product.slug);
    if (item) item.quantity = Math.min(99, (Number(item.quantity) || 0) + quantity);
    else cart.push({ slug: product.slug, name: product.name, price: product.price, quantity });
    saveCart(cart);
    status.textContent = `${quantity} × ${product.name} added to your cart.`;
  });
}

const checkoutDialog = document.querySelector("[data-checkout-dialog]");
const checkoutForm = document.querySelector("[data-checkout-form]");
const checkoutError = document.querySelector("[data-checkout-error]");

document.querySelector("[data-close-checkout]")?.addEventListener("click", () => checkoutDialog.close());
checkoutDialog?.addEventListener("click", (event) => {
  if (event.target === checkoutDialog) checkoutDialog.close();
});

checkoutForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  checkoutError.hidden = true;

  const savedCart = readSavedCart();
  if (savedCart.error || savedCart.cart.length === 0) {
    checkoutError.textContent = savedCart.error || "Your cart is empty. Add an item before continuing.";
    checkoutError.hidden = false;
    return;
  }

  const formData = new FormData(checkoutForm);
  const delivery = {
    fullName: String(formData.get("fullName")).trim(),
    phone: String(formData.get("phone")).trim(),
    email: String(formData.get("email")).trim(),
    address: String(formData.get("address")).trim(),
    city: String(formData.get("city")).trim(),
    state: String(formData.get("state")).trim(),
    pin: String(formData.get("pin")).trim(),
    note: String(formData.get("note")).trim()
  };
  const orderLines = savedCart.cart.map((item) => {
    const product = products.find((entry) => entry.slug === item.slug);
    return `${product.name} × ${item.quantity} — ${money(product.price * item.quantity)}`;
  });
  const subtotal = savedCart.cart.reduce((total, item) => {
    const product = products.find((entry) => entry.slug === item.slug);
    return total + product.price * item.quantity;
  }, 0);
  const customerDetails = [
    `Name: ${delivery.fullName}`,
    `Phone: ${delivery.phone}`,
    delivery.email ? `Email: ${delivery.email}` : "",
    `Address: ${delivery.address}`,
    `City: ${delivery.city}`,
    `State: ${delivery.state}`,
    `PIN code: ${delivery.pin}`,
    delivery.note ? `Order note: ${delivery.note}` : ""
  ].filter(Boolean);
  const message = `Hi Nutri Bite! I'd like to place this order.\n\nDelivery details:\n${customerDetails.join("\n")}\n\nOrder:\n${orderLines.join("\n")}\nSubtotal: ${money(subtotal)}`;
  const whatsappWindow = window.open(waLink(message), "_blank");
  if (!whatsappWindow) {
    checkoutError.textContent = "Your browser blocked the WhatsApp window. Allow pop-ups and try again, or use the WhatsApp link on the cart.";
    checkoutError.hidden = false;
    return;
  }
  whatsappWindow.opener = null;
  checkoutDialog.close();
  checkoutForm.reset();
});

document.querySelector("[data-cart-content]")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;
  const action = button.dataset.cartAction;
  if (action === "checkout") {
    checkoutDialog.showModal();
    return;
  }
  const savedCart = readSavedCart();
  if (savedCart.error) {
    renderCartContents();
    return;
  }

  if (action === "clear") {
    saveCart([]);
    return;
  }

  const itemIndex = savedCart.cart.findIndex((item) => item.slug === button.dataset.cartSlug);
  if (itemIndex < 0) return;
  if (action === "remove") savedCart.cart.splice(itemIndex, 1);
  else if (action === "increase") savedCart.cart[itemIndex].quantity = Math.min(99, savedCart.cart[itemIndex].quantity + 1);
  else if (action === "decrease") savedCart.cart[itemIndex].quantity = Math.max(1, savedCart.cart[itemIndex].quantity - 1);
  else return;
  saveCart(savedCart.cart);
});
