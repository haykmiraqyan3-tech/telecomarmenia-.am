import React, { useState } from 'react';
import './shop.css';

function Eshop() {
  const [cartCount, setCartCount] = useState(0);
  const [compareList, setCompareList] = useState([]);
  const [activeHeroSlide, setActiveHeroSlide] = useState(5);
  const [activeProductDot, setActiveProductDot] = useState(9);

  const heroSlides = [
    {
      title: 'AirPods 5',
      subtitle: 'Բացահայտեք Active Noise Cancellation ռեժիմի ողջ հմայքը։',
      priceLabel: 'Ընդամենը',
      price: '69 900',
      badge: 'Արդեն վաճառքում',
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-4-anc-select-202409?wid=500&hei=500&fmt=png-alpha'
    },
    {
      title: 'iPhone 16 Pro',
      subtitle: 'Տիտանի նոր դարաշրջան և անհավանական հզորություն։',
      priceLabel: 'Սկսած',
      price: '549 900',
      badge: 'Ապառիկ 0% կանխավճարով',
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-3inch-deserttitanium?wid=500&hei=500&fmt=png-alpha'
    }
  ];

  const categories = [
    {
      id: 1,
      name: 'Սմարթֆոններ',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#183b56" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2"></rect>
          <line x1="12" y1="18" x2="12.01" y2="18"></line>
        </svg>
      )
    },
    {
      id: 2,
      name: 'Համարներ',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#183b56" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
          <path d="M9 7h6v5H9z"></path>
          <line x1="9" y1="16" x2="15" y2="16"></line>
        </svg>
      )
    },
    {
      id: 3,
      name: 'Սարքավորումներ',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#183b56" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="15" height="11" rx="2"></rect>
          <line x1="6" y1="18" x2="13" y2="18"></line>
          <line x1="9.5" y1="14" x2="9.5" y2="18"></line>
          <rect x="17" y="8" width="5" height="12" rx="1"></rect>
        </svg>
      )
    },
    {
      id: 4,
      name: 'Աքսեսուարներ',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#183b56" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
        </svg>
      )
    }
  ];

  const products = [
    {
      id: 1,
      title: 'Օդը մաքրող և խոնավացնող սարք Boneco W210',
      price: '116,900',
      creditPrice: '116,900',
      color: '#ffffff',
      image: 'https://www.boneco.com/media/catalog/product/w/2/w210_front_1.png'
    },
    {
      id: 2,
      title: 'Նոթբուք Lenovo IdeaPad Slim 3 15IRH10 i5-13420H/16GB/SSD512GB',
      price: '318,900',
      creditPrice: '318,900',
      color: '#8e9299',
      image: 'https://p3-ofp.static.pub/fes/cms/2023/02/22/55786910-6323-4782-9870-898037994823.png'
    },
    {
      id: 3,
      title: 'Օդը մաքրող սարք Dyson Humidify+Cool PH2 De-NOx PH05 White/Gold /545007-01/',
      price: '486,000',
      creditPrice: '486,000',
      color: '#d4af37',
      image: 'https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/images/products/primary/369802-01.png?$responsive$&cropPathE=desktop&fit=stretch,1&wid=600'
    },
    {
      id: 4,
      title: 'Օդը մաքրող սարք IQAir HealthPro 250 XE 123 A11 12 05',
      price: '708,000',
      creditPrice: '708,000',
      color: '#f5f5f5',
      image: 'https://www.iqair.com/assets/products/healthpro-plus-xe/healthpro-plus-xe-front.png'
    }
  ];

  const topNumbers = [
    { id: 101, number: '033 13 00 90', price: '50,000' },
    { id: 102, number: '033 45 07 00', price: '50,000' }
  ];

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  const toggleCompare = (id) => {
    setCompareList((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentHero = heroSlides[activeHeroSlide % heroSlides.length];

  return (
    <div className="eshop-wrapper">
      {/* 1. TOP UTILITY BAR */}
      <div className="eshop-topbar">
        <div className="eshop-container topbar-inner">
          <div className="topbar-left">
            <a href="#individuals" className="topbar-link">Անհատներին</a>
            <a href="#business" className="topbar-link">Բիզնես</a>
            <a href="#eshop" className="topbar-link active-eshop">
              <span className="eshop-badge-icon">E</span> E-shop
            </a>
          </div>
          <div className="topbar-right">
            <button className="topbar-icon-btn" aria-label="Search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            <div className="lang-switcher">
              <span className="lang active">Հայ</span>
              <span className="lang-divider">|</span>
              <span className="lang">Рус</span>
              <span className="lang-divider">|</span>
              <span className="lang">Eng</span>
            </div>
            <span className="lang-divider">|</span>
            <a href="#account" className="personal-account-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              Անձնական գրասենյակ
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION HEADER */}
      <header className="eshop-header">
        <div className="eshop-container header-inner">
          <div className="header-left">
            <a href="/" className="team-logo">
              <span className="team-word">team<span className="team-dot"></span></span>
              <span className="team-sub">TELECOM ARMENIA</span>
            </a>

            <nav className="main-nav">
              <a href="#smartphones" className="nav-item">Սմարթֆոններ</a>
              <a href="#numbers" className="nav-item">Համարներ</a>
              <a href="#devices" className="nav-item">Սարքավորումներ</a>
              <a href="#accessories" className="nav-item">Աքսեսուարներ</a>
              <a href="#offers" className="nav-item">Թոփ համարներ</a>
              <a href="#actions" className="nav-item">Ակցիաներ</a>
            </nav>
          </div>

          <div className="header-right">
            <div className="header-compare">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.7">
                <path d="M12 3v18M3 7l9-4 9 4M3 7l3 7h-6l3-7zm18 0l3 7h-6l3-7z"></path>
              </svg>
              <span className="compare-count">{compareList.length}</span>
              <span className="chevron-down">⌄</span>
            </div>

            <div className="header-cart-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#183b56" strokeWidth="1.8">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="cart-count">{cartCount}</span>
            </div>
          </div>
        </div>
      </header>

      {/* 3. HERO BANNER SLIDER */}
      <section className="hero-section">
        <div className="eshop-container">
          <div className="hero-banner-card">
            <div className="hero-top-logos">
              <div className="hero-team-mini">
                <span className="team-word-sm">team<span className="team-dot-sm"></span></span>
                <span className="team-sub-sm">TELECOM ARMENIA</span>
              </div>
              <div className="hero-apple-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#1d1d1f">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z"/>
                </svg>
                <span>Լիազորված<br/>վաճառող</span>
              </div>
            </div>

            <div className="hero-content-center">
              <h1 className="hero-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#1d1d1f" style={{ marginRight: '4px', verticalAlign: 'baseline' }}>
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z"/>
                </svg>
                {currentHero.title}
              </h1>
              <p className="hero-subtitle">{currentHero.subtitle}</p>
              <div className="hero-price-row">
                <span className="hero-price-label">{currentHero.priceLabel}</span>
                <span className="hero-price-value">֏{currentHero.price}</span>
              </div>
              <p className="hero-badge-text">{currentHero.badge}</p>
              <div className="hero-image-box">
                <img src={currentHero.image} alt={currentHero.title} />
              </div>
            </div>
          </div>

          {/* Hero Pagination Dots */}
          <div className="pagination-dots">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((dot) => (
              <button
                key={dot}
                className={`dot ${activeHeroSlide === dot ? 'active' : ''}`}
                onClick={() => setActiveHeroSlide(dot)}
                aria-label={`Slide ${dot + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CATEGORY TABS */}
      <section className="categories-section">
        <div className="eshop-container">
          <div className="categories-grid">
            {categories.map((cat) => (
              <div key={cat.id} className="category-card">
                <div className="category-icon">{cat.icon}</div>
                <span className="category-name">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCTS CAROUSEL SECTION */}
      <section className="products-section">
        <div className="eshop-container">
          <div className="products-grid">
            {products.map((product) => {
              const isCompared = compareList.includes(product.id);
              return (
                <div key={product.id} className="product-card">
                  <div className="product-card-top">
                    <h3 className="product-title">{product.title}</h3>
                    <label className="compare-checkbox-label">
                      <input
                        type="checkbox"
                        checked={isCompared}
                        onChange={() => toggleCompare(product.id)}
                      />
                      <span>Համեմատել</span>
                    </label>
                  </div>

                  <div className="product-middle">
                    <div className="product-color-swatches">
                      <span
                        className="color-circle active"
                        style={{ backgroundColor: product.color }}
                      ></span>
                    </div>
                    <div className="product-image-container">
                      <img src={product.image} alt={product.title} />
                    </div>
                  </div>

                  <div className="product-bottom">
                    <div className="product-price">{product.price} ֏</div>
                    <div className="product-credit">
                      Ապառիկի դեպքում՝ <strong>{product.creditPrice} ֏</strong>
                    </div>
                    <button className="add-to-cart-btn" onClick={handleAddToCart}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                      </svg>
                      Ավելացնել զամբյուղ
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Product Carousel Dots */}
          <div className="pagination-dots">
            {Array.from({ length: 14 }).map((_, idx) => (
              <button
                key={idx}
                className={`dot ${activeProductDot === idx ? 'active' : ''}`}
                onClick={() => setActiveProductDot(idx)}
                aria-label={`Product page ${idx + 1}`}
              />
            ))}
          </div>

          <div className="section-divider-row">
            <div className="divider-line"></div>
            <a href="#all-products" className="see-more-link">Տեսնել ավելին</a>
          </div>
        </div>
      </section>

      {/* 6. TOP NUMBERS SECTION */}
      <section className="top-numbers-section">
        <div className="eshop-container">
          <div className="numbers-grid">
            {topNumbers.map((item) => (
              <div key={item.id} className="number-card">
                <div className="number-card-header">
                  <span>ԹՈՓ</span>
                </div>
                <div className="number-card-body">
                  <div className="phone-number-display">{item.number}</div>
                  <div className="number-divider"></div>
                  <div className="number-price">{item.price} ֏</div>
                  <button className="add-to-cart-btn" onClick={handleAddToCart}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="9" cy="21" r="1"></circle>
                      <circle cx="20" cy="21" r="1"></circle>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Ավելացնել զամբյուղ
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="section-divider-row">
            <div className="divider-line"></div>
            <a href="#all-numbers" className="see-more-link">Տեսնել ավելին</a>
          </div>
        </div>
      </section>

      {/* 7. FOUR PROMO BANNERS GRID */}
      <section className="promo-banners-section">
        <div className="eshop-container">
          <div className="promo-grid">
            {/* Card 1 */}
            <div className="promo-card promo-light-blue">
              <div className="promo-text">
                <h3>Պարզ և Հարմար</h3>
                <p>Գնիր ոնց հարմար է քեզ համար</p>
                <a href="#buy" className="promo-link">Գնել <span>›</span></a>
              </div>
              <div className="promo-graphic graphic-1">
                <div className="red-circle-bg"></div>
                <div className="phone-mockup-1"></div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="promo-card promo-dark-teal">
              <div className="promo-text">
                <h3>Առաքման Պայմաններ</h3>
                <p>Առաքում Հայաստանի ողջ տարածքում</p>
                <a href="#delivery" className="promo-link">Մանրամասն <span>›</span></a>
              </div>
              <div className="promo-graphic graphic-2">
                <div className="scooter-illustration">🛵</div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="promo-card promo-warm-beige">
              <div className="promo-text">
                <h3>Առցանց Ապառիկ</h3>
                <p>Ի՞նչ է այն և ո՞նց է աշխատում</p>
                <a href="#online-credit" className="promo-link">Մանրամասն <span>›</span></a>
              </div>
              <div className="promo-graphic graphic-3">
                <div className="phone-mockup-2"></div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="promo-card promo-soft-cyan">
              <div className="promo-text">
                <h3>Ապառիկի Պայմաններ</h3>
                <p>Լավագույն պայմանները Team-ից</p>
                <a href="#credit-terms" className="promo-link">Մանրամասն <span>›</span></a>
              </div>
              <div className="promo-graphic graphic-4">
                <span className="big-percent-sign">%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="eshop-footer">
        <div className="eshop-container footer-grid">
          {/* Column 1: Logo, Socials, Contacts, Apps, ISO */}
          <div className="footer-col-brand">
            <div className="footer-logo">
              <span className="team-word-white">team<span className="team-dot"></span></span>
              <span className="team-sub-white">TELECOM ARMENIA</span>
            </div>

            <div className="footer-socials">
              <a href="#fb" aria-label="Facebook" className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#ig" aria-label="Instagram" className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#yt" aria-label="YouTube" className="social-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02l5.75-3.27-5.75-3.27v6.54z"></path>
                </svg>
              </a>
            </div>

            <div className="footer-contacts">
              <div className="contact-row">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>100</span>
              </div>
              <div className="contact-row">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>info@telecomarmenia.am</span>
              </div>
            </div>

            <div className="footer-apps-row">
              <div className="qr-box">
                <svg width="58" height="58" viewBox="0 0 24 24" fill="#111">
                  <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-5 0h2v3h-2v-3zm2 3h3v2h-3v-2zm3 2h3v3h-3v-3zm-5 1h2v2h-2v-2z"/>
                </svg>
              </div>
              <div className="store-buttons">
                <a href="#appstore" className="store-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z"/>
                  </svg>
                  <div>
                    <small>Download on the</small>
                    <strong>App Store</strong>
                  </div>
                </a>
                <a href="#googleplay" className="store-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#4caf50">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                  <div>
                    <small>GET IT ON</small>
                    <strong>Google Play</strong>
                  </div>
                </a>
              </div>
            </div>

            <div className="footer-iso-badges">
              <div className="iso-circle">ISO<br/>9001</div>
              <div className="iso-circle">ISO<br/>27001</div>
              <div className="iso-circle">ISO<br/>45001</div>
            </div>
          </div>

          {/* Column 2: Ընկերության մասին */}
          <div className="footer-col">
            <div className="footer-col-header">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
                <rect x="4" y="2" width="10" height="20" rx="1"></rect>
                <rect x="14" y="8" width="6" height="14" rx="1"></rect>
                <line x1="7" y1="6" x2="7" y2="6.01"></line>
                <line x1="11" y1="6" x2="11" y2="6.01"></line>
                <line x1="7" y1="10" x2="7" y2="10.01"></line>
                <line x1="11" y1="10" x2="11" y2="10.01"></line>
              </svg>
              <h4>Ընկերության մասին</h4>
            </div>
            <ul className="footer-links">
              <li><a href="#about">Մեր մասին</a></li>
              <li><a href="#museum">Կապի թանգարան</a></li>
              <li><a href="#news">Նորություններ</a></li>
              <li><a href="#careers">Աշխատանք Team-ում</a></li>
              <li><a href="#reports">Արդյունքներ և հաշվետվություններ</a></li>
              <li><a href="#ethics">Գործարար էթիկա և կոմպլայենս</a></li>
              <li><a href="#sustainability">Կայուն զարգացում</a></li>
              <li><a href="#shareholders">Բաժնետերերին</a></li>
            </ul>
          </div>

          {/* Column 3: Տեղեկատվություն */}
          <div className="footer-col">
            <div className="footer-col-header">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              <h4>Տեղեկատվություն</h4>
            </div>
            <ul className="footer-links">
              <li><a href="#terms">Ընդհանուր դրույթներ և պայմաններ</a></li>
              <li><a href="#security">Անվտանգություն</a></li>
              <li><a href="#eshop-terms">E-shop պայմաններ</a></li>
              <li><a href="#credit-sale">Ապառիկ վաճառքի պայմաններ</a></li>
              <li><a href="#delivery-terms">Առաքման պայմաններ</a></li>
              <li><a href="#service-centers">Վաճառքի և սպասարկման կենտրոններ</a></li>
              <li><a href="#coverage">Ծածկույթ</a></li>
              <li><a href="#mobile-coverage">Բջջային ցանցի ծածկույթ</a></li>
              <li><a href="#internet-coverage">Team ինտերնետի հասանելիության ծածկույթ</a></li>
              <li><a href="#docs">Օգտակար փաստաթղթեր</a></li>
              <li><a href="#partners">Գործընկերներին և մատակարարներին</a></li>
              <li><a href="#privacy">Գաղտնիության քաղաքականություն</a></li>
              <li><a href="#regions">ՀՀ մարզերի կոդեր</a></li>
            </ul>
          </div>

          {/* Column 4: Team հավելվածներ */}
          <div className="footer-col">
            <div className="footer-col-header">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
                <rect x="3" y="3" width="7" height="7" rx="1"></rect>
                <rect x="14" y="3" width="7" height="7" rx="1"></rect>
                <rect x="14" y="14" width="7" height="7" rx="1"></rect>
                <rect x="3" y="14" width="7" height="7" rx="1"></rect>
              </svg>
              <h4>Team հավելվածներ</h4>
            </div>
            <ul className="footer-links">
              <li><a href="#teamtv">TeamTV</a></li>
              <li><a href="#myteam">My Team</a></li>
              <li><a href="#teampay">TeamPay</a></li>
              <li><a href="#teamenergy">Team Energy</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Eshop;