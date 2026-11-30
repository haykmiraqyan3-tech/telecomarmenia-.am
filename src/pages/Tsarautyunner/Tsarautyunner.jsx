import React, { useState } from "react";
import "./Tsarautyunner.css";

const CORE_FEATURES = [
  {
    id: "catch-up",
    title: "Catch-Up մինչև 7 օր",
    description: "Ընտրեք հաղորդումը և դիտեք այն ձեզ հարմար ժամանակ։",
    badge: "Արխիվ",
  },
  {
    id: "library",
    title: "Հարուստ տեսադարան",
    description: "Ֆիլմերի, մուլտֆիլմերի և հեռուստասերիալների մեծ ընտրություն։",
    badge: "VOD",
  },
  {
    id: "youtube-tv",
    title: "YouTube հեռուստացույցով",
    description: "Դիտեք հոլովակներ ձեր հեռուստաէկրանին։",
    badge: "Smart TV",
  },
];

const GUIDE_HIGHLIGHTS = [
  "Թարմացված դիզայն",
  "Ալիքների ցանկ ըստ ժանրերի և միաժամանակ 2 ալիք դիտելու հնարավորություն",
  "Նախընտրած ֆիլմերի ցանկ ստեղծելու հնարավորություն",
  "Ծրագրեր փնտրելու հնարավորություն",
  "Սարքերի կառավարում",
];

const TARIFF_TABS = {
  mobile: {
    label: "Բջջային",
    plans: [
      { name: "teamTV Ստարտ", scope: "Բջջային" },
      { name: "teamTV Հանրային", scope: "Բջջային" },
      { name: "teamTV Մաքս", scope: "Բջջային" },
    ],
  },
  smartTv: {
    label: "Բջջային և Smart TV",
    plans: [
      { name: "teamTV Ստարտ", scope: "Բջջային և Smart TV" },
      { name: "teamTV Հանրային", scope: "Բջջային և Smart TV" },
      { name: "teamTV Մաքս", scope: "Բջջային և Smart TV" },
    ],
  },
};

const CHANNEL_PACKS = {
  home: {
    label: "Տան համար",
    items: ["80 ալիք", "120 ալիք", "150 ալիք", "200 ալիք"],
  },
  mobile: {
    label: "Բջջային",
    items: ["20 ալիք", "30 ալիք", "40 ալիք", "60 ալիք", "110 ալիք"],
  },
};

const FAQ_ITEMS = [
  {
    question: "Ալիքների ցանկը կարո՞ղ է փոփոխվել",
    answer:
      "«Տելեկոմ Արմենիա» ԲԲԸ-ն կարող է փոփոխել սակագնային փաթեթներում ներառված, ինչպես նաև իրավաբանական անձանց մատուցվող հեռարձակվող/վերահեռարձակվող TV ծառայության հեռուստաալիքների կազմն ու բովանդակությունը՝ հրապարակելով տեղեկատվությունը կայքում։ Փոփոխությունն ուժի մեջ է մտնում հրապարակվելուց 3 (երեք) օր հետո։",
  },
  {
    question: "Ինչպե՞ս սկսեմ օգտվել նոր հեռուստատեսությունից։",
    answer:
      "Նոր TV-ից օգտվելու համար անհրաժեշտ է անջատել և նորից միացնել սարքը, ինչից հետո կտեղադրվի թարմացումը։",
  },
  {
    question: "Ինչպե՞ս կարող եմ վերականգնել գաղտնաբառս",
    answer: "Գաղտնաբառի հիշեցման համար հավաքեք *812# հրահանգը։",
  },
  {
    question: "Որտեղի՞ց է հասանելի ծառայությունը",
    answer:
      "Ծառայությունը հասանելի է Հայաստանի Հանրապետության ողջ տարածքում և ռոումինգում։",
  },
];

export default function TeamTVServices() {
  const [activeTariffTab, setActiveTariffTab] = useState("mobile");
  const [activePackTab, setActivePackTab] = useState("home");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const currentTariffs = TARIFF_TABS[activeTariffTab];
  const currentPacks = CHANNEL_PACKS[activePackTab];

  const handleSpeedCheckSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="teamtv-page" aria-labelledby="teamtv-main-title">
      <header className="teamtv-hero">
        <div className="teamtv-hero__content">
          <span className="teamtv-eyebrow">Telecom Armenia · teamTV</span>
          <h1 id="teamtv-main-title" className="teamtv-hero__title">
            TeamTV ծառայություններ և փաթեթներ
          </h1>
          <p className="teamtv-hero__subtitle">
            Դիտեք հեռուստաալիքներ, ֆիլմեր, սերիալներ և սպորտային հեռարձակումներ
            հեռուստացույցով, Smart TV-ով և շարժական կապով։
          </p>

          <div className="teamtv-steps">
            <div className="teamtv-step">
              <span className="teamtv-step__num">1</span>
              <span>Ներբեռնի՛ր TeamTV հավելվածը</span>
            </div>
            <div className="teamtv-step">
              <span className="teamtv-step__num">2</span>
              <span>Գրանցվի՛ր հավելվածում՝ հավաքելով *818#</span>
            </div>
            <div className="teamtv-step">
              <span className="teamtv-step__num">3</span>
              <span>Դիտի՛ր բազմաթիվ ֆիլմեր և ալիքներ</span>
            </div>
          </div>
        </div>
      </header>

      <section className="teamtv-section" aria-label="Հիմնական հնարավորություններ">
        <h2 className="teamtv-section__title">Ծառայության հնարավորություններ</h2>
        <div className="teamtv-grid teamtv-grid--3">
          {CORE_FEATURES.map((item) => (
            <article key={item.id} className="teamtv-card">
              <span className="teamtv-badge">{item.badge}</span>
              <h3 className="teamtv-card__title">{item.title}</h3>
              <p className="teamtv-card__text">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="teamtv-section teamtv-section--alt" aria-label="Սակագնային փաթեթներ">
        <div className="teamtv-section__header">
          <h2 className="teamtv-section__title">Սակագնային փաթեթներ</h2>
          <div className="teamtv-tabs" role="tablist">
            {Object.entries(TARIFF_TABS).map(([key, tab]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeTariffTab === key}
                className={`teamtv-tab ${
                  activeTariffTab === key ? "is-active" : ""
                }`}
                onClick={() => setActiveTariffTab(key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="teamtv-grid teamtv-grid--3">
          {currentTariffs.plans.map((plan) => (
            <div key={`${activeTariffTab}-${plan.name}`} className="teamtv-card">
              <span className="teamtv-card__meta">{plan.scope}</span>
              <h3 className="teamtv-card__title">{plan.name}</h3>
              <p className="teamtv-card__text">
                Հասանելի է TeamTV հավելվածում գրանցված բաժանորդների համար։
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="teamtv-section" aria-label="Հեռուստաալիքների փաթեթներ">
        <div className="teamtv-section__header">
          <h2 className="teamtv-section__title">Հեռուստաալիքների փաթեթներ</h2>
          <div className="teamtv-tabs" role="tablist">
            {Object.entries(CHANNEL_PACKS).map(([key, pack]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activePackTab === key}
                className={`teamtv-tab ${
                  activePackTab === key ? "is-active" : ""
                }`}
                onClick={() => setActivePackTab(key)}
              >
                {pack.label}
              </button>
            ))}
          </div>
        </div>

        <div className="teamtv-chips">
          {currentPacks.items.map((packName) => (
            <div key={packName} className="teamtv-chip">
              <span>{packName}</span>
              <small>{currentPacks.label}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="teamtv-section teamtv-section--alt" aria-label="Նոր TeamTV ուղեցույց">
        <h2 className="teamtv-section__title">Նոր TeamTV ուղեցույց</h2>
        <ul className="teamtv-checklist">
          {GUIDE_HIGHLIGHTS.map((point) => (
            <li key={point} className="teamtv-checklist__item">
              <span className="teamtv-check" aria-hidden="true">
                ✓
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="teamtv-section" aria-label="Ստուգել տան ինտերնետի արագությունը">
        <div className="teamtv-speed-box">
          <div>
            <h2 className="teamtv-section__title">
              Ստուգի՛ր տան ինտերնետի մաքսիմալ արագությունը
            </h2>
            <p className="teamtv-card__text">
              Նշեք ձեր հասցեն՝ տան ինտերնետի հասանելիությունն ու արագությունը
              ստուգելու համար։
            </p>
          </div>

          <form className="teamtv-form" onSubmit={handleSpeedCheckSubmit}>
            <input
              type="text"
              className="teamtv-input"
              placeholder="Մուտքագրեք հասցեն (օր.՝ Երևան, Աբովյան փող.)"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setSubmitted(false);
              }}
              aria-label="Հասցե"
            />
            <button type="submit" className="teamtv-btn">
              Ուղարկել
            </button>
          </form>

          {submitted && (
            <p className="teamtv-feedback" role="status">
              Հայտը ընդունված է «{address}» հասցեի համար։
            </p>
          )}
        </div>
      </section>

      <section className="teamtv-section teamtv-section--alt" aria-label="Օգտակար տեղեկատվություն">
        <h2 className="teamtv-section__title">Օգտակար տեղեկատվություն</h2>
        <div className="teamtv-faq">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="teamtv-faq__item">
                <button
                  type="button"
                  className="teamtv-faq__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span className="teamtv-faq__icon">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <p className="teamtv-faq__body">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </section>
  );
}