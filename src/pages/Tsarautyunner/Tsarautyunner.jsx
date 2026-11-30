import React, { useState } from "react";
import "./Tsarautyunner.css";

const REGISTER_STEPS = [
  {
    step: "1",
    title: "Ներբեռնի՛ր TeamTV հավելվածը",
    detail: "Հասանելի է iOS (App Store) և Android (Google Play) համակարգերում։",
  },
  {
    step: "2",
    title: "Գրանցվի՛ր հավելվածում՝ հավաքելով *818#",
    detail: "Ակտիվացրեք մուտքը USSD հրահանգով։",
  },
  {
    step: "3",
    title: "Դիտի՛ր բազմաթիվ ֆիլմեր և ալիքներ",
    detail: "Միացեք teamTV Ստարտ, Հանրային կամ Մաքս փաթեթներին։",
  },
];

const FEATURES = [
  {
    id: "catch-up",
    title: "Catch-Up մինչև 7 օր",
    description: "Ընտրեք հաղորդումը և դիտեք այն ձեզ հարմար ժամանակ։",
  },
  {
    id: "library",
    title: "Հարուստ տեսադարան",
    description: "Ֆիլմերի, մուլտֆիլմերի և հեռուստասերիալների մեծ ընտրություն։",
  },
  {
    id: "youtube",
    title: "YouTube հեռուստացույցով",
    description: "Դիտեք հոլովակներ ձեր հեռուստաէկրանին։",
  },
];

const TARIFF_GROUPS = {
  mobile: {
    label: "Բջջային",
    plans: ["teamTV Ստարտ", "teamTV Հանրային", "teamTV Մաքս"],
  },
  mobileAndSmartTv: {
    label: "Բջջային և Smart TV",
    plans: ["teamTV Ստարտ", "teamTV Հանրային", "teamTV Մաքս"],
  },
};

const CHANNEL_GROUPS = {
  home: {
    label: "Տան համար",
    packs: ["80 ալիք", "120 ալիք", "150 ալիք", "200 ալիք"],
  },
  mobile: {
    label: "Բջջային",
    packs: ["20 ալիք", "30 ալիք", "40 ալիք", "60 ալիք", "110 ալիք"],
  },
};

const GUIDE_ITEMS = [
  "Թարմացված դիզայն",
  "Ալիքների ցանկ ըստ ժանրերի և միաժամանակ 2 ալիք դիտելու հնարավորություն",
  "Նախընտրած ֆիլմերի ցանկ ստեղծելու հնարավորություն",
  "Ծրագրեր փնտրելու հնարավորություն",
  "Սարքերի կառավարում",
];

const USEFUL_INFO = [
  {
    q: "Ալիքների ցանկը կարո՞ղ է փոփոխվել",
    a: "«Տելեկոմ Արմենիա» ԲԲԸ-ն կարող է փոփոխել սակագնային փաթեթներում ներառված, ինչպես նաև իրավաբանական անձանց մատուցվող հեռարձակվող/վերահեռարձակվող TV ծառայության հեռուստաալիքների կազմն ու բովանդակությունը՝ հրապարակելով տեղեկատվությունը կայքում։ Փոփոխությունն ուժի մեջ է մտնում հրապարակվելուց 3 (երեք) օր հետո։",
  },
  {
    q: "Ինչպե՞ս սկսեմ օգտվել նոր հեռուստատեսությունից։",
    a: "Նոր TV-ից օգտվելու համար անհրաժեշտ է անջատել և նորից միացնել սարքը, ինչից հետո կտեղադրվի թարմացումը։",
  },
  {
    q: "Ինչպե՞ս կարող եմ վերականգնել գաղտնաբառս",
    a: "Գաղտնաբառի հիշեցման համար հավաքեք *812# հրահանգը։",
  },
  {
    q: "Որտեղի՞ց է հասանելի ծառայությունը",
    a: "Հասանելի է Հայաստանի Հանրապետության ողջ տարածքում և ռոումինգում։",
  },
];

export default function TeamTVServices() {
  const [tariffTab, setTariffTab] = useState("mobile");
  const [channelTab, setChannelTab] = useState("home");
  const [openFaq, setOpenFaq] = useState(0);
  const [address, setAddress] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) return;
    setSent(true);
  };

  return (
    <div className="ttv-wrap">
      <section className="ttv-hero">
        <div className="ttv-container">
          <p className="ttv-kicker">Telecom Armenia · TeamTV</p>
          <h1 className="ttv-title">TeamTV ծառայություններ</h1>
          <p className="ttv-lead">
            Հեռուստաալիքներ, ֆիլմեր, սերիալներ և սպորտային հեռարձակումներ՝
            հասանելի բոլորին հավելվածով, Smart TV-ով և շարժական կապով։
          </p>

          <div className="ttv-steps">
            {REGISTER_STEPS.map((s) => (
              <div key={s.step} className="ttv-step-card">
                <span className="ttv-step-badge">{s.step}</span>
                <div>
                  <h2 className="ttv-step-title">{s.title}</h2>
                  <p className="ttv-step-desc">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ttv-section">
        <div className="ttv-container">
          <h2 className="ttv-heading">Հիմնական հնարավորություններ</h2>
          <div className="ttv-grid-3">
            {FEATURES.map((f) => (
              <article key={f.id} className="ttv-card">
                <h3 className="ttv-card-title">{f.title}</h3>
                <p className="ttv-card-text">{f.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ttv-section ttv-section--muted">
        <div className="ttv-container">
          <div className="ttv-head-row">
            <h2 className="ttv-heading">Սակագնային փաթեթներ</h2>
            <div className="ttv-tabs" role="tablist">
              {Object.entries(TARIFF_GROUPS).map(([key, grp]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tariffTab === key}
                  className={`ttv-tab ${tariffTab === key ? "is-active" : ""}`}
                  onClick={() => setTariffTab(key)}
                >
                  {grp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ttv-grid-3">
            {TARIFF_GROUPS[tariffTab].plans.map((plan) => (
              <div key={`${tariffTab}-${plan}`} className="ttv-card">
                <span className="ttv-tag">{TARIFF_GROUPS[tariffTab].label}</span>
                <h3 className="ttv-card-title">{plan}</h3>
                <p className="ttv-card-text">
                  Ակտիվացվում է TeamTV հավելվածում գրանցվելուց հետո։
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ttv-section">
        <div className="ttv-container">
          <div className="ttv-head-row">
            <h2 className="ttv-heading">Հեռուստաալիքների փաթեթներ</h2>
            <div className="ttv-tabs" role="tablist">
              {Object.entries(CHANNEL_GROUPS).map(([key, grp]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={channelTab === key}
                  className={`ttv-tab ${channelTab === key ? "is-active" : ""}`}
                  onClick={() => setChannelTab(key)}
                >
                  {grp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ttv-pack-list">
            {CHANNEL_GROUPS[channelTab].packs.map((pack) => (
              <div key={pack} className="ttv-pack-item">
                <span className="ttv-pack-name">{pack}</span>
                <span className="ttv-pack-sub">{CHANNEL_GROUPS[channelTab].label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ttv-section ttv-section--muted">
        <div className="ttv-container">
          <h2 className="ttv-heading">Նոր TeamTV ուղեցույց</h2>
          <ul className="ttv-list">
            {GUIDE_ITEMS.map((item) => (
              <li key={item} className="ttv-list-item">
                <span className="ttv-dot" aria-hidden="true">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ttv-section">
        <div className="ttv-container">
          <div className="ttv-lead-box">
            <h2 className="ttv-heading">
              Ստուգի՛ր տան Ինտերնետի մաքսիմալ արագությունը քո հասցեում՝ թողնելով օնլայն հայտ
            </h2>
            <form className="ttv-form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="ttv-input"
                placeholder="Մուտքագրեք հասցեն"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setSent(false);
                }}
              />
              <button type="submit" className="ttv-btn">
                Ուղարկել
              </button>
            </form>
            {sent && (
              <p className="ttv-status">
                Հայտը հաջողությամբ ուղարկված է «{address}» հասցեի համար։
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="ttv-section ttv-section--muted">
        <div className="ttv-container">
          <h2 className="ttv-heading">Օգտակար տեղեկատվություն</h2>
          <div className="ttv-faq">
            {USEFUL_INFO.map((item, i) => {
              const expanded = openFaq === i;
              return (
                <div key={item.q} className="ttv-faq-card">
                  <button
                    type="button"
                    className="ttv-faq-btn"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaq(expanded ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span>{expanded ? "−" : "+"}</span>
                  </button>
                  {expanded && <p className="ttv-faq-ans">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}