import React, { useState } from "react";
import "./sakagner.css";

const TARIFFS_DATA = {
  mobile: {
    postpaid: {
      "Be Free Unlimit": [
        {
          id: 1,
          name: "Be Free Unlimit 3500",
          badge: "",
          internet: "Անսահմանափակ 5G",
          minutes: "500 րոպե",
          sms: "500 SMS",
          apps: ["TeamTV", "Telegram", "WhatsApp", "Viber"],
          price: "3,500",
          period: "դրամ / ամիս",
          description:
            "Անսահմանափակ արագընթաց ինտերնետ, 500 րոպե դեպի ՀՀ բոլոր ցանցեր, ԱՄՆ և Կանադա, ինչպես նաև անվճար TeamTV փաթեթ:",
        },
        {
          id: 2,
          name: "Be Free Unlimit 5000",
          badge: "Ամենապահանջված",
          internet: "Անսահմանափակ 5G",
          minutes: "1,000 րոպե",
          sms: "1,000 SMS",
          apps: ["TeamTV", "YouTube", "Instagram", "Telegram"],
          price: "5,000",
          period: "դրամ / ամիս",
          description:
            "Առավելագույն ազատություն՝ 1,000 րոպե տեղական և միջազգային զանգերի համար, անսահմանափակ 5G ինտերնետ և 40+ հեռուստաալիք:",
        },
        {
          id: 3,
          name: "Be Free Unlimit 6500",
          badge: "Առավելագույն",
          internet: "Անսահմանափակ 5G",
          minutes: "1,500 րոպե",
          sms: "Անսահմանափակ",
          apps: ["TeamTV Full", "YouTube", "Netflix", "Spotify"],
          price: "6,500",
          period: "դրամ / ամիս",
          description:
            "Ամբողջական պրեմիում փաթեթ՝ 1,500 րոպե, անսահմանափակ SMS և TeamTV-ի ամբողջական փաթեթը ներառված:",
        },
      ],
      "Be Free": [
        {
          id: 4,
          name: "Be Free 2500",
          badge: "",
          internet: "15 ԳԲ",
          minutes: "300 րոպե",
          sms: "50 SMS",
          apps: ["TeamTV", "Telegram", "WhatsApp"],
          price: "2,500",
          period: "դրամ / ամիս",
          description:
            "Հարմարավետ ամենօրյա փաթեթ՝ 15 ԳԲ գերարագ ինտերնետով և 300 րոպե խոսելաժամանակով:",
        },
        {
          id: 5,
          name: "Be Free 3000",
          badge: "Շահավետ",
          internet: "25 ԳԲ",
          minutes: "450 րոպե",
          sms: "100 SMS",
          apps: ["TeamTV", "Instagram", "Facebook", "Telegram"],
          price: "3,000",
          period: "դրամ / ամիս",
          description:
            "25 ԳԲ ինտերնետ, անսահմանափակ սոցցանցեր և 450 րոպե դեպի բոլոր ցանցեր:",
        },
      ],
    },
    prepaid: {
      "Be Free Նախավճարային": [
        {
          id: 6,
          name: "Be Free 2000",
          badge: "",
          internet: "10 ԳԲ",
          minutes: "200 րոպե",
          sms: "50 SMS",
          apps: ["TeamTV", "WhatsApp", "Viber"],
          price: "2,000",
          period: "դրամ / ամիս",
          description:
            "Մատչելի նախավճարային փաթեթ՝ առանց պարտավորությունների և ամսական ավտոմատ երկարացման հնարավորությամբ:",
        },
        {
          id: 7,
          name: "Be Free 3500",
          badge: "Հիթ",
          internet: "25 ԳԲ",
          minutes: "500 րոպե",
          sms: "300 SMS",
          apps: ["TeamTV", "Instagram", "Telegram", "YouTube"],
          price: "3,500",
          period: "դրամ / ամիս",
          description:
            "Մեծ ծավալի ինտերնետ և խոսելաժամանակ նախավճարային համակարգի բաժանորդների համար:",
        },
      ],
    },
  },
  roaming: {
    postpaid: {
      "Ռոումինգ փաթեթներ": [
        {
          id: 8,
          name: "Ռոումինգ Ինտերնետ 1 ԳԲ",
          badge: "Ճամփորդական",
          internet: "1 ԳԲ",
          minutes: "Մուտքային՝ 50 դր/ր",
          sms: "50 դրամ",
          apps: ["Google Maps", "WhatsApp", "Telegram"],
          price: "2,900",
          period: "դրամ / 15 օր",
          description:
            "Գործում է ավելի քան 70 երկրում՝ Եվրոպա, ԱՄՆ, ՌԴ, Վրաստան, ԱՄԷ և այլ ուղղություններով:",
        },
        {
          id: 9,
          name: "Ռոումինգ Ինտերնետ 3 ԳԲ",
          badge: "Ամենապահանջված",
          internet: "3 ԳԲ",
          minutes: "Մուտքային՝ 50 դր/ր",
          sms: "50 դրամ",
          apps: ["Google Maps", "WhatsApp", "Instagram"],
          price: "6,900",
          period: "դրամ / 30 օր",
          description:
            "Անխափան ինտերնետ ամբողջ ճամփորդության ընթացքում՝ 30 օր վավերականության ժամկետով:",
        },
      ],
    },
    prepaid: {
      "Ռոումինգ փաթեթներ": [
        {
          id: 10,
          name: "Ռոումինգ Start 500 ՄԲ",
          badge: "",
          internet: "500 ՄԲ",
          minutes: "Մուտքային՝ 50 դր/ր",
          sms: "50 դրամ",
          apps: ["WhatsApp", "Telegram"],
          price: "1,700",
          period: "դրամ / 7 օր",
          description:
            "Կարճաժամկետ ուղևորությունների համար նախատեսված հարմար ինտերնետ փաթեթ:",
        },
      ],
    },
  },
  international: {
    postpaid: {
      "Միջազգային զանգեր": [
        {
          id: 11,
          name: "Միջազգային Ռուսաստան",
          badge: "Հատուկ սակագին",
          internet: "Չի ներառվում",
          minutes: "100 րոպե դեպի ՌԴ",
          sms: "—",
          apps: ["Բոլոր օպերատորներ"],
          price: "1,500",
          period: "դրամ / ամիս",
          description:
            "Զանգահարեք Ռուսաստանի բոլոր բջջային և քաղաքային ցանցեր մատչելի րոպեավճարով:",
        },
      ],
    },
    prepaid: {
      "Միջազգային զանգեր": [
        {
          id: 12,
          name: "Միջազգային ԱՄՆ և Կանադա",
          badge: "",
          internet: "Չի ներառվում",
          minutes: "150 րոպե",
          sms: "—",
          apps: ["Բոլոր ցանցեր"],
          price: "1,900",
          period: "դրամ / ամիս",
          description:
            "Բարձրորակ կապ դեպի ԱՄՆ և Կանադա առանց հավելյալ կոդերի հավաքման:",
        },
      ],
    },
  },
  home: {
    postpaid: {
      "COMBO Փաթեթներ": [
        {
          id: 13,
          name: "COMBO 4 Max",
          badge: "Ամբողջ ընտանիքի համար",
          internet: "Մինչև 300 Մբ/վ",
          minutes: "Անսահմանափակ ցանցում",
          sms: "120+ ալիք TeamTV",
          apps: ["Wi-Fi 6 ռոութեր", "TeamTV", "Բջջային կապ"],
          price: "9,900",
          period: "դրամ / ամիս",
          description:
            "Գերարագ տան օպտիկամանրաթելային ինտերնետ, ժամանակակից հեռուստատեսություն և բջջային կապ մեկ փաթեթում:",
        },
        {
          id: 14,
          name: "COMBO 3 Light",
          badge: "",
          internet: "Մինչև 150 Մբ/վ",
          minutes: "300 րոպե",
          sms: "85+ ալիք TeamTV",
          apps: ["Wi-Fi ռոութեր", "TeamTV"],
          price: "7,500",
          period: "դրամ / ամիս",
          description:
            "Կայուն ինտերնետ և հեռուստատեսություն ամբողջ տան համար՝ անվճար միացմամբ:",
        },
      ],
    },
    prepaid: {
      "COMBO Փաթեթներ": [
        {
          id: 15,
          name: "Տան Ինտերնետ 100",
          badge: "",
          internet: "Մինչև 100 Մբ/վ",
          minutes: "—",
          sms: "—",
          apps: ["Անսահմանափակ տրաֆիկ"],
          price: "6,000",
          period: "դրամ / ամիս",
          description:
            "Անսահմանափակ տան ինտերնետ առանց արագության սահմանափակման:",
        },
      ],
    },
  },
};

const CATEGORIES = [
  {
    id: "mobile",
    icon: "📱",
    label: "Բջջային կապ",
    sub: "Be Free սակագնային փաթեթներ",
  },
  {
    id: "roaming",
    icon: "✈️",
    label: "Ռոումինգ",
    sub: "Կապ և ինտերնետ արտերկրում",
  },
  {
    id: "international",
    icon: "🌍",
    label: "Միջազգային զանգեր",
    sub: "Շահավետ զանգեր արտասահման",
  },
  {
    id: "home",
    icon: "🏠",
    label: "Տան համար",
    sub: "COMBO ինտերնետ և TV",
  },
];

export default function Sakagner() {
  const [activeLang, setActiveLang] = useState("Հայ");
  const [activeCategory, setActiveCategory] = useState("mobile");
  const [paymentType, setPaymentType] = useState("postpaid");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [phoneInput, setPhoneInput] = useState("");
  const [orderSent, setOrderSent] = useState(false);

  const categoryData = TARIFFS_DATA[activeCategory] || TARIFFS_DATA.mobile;
  const availablePaymentData =
    categoryData[paymentType] || categoryData.postpaid || {};
  const groupNames = Object.keys(availablePaymentData);
  const [selectedGroup, setSelectedGroup] = useState(groupNames[0] || "");

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const nextCat = TARIFFS_DATA[catId] || {};
    const nextPay = nextCat[paymentType] ? paymentType : "postpaid";
    setPaymentType(nextPay);
    const nextGroups = Object.keys(nextCat[nextPay] || {});
    setSelectedGroup(nextGroups[0] || "");
  };

  const handlePaymentSwitch = (type) => {
    setPaymentType(type);
    const nextGroups = Object.keys(categoryData[type] || {});
    setSelectedGroup(nextGroups[0] || "");
  };

  const activeGroupKey = availablePaymentData[selectedGroup]
    ? selectedGroup
    : groupNames[0];
  const currentPlans = availablePaymentData[activeGroupKey] || [];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openModal = (plan) => {
    setSelectedPlan(plan);
    setOrderSent(false);
    setPhoneInput("");
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    setOrderSent(true);
  };

  return (
    <div className="sakagner-page">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <a href="#individuals" className="top-link active">
              Անհատներին
            </a>
            <a href="#business" className="top-link">
              Բիզնես
            </a>
            <a href="#eshop" className="top-link eshop-link">
              <span className="eshop-badge">E</span> E-shop
            </a>
          </div>

          <div className="top-bar-right">
            <button type="button" className="icon-btn" aria-label="Որոնում">
              🔍
            </button>

            <div className="lang-switcher">
              {["Հայ", "Рус", "Eng"].map((lang, idx) => (
                <React.Fragment key={lang}>
                  <button
                    type="button"
                    className={`lang-btn ${activeLang === lang ? "active" : ""}`}
                    onClick={() => setActiveLang(lang)}
                  >
                    {lang}
                  </button>
                  {idx < 2 && <span className="lang-divider">|</span>}
                </React.Fragment>
              ))}
            </div>

            <a href="#account" className="account-link">
              👤 Անձնական գրասենյակ
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="main-header">
        <div className="container main-header-inner">
          <a href="/" className="brand-logo">
            <div className="logo-top">
              <span className="logo-text">team</span>
              <span className="logo-dot"></span>
              <sup className="logo-tm">TM</sup>
            </div>
            <span className="logo-sub">TELECOM ARMENIA</span>
          </a>

          <nav className="main-nav">
            <a href="#tariffs" className="nav-item active">
              Սակագներ
            </a>
            <a href="#internet" className="nav-item">
              Ինտերնետ
            </a>
            <a href="#services" className="nav-item">
              Ծառայություններ
            </a>
            <a href="#roaming" className="nav-item">
              Ռոումինգ
            </a>
            <a href="#online-shop" className="nav-item">
              Առցանց խանութ
            </a>
            <a href="#offers" className="nav-item">
              Առաջարկներ
            </a>
            <a href="#help" className="nav-item">
              Օգնություն
            </a>
          </nav>

          <button
            type="button"
            className="payment-box"
            aria-label="Առցանց վճարում"
            title="Առցանց վճարում"
          >
            <span className="card-icon">💳</span>
          </button>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-pill">5G ԳԵՐԱՐԱԳ ՑԱՆՑ</span>
            <h1 className="hero-title">
              Ընտրիր քո ազատությունը <span>Be Free</span> սակագներով
            </h1>
            <p className="hero-subtitle">
              Անսահմանափակ ինտերնետ, հազարավոր րոպեներ դեպի ՀՀ բոլոր ցանցեր, ԱՄՆ և
              Կանադա, ինչպես նաև TeamTV-ի հարուստ փաթեթներ։
            </p>
            <div className="hero-actions">
              <a href="#tariffs-section" className="hero-primary-btn">
                Դիտել փաթեթները
              </a>
              <a href="#number" className="hero-secondary-btn">
                Միանալ հիմա
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-preview">
              <div className="preview-tag">ԱՆՍԱՀՄԱՆԱՓԱԿ</div>
              <div className="preview-speed">5G</div>
              <div className="preview-name">Be Free Unlimit</div>
              <div className="preview-line"></div>
              <div className="preview-stats">
                <div>
                  <strong>∞ ԳԲ</strong>
                  <span>Ինտերնետ</span>
                </div>
                <div>
                  <strong>1500 ր</strong>
                  <span>Բոլոր ցանցեր</span>
                </div>
                <div>
                  <strong>TeamTV</strong>
                  <span>Ներառված է</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="tariffs-section" className="main-content">
        <div className="container">
          {/* Categories */}
          <section className="categories-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-card ${
                  activeCategory === cat.id ? "active" : ""
                }`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                <div className="category-icon">{cat.icon}</div>
                <div className="category-info">
                  <span className="category-title">{cat.label}</span>
                  <span className="category-sub">{cat.sub}</span>
                </div>
              </button>
            ))}
          </section>

          {/* Filters: Postpaid / Prepaid + Tariff Groups */}
          <section className="tariff-controls">
            <div className="payment-switch">
              <button
                type="button"
                className={`switch-btn ${
                  paymentType === "postpaid" ? "active" : ""
                }`}
                onClick={() => handlePaymentSwitch("postpaid")}
              >
                Հետվճարային
              </button>
              <button
                type="button"
                className={`switch-btn ${
                  paymentType === "prepaid" ? "active" : ""
                }`}
                onClick={() => handlePaymentSwitch("prepaid")}
              >
                Նախավճարային
              </button>
            </div>

            <div className="group-tabs">
              {groupNames.map((group) => (
                <button
                  key={group}
                  type="button"
                  className={`group-tab ${
                    activeGroupKey === group ? "active" : ""
                  }`}
                  onClick={() => setSelectedGroup(group)}
                >
                  {group}
                </button>
              ))}
            </div>
          </section>

          {/* Tariff Cards */}
          <section className="plans-grid">
            {currentPlans.map((plan) => (
              <div
                key={plan.id}
                className={`plan-card ${plan.badge ? "featured" : ""}`}
              >
                {plan.badge && <div className="plan-badge">{plan.badge}</div>}

                <div className="plan-header">
                  <h3 className="plan-title">{plan.name}</h3>
                  <p className="plan-desc">{plan.description}</p>
                </div>

                <ul className="plan-features">
                  <li>
                    <span className="feat-label">🌐 Ինտերնետ</span>
                    <strong>{plan.internet}</strong>
                  </li>
                  <li>
                    <span className="feat-label">📞 Զանգեր</span>
                    <strong>{plan.minutes}</strong>
                  </li>
                  <li>
                    <span className="feat-label">✉️ SMS</span>
                    <strong>{plan.sms}</strong>
                  </li>
                </ul>

                <div className="plan-apps">
                  <span className="apps-label">Անսահմանափակ / Ներառված՝</span>
                  <div className="apps-list">
                    {plan.apps.map((app) => (
                      <span key={app} className="app-chip">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="plan-footer">
                  <div className="price-box">
                    <span className="plan-price">{plan.price}</span>
                    <span className="plan-period">{plan.period}</span>
                  </div>
                  <button
                    type="button"
                    className="plan-btn"
                    onClick={() => openModal(plan)}
                  >
                    Միանալ
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Info Banner */}
          <section className="number-transfer-banner">
            <div className="transfer-text">
              <h3>Անցիր Team քո համարով</h3>
              <p>
                Պահպանիր քո գործող հեռախոսահամարը և օգտվիր Team-ի 5G ցանցի և Be
                Free փաթեթների առավելություններից։
              </p>
            </div>
            <a href="#mnp" className="transfer-btn">
              Տեղափոխել համարը →
            </a>
          </section>

          {/* Archive Note */}
          <div className="archive-bar">
            <p className="archive-text">
              Արխիվային սակագնային և ինտերնետ{" "}
              <a href="#archive-packages" className="archive-link">
                փաթեթներ
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* Modal for Plan Details & Order */}
      {selectedPlan && (
        <div className="modal-backdrop" onClick={() => setSelectedPlan(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedPlan(null)}
              aria-label="Փակել"
            >
              ✕
            </button>
            <span className="modal-tag">Սակագնային փաթեթ</span>
            <h2>{selectedPlan.name}</h2>
            <p className="modal-desc">{selectedPlan.description}</p>

            <div className="modal-summary">
              <div>
                <span>Ինտերնետ</span>
                <strong>{selectedPlan.internet}</strong>
              </div>
              <div>
                <span>Զանգեր</span>
                <strong>{selectedPlan.minutes}</strong>
              </div>
              <div>
                <span>Ամսավճար</span>
                <strong>
                  {selectedPlan.price} {selectedPlan.period}
                </strong>
              </div>
            </div>

            {orderSent ? (
              <div className="order-success">
                ✅ Ձեր հայտը հաջողությամբ ուղարկվեց։ Մեր մասնագետը շուտով կկապվի
                ձեզ հետ։
              </div>
            ) : (
              <form className="order-form" onSubmit={handleOrderSubmit}>
                <label htmlFor="phone">Մուտքագրեք ձեր հեռախոսահամարը</label>
                <div className="order-row">
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+374 (__) __-__-__"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    required
                  />
                  <button type="submit" className="order-submit">
                    Ուղարկել հայտ
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-grid">
          {/* Column 1: Brand & Contacts */}
          <div className="footer-col brand-col">
            <div className="brand-logo footer-logo">
              <div className="logo-top">
                <span className="logo-text white">team</span>
                <span className="logo-dot"></span>
                <sup className="logo-tm white">TM</sup>
              </div>
              <span className="logo-sub white">TELECOM ARMENIA</span>
            </div>

            <div className="social-links">
              <a href="#facebook" aria-label="Facebook">
                f
              </a>
              <a href="#instagram" aria-label="Instagram">
                📷
              </a>
              <a href="#youtube" aria-label="YouTube">
                ▶
              </a>
            </div>

            <div className="contact-info">
              <a href="tel:100" className="contact-row">
                <span>📞</span> 100
              </a>
              <a href="mailto:info@telecomarmenia.am" className="contact-row">
                <span>✉️</span> info@telecomarmenia.am
              </a>
            </div>

            <div className="apps-download">
              <div className="qr-placeholder">
                <span>QR</span>
              </div>
              <div className="store-buttons">
                <a href="#appstore" className="store-btn">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </a>
                <a href="#googleplay" className="store-btn">
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </a>
              </div>
            </div>

            <div className="iso-badges">
              <div className="iso-circle">ISO 27001</div>
              <div className="iso-circle">ISO 9001</div>
              <div className="iso-circle">ISO 27701</div>
            </div>
          </div>

          {/* Column 2: About Company */}
          <div className="footer-col">
            <div className="footer-col-icon">🏢</div>
            <h4>Ընկերության մասին</h4>
            <ul>
              <li>
                <a href="#about">Մեր մասին</a>
              </li>
              <li>
                <a href="#museum">Կապի թանգարան</a>
              </li>
              <li>
                <a href="#news">Նորություններ</a>
              </li>
              <li>
                <a href="#careers">Աշխատանք Տելեկոմ Արմենիայում</a>
              </li>
              <li>
                <a href="#reports">Արդյունքներ և հաշվետվություններ</a>
              </li>
              <li>
                <a href="#ethics">Գործարար էթիկա և Կոմպլայենս</a>
              </li>
              <li>
                <a href="#sustainability">Կայուն զարգացում</a>
              </li>
              <li>
                <a href="#shareholders">Բաժնետերերին</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div className="footer-col">
            <div className="footer-col-icon">ⓘ</div>
            <h4>Տեղեկատվություն</h4>
            <ul>
              <li>
                <a href="#terms">Ընդհանուր դրույթներ և պայմաններ</a>
              </li>
              <li>
                <a href="#security">Անվտանգություն</a>
              </li>
              <li>
                <a href="#eshop-terms">E-shop պայմաններ</a>
              </li>
              <li>
                <a href="#credit-terms">Ապառիկ վաճառքի պայմաններ</a>
              </li>
              <li>
                <a href="#delivery">Առաքման պայմաններ</a>
              </li>
              <li>
                <a href="#centers">Վաճառքի և սպասարկման կենտրոններ</a>
              </li>
              <li>
                <a href="#coverage">Ծածկույթ</a>
              </li>
              <li>
                <a href="#mobile-coverage">Բջջային ցանցի ծածկույթ</a>
              </li>
              <li>
                <a href="#internet-coverage">
                  Team ինտերնետի հասանելիության ծածկույթ
                </a>
              </li>
              <li>
                <a href="#docs">Օգտակար փաստաթղթեր</a>
              </li>
              <li>
                <a href="#partners">Գործընկերներին և մատակարարներին</a>
              </li>
              <li>
                <a href="#privacy">Գաղտնիության քաղաքականություն</a>
              </li>
              <li>
                <a href="#codes">ՀՀ մարզերի կոդեր</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Team Apps */}
          <div className="footer-col">
            <div className="footer-col-icon">⊞</div>
            <h4>Team հավելվածներ</h4>
            <ul>
              <li>
                <a href="#teamtv">TeamTV</a>
              </li>
              <li>
                <a href="#myteam">My Team</a>
              </li>
              <li>
                <a href="#teampay">TeamPay</a>
              </li>
              <li>
                <a href="#teamenergy">Team Energy</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <p>
            © 2026 Տելեկոմ Արմենիա ԲԲԸ: Բոլոր իրավունքները պաշտպանված են: Մշակվել
            է Թիմ Սոլյուշնս ՓԲԸ կողմից:
          </p>
        </div>

        {/* Floating Action Buttons */}
        <div className="floating-widgets">
          <button
            type="button"
            className="scroll-top-btn"
            onClick={scrollToTop}
            aria-label="Վերև"
          >
            ⌃
          </button>
          <button
            type="button"
            className="chat-widget-btn"
            aria-label="Օնլայն չատ"
          >
            💬
          </button>
        </div>
      </footer>
    </div>
  );
}