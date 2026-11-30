import React, { useState } from 'react';
import './ognutyun.css';

const Ognutyun = () => {
  const [activeTab, setActiveTab] = useState('faq');
  const [activeFaqCat, setActiveFaqCat] = useState('Բջջային կապ');
  const [openAccordion, setOpenAccordion] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const faqCategories = [
    'Բջջային կապ',
    'Team Բոնուս',
    'Ինտերնետ',
    'Ֆիքսված հեռախոսակապ և Տան համար',
    'Վճարումներ',
    'Անձնական գրասենյակ'
  ];

  const faqItems = [
    { id: 1, title: 'USSD հրահանգներ', answer: 'USSD հրահանգների միջոցով կարող եք արագ ստուգել հաշվեկշիռը (*102#), ակտիվացնել փաթեթներ և կառավարել ծառայությունները:' },
    { id: 2, title: 'Հաշվեկշռի ստուգում', answer: 'Հաշվեկշիռը ստուգելու համար հավաքեք *102# կամ օգտվեք My Team բջջային հավելվածից:' },
    { id: 3, title: 'Փաստաթղթեր', answer: 'Սպասարկման կենտրոններ դիմելիս անհրաժեշտ է ներկայացնել անձը հաստատող փաստաթուղթ (անձնագիր կամ նույնականացման քարտ):' },
    { id: 4, title: 'Լիմիտ', answer: 'Հետվճարային համակարգի բաժանորդները կարող են սահմանել և փոփոխել վարկային լիմիտը My Team հավելվածում:' },
    { id: 5, title: 'SMS կարգավորումներ', answer: 'SMS հաղորդագրությունների կենտրոնի համարն է +37491000011:' },
    { id: 6, title: 'Ռոումինգ', answer: 'Ռոումինգ ծառայությունը ակտիվացվում է ավտոմատ կերպով կամ *121# հրահանգի միջոցով նախքան ՀՀ-ից մեկնելը:' },
    { id: 7, title: 'ԿՈՍՄՈ', answer: 'ԿՈՍՄՈ սակագնային փաթեթները միավորում են բջջային կապը, ֆիքսված ինտերնետը և հեռուստատեսությունը մեկ փաթեթում:' }
  ];

  const serviceCards = [
    {
      title: 'Սակագնային փաթեթի փոփոխում',
      desc: 'Ընտրե՛ք Ձեզ առավել հարմար սակագնային փաթեթը'
    },
    {
      title: 'Վճարման վավերականության ժամկետ',
      desc: ''
    },
    {
      title: 'Համարի փոխարինում',
      desc: 'Ցանկացած պահին Դուք կարող եք փոխել Ձեր համարը'
    },
    {
      title: '«Գեղեցիկ» համարի ընտրություն',
      desc: 'Ինքնուրույն ընտրե՛ք այն հեռախոսահամարը, որը Ձեզ ավելի է ...'
    },
    {
      title: 'Համարի արգելափակում',
      desc: 'Անվճար արգելափակե՛ք հեռախոսահամարը'
    },
    {
      title: 'PIN/PUK կոդերի վերականգնում',
      desc: 'Վերականգնե՛ք Ձեր PIN/PUK կոդերը մեր սպասարկման գրասենյակներում'
    },
    {
      title: 'Համարի վերականգնում',
      desc: 'Հեռախոսահամարի անվճար վերականգնում հեռախոսային...'
    },
    {
      title: 'SMS',
      desc: 'Հետաքրքիր դարձրե՛ք շփումը մտերիմների և ընկերների հետ SMS...'
    },
    {
      title: 'Հեռախոսի տեղադրում',
      desc: 'Գրասենյակում հեռախոս տեղադրելը շատ հեշտ է՝ լրացրեք հայտը նշված...'
    }
  ];

  const tabTitles = {
    faq: 'Հաճախ տրվող հարցեր',
    devices: 'Սարքերի կարգավորումներ',
    service: 'Բաժանորդային սպասարկում',
    ussd: 'USSD հրահանգներ և օգտակար համարներ'
  };

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="team-page">
      {}
      <header className="team-header">
        <div className="top-bar">
          <div className="container top-bar-inner">
            <div className="top-bar-left">
              <a href="#private" className="top-link active">Անհատներին</a>
              <a href="#business" className="top-link">Բիզնես</a>
              <a href="#eshop" className="top-link eshop-link">
                <span className="eshop-icon">🛍</span> E-shop
              </a>
            </div>
            <div className="top-bar-right">
              <button className="icon-btn" aria-label="Search">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
              <div className="lang-switcher">
                <span className="lang active">Հայ</span>
                <span className="lang-sep">|</span>
                <span className="lang">Рус</span>
                <span className="lang-sep">|</span>
                <span className="lang">Eng</span>
              </div>
              <a href="#cabinet" className="cabinet-link">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>Անձնական գրասենյակ</span>
              </a>
            </div>
          </div>
        </div>

        <nav className="main-nav">
          <div className="container main-nav-inner">
            <a href="#home" className="team-logo">
              <div className="logo-word">
                <span className="logo-team">team</span>
                <span className="logo-dot"></span>
                <span className="logo-tm">TM</span>
              </div>
              <div className="logo-sub">TELECOM ARMENIA</div>
            </a>

            <ul className="nav-menu">
              <li><a href="#tariffs">Սակագներ</a></li>
              <li><a href="#internet">Ինտերնետ</a></li>
              <li><a href="#services">Ծառայություններ</a></li>
              <li><a href="#roaming">Ռոումինգ</a></li>
              <li><a href="#network">Առցանց խանութ</a></li>
              <li><a href="#offers">Առաջարկներ</a></li>
              <li
                className="nav-item-dropdown active"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <a href="#help" onClick={(e) => { e.preventDefault(); setDropdownOpen(!dropdownOpen); }}>
                  Օգնություն
                </a>
                {dropdownOpen && (
                  <div className="help-dropdown">
                    <button onClick={() => { setActiveTab('faq'); setDropdownOpen(false); }}>
                      Հաճախ տրվող հարցեր
                    </button>
                    <button onClick={() => { setActiveTab('devices'); setDropdownOpen(false); }}>
                      Սարքերի կարգավորումներ
                    </button>
                    <button onClick={() => { setActiveTab('service'); setDropdownOpen(false); }}>
                      Բաժանորդային սպասարկում
                    </button>
                    <button onClick={() => { setActiveTab('ussd'); setDropdownOpen(false); }}>
                      USSD հրահանգներ և օգտակար համարներ
                    </button>
                  </div>
                )}
              </li>
            </ul>

            <button className="pay-online-btn" title="Առցանց վճարում">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0b3b54" strokeWidth="1.8">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {}
      <section className="help-hero">
        <div className="hero-shape circle-1"></div>
        <div className="hero-shape circle-2"></div>
        <div className="hero-shape circle-3"></div>
        <div className="hero-shape arc-right"></div>
      </section>

      {}
      <div className="help-tabs-wrapper">
        <div className="container">
          <div className="help-tabs">
            <button
              className={`help-tab ${activeTab === 'faq' ? 'active' : ''}`}
              onClick={() => setActiveTab('faq')}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>Հաճախ տրվող հարցեր</span>
            </button>

            <button
              className={`help-tab ${activeTab === 'devices' ? 'active' : ''}`}
              onClick={() => setActiveTab('devices')}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="6" y="2" width="10" height="20" rx="2" />
                <circle cx="16" cy="12" r="3" fill="#fff" />
                <path d="M16 7.5v1.5M16 15v1.5M11.5 12H13M19 12h1.5" />
              </svg>
              <span>Սարքերի կարգավորումներ</span>
            </button>

            <button
              className={`help-tab ${activeTab === 'service' ? 'active' : ''}`}
              onClick={() => setActiveTab('service')}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Բաժանորդային սպասարկում</span>
            </button>

            <button
              className={`help-tab ${activeTab === 'ussd' ? 'active' : ''}`}
              onClick={() => setActiveTab('ussd')}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M8 8h2v2H8zM12 9h4M8 13h2v2H8zM12 14h4M8 18h2v1H8zM12 18h4" />
              </svg>
              <span>USSD հրահանգներ և օգտակար համարներ</span>
            </button>
          </div>
        </div>
      </div>

      {}
      <div className="container breadcrumbs">
        <a href="#home">Գլխավոր</a>
        <span></span>
        <a href="#private">Անհատներին</a>
        <span></span>
        <a href="#help">Օգնություն</a>
        <span></span>
        <span className="current">{tabTitles[activeTab]}</span>
      </div>

      {}
      <main className="container help-body">
        {}
        {activeTab === 'faq' && (
          <section className="faq-section">
            <h1 className="page-title">Հաճախ տրվող հարցեր</h1>
            <div className="faq-layout">
              <aside className="faq-sidebar">
                {faqCategories.map((cat) => (
                  <button
                    key={cat}
                    className={`faq-cat-btn ${activeFaqCat === cat ? 'active' : ''}`}
                    onClick={() => setActiveFaqCat(cat)}
                  >
                    <span>{cat}</span>
                    {activeFaqCat === cat && <span className="cat-dot">•</span>}
                  </button>
                ))}
              </aside>

              <div className="faq-accordion-list">
                {faqItems.map((item) => (
                  <div
                    key={item.id}
                    className={`faq-accordion-item ${openAccordion === item.id ? 'open' : ''}`}
                  >
                    <button
                      className="faq-accordion-header"
                      onClick={() => toggleAccordion(item.id)}
                    >
                      <span>{item.title}</span>
                      <span className="faq-plus">{openAccordion === item.id ? '−' : '+'}</span>
                    </button>
                    {openAccordion === item.id && (
                      <div className="faq-accordion-body">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {}
        {activeTab === 'devices' && (
          <section className="devices-section">
            <h1 className="page-title">Սարքերի կարգավորումներ</h1>

            <div className="device-search-row">
              <div className="search-input-box">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8a96a0" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  placeholder="Որոնել"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="btn-red-search">Որոնել</button>
            </div>

            <p className="device-subtitle">
              Ընտրեք ձեզ հետաքրքրող հարցը կամ սարքի մոդելը, կարգավորումները տեսնելու համար
            </p>

            <div className="device-select-row">
              <select
                className="device-select"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
              >
                <option value="">Ինչ անել</option>
                <option value="internet">Ինտերնետի կարգավորում (APN)</option>
                <option value="mms">MMS կարգավորում</option>
                <option value="volte">VoLTE ակտիվացում</option>
              </select>

              <select
                className="device-select"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
              >
                <option value="">Սարքավորման մոդել</option>
                <option value="iphone">Apple iPhone</option>
                <option value="samsung">Samsung Galaxy</option>
                <option value="xiaomi">Xiaomi / Redmi</option>
              </select>
            </div>

            <div className="device-watermark">
              <svg width="260" height="260" viewBox="0 0 24 24" fill="none" stroke="#eef1f3" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3.5" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </div>
          </section>
        )}

        {}
        {activeTab === 'service' && (
          <section className="service-section">
            <h1 className="page-title uppercase">ԲԱԺԱՆՈՐԴԱՅԻՆ ՍՊԱՍԱՐԿՈՒՄ</h1>
            <div className="service-grid">
              {serviceCards.map((card, idx) => (
                <div key={idx} className="service-card">
                  <div>
                    <h3 className="service-card-title">{card.title}</h3>
                    {card.desc && <p className="service-card-desc">{card.desc}</p>}
                  </div>
                  <button className="btn-outline-red">Ավելին</button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 4: USSD COMMANDS & USEFUL NUMBERS */}
        {activeTab === 'ussd' && (
          <section className="ussd-section">
            <h1 className="page-title">USSD հրահանգներ և օգտակար համարներ</h1>

            <h2 className="ussd-subtitle">Team անվճար տեղեկատու հեռախոսահամարներ</h2>
            <table className="ussd-table two-col">
              <tbody>
                <tr>
                  <td>Բաժանորդների սպասարկման կենտրոն («Team» բջջային հեռախոսահամարից)</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td>Բաժանորդների սպասարկման կենտրոն (ֆիքսված հեռախոսակապից)</td>
                  <td>100 / 080000611</td>
                </tr>
                <tr>
                  <td>Բաժանորդների սպասարկման կենտրոն (ԱՊՀ երկրներից և այլ պետություններից զանգերի դեպքում միայն «Team» բջջային ցանցի բաժանորդների համար)</td>
                  <td>+37480000612</td>
                </tr>
                <tr>
                  <td>Բաժանորդների սպասարկման կենտրոն արտերկրից զանգեր կատարելու համար։ Ուշադրություն զանգը վճարովի է</td>
                  <td>+37480000611</td>
                </tr>
              </tbody>
            </table>

            <h2 className="ussd-subtitle">Հաշվի վերալիցքավորում և հաշվեկշռի ստուգում</h2>
            <table className="ussd-table two-col">
              <tbody>
                <tr>
                  <td>Հաշվեկշռի ստուգում կանխավճարային համակարգի բաժանորդներին</td>
                  <td>*102#</td>
                </tr>
                <tr>
                  <td><strong>Team</strong> այլ բաժանորդի հաշվի վերալիցքավորում ֆիքսված հեռախոսահամարից</td>
                  <td>080000696</td>
                </tr>
              </tbody>
            </table>

            <table className="ussd-table two-col mt-24">
              <tbody>
                <tr>
                  <td>Տեղեկատվություն հաշվման պահին միացված ծառայությունների մասին</td>
                  <td>*110*09#</td>
                </tr>
                <tr>
                  <td>Տեղեկատվություն ընթացիկ սակագնային փաթեթի մասին</td>
                  <td>*110*05#</td>
                </tr>
                <tr>
                  <td>Giga փաթեթների հաշվեկշռի ստուգում</td>
                  <td>*203#</td>
                </tr>
                <tr>
                  <td>Mega փաթեթների հաշվեկշռի ստուգում</td>
                  <td>*215#</td>
                </tr>
                <tr>
                  <td>3 GB փաթեթի հաշվեկշռի ստուգում</td>
                  <td>*217#</td>
                </tr>
                <tr>
                  <td>Հեռախոսահամարի ստուգում</td>
                  <td>*123#</td>
                </tr>
              </tbody>
            </table>

            <h2 className="ussd-subtitle">USSD հրահանգներ կանխավճարային բաժանորդների համար</h2>
            <table className="ussd-table three-col">
              <thead>
                <tr>
                  <th colSpan="3" className="group-header">Փաթեթներ</th>
                </tr>
                <tr>
                  <th>Անվանում</th>
                  <th>Արժեք (դրամ)</th>
                  <th>USSD ակտիվացման հրահանգ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Be Free 2500</td><td>2500</td><td><a href="tel:*710%23" className="ussd-link">*710#</a></td></tr>
                <tr><td>Be Free 3200</td><td>3200</td><td><a href="tel:*702%23" className="ussd-link">*702#</a></td></tr>
                <tr><td>Be Free 3500</td><td>3500</td><td><a href="tel:*708%23" className="ussd-link">*708#</a></td></tr>
                <tr><td>Be Free 5000</td><td>5000</td><td><a href="tel:*703%23" className="ussd-link">*703#</a></td></tr>
                <tr><td>Be Free Premium</td><td>8000</td><td><a href="tel:*709%23" className="ussd-link">*709#</a></td></tr>
                <tr>
                  <td colSpan="3" className="group-header">Ինտերնետ</td>
                </tr>
                <tr><td>Giga 15</td><td>5000</td><td><a href="tel:*115%23" className="ussd-link">*115#</a></td></tr>
                <tr><td>Giga 10</td><td>3500</td><td><a href="tel:*110%23" className="ussd-link">*110#</a></td></tr>
                <tr><td>Giga 5</td><td>2000</td><td><a href="tel:*105%23" className="ussd-link">*105#</a></td></tr>
                <tr><td>Giga 2</td><td>1000</td><td><a href="tel:*102%23" className="ussd-link">*102#</a></td></tr>
                <tr><td>Giga 1</td><td>700</td><td><a href="tel:*101%23" className="ussd-link">*101#</a></td></tr>
                <tr><td>Mega 500</td><td>150</td><td><a href="tel:*1500%23" className="ussd-link">*1500#</a></td></tr>
                <tr><td>Mega 300</td><td>100</td><td><a href="tel:*1100%23" className="ussd-link">*1100#</a></td></tr>
                <tr><td>3 GB</td><td>500</td><td><a href="tel:*4700%23" className="ussd-link">*4700#</a></td></tr>
              </tbody>
            </table>

            <h2 className="ussd-subtitle">USSD հրահանգներ հետվճարային բաժանորդների համար</h2>
            <table className="ussd-table three-col">
              <thead>
                <tr>
                  <th colSpan="3" className="group-header">Ինտերնետ</th>
                </tr>
                <tr>
                  <th>Անվանում</th>
                  <th>Արժեք (դրամ)</th>
                  <th>USSD ակտիվացման հրահանգ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Giga 15</td><td>5000</td><td><a href="tel:*115%23" className="ussd-link">*115#</a></td></tr>
                <tr><td>Giga 10</td><td>3500</td><td><a href="tel:*110%23" className="ussd-link">*110#</a></td></tr>
                <tr><td>Giga 5</td><td>2000</td><td><a href="tel:*105%23" className="ussd-link">*105#</a></td></tr>
                <tr><td>Giga 2</td><td>1000</td><td><a href="tel:*102%23" className="ussd-link">*102#</a></td></tr>
                <tr><td>3 GB</td><td>500</td><td><a href="tel:*4700%23" className="ussd-link">*4700#</a></td></tr>
              </tbody>
            </table>

            <h2 className="ussd-subtitle">Արագ արձագանքման համարներ (անվճար)</h2>
            <table className="ussd-table two-col">
              <tbody>
                <tr><td>Հրշեջ ծառայություն</td><td>101</td></tr>
                <tr><td>Ոստիկանություն</td><td>102</td></tr>
                <tr><td>Շտապ օգնություն</td><td>103</td></tr>
                <tr><td>Գազի վթարային ծառայություն</td><td>104</td></tr>
                <tr><td>Փրկարար ծառայություն</td><td>112</td></tr>
                <tr><td>Արտակարգ իրավիճակներում օգնության ծառայություն</td><td>911 / 112</td></tr>
              </tbody>
            </table>

            <div className="share-row">
              <span>Կիսվել</span>
              <a href="#fb" className="share-icon" aria-label="Facebook">f</a>
              <a href="#tw" className="share-icon" aria-label="Twitter">𝕏</a>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="team-footer">
        <div className="container footer-main">
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <span className="logo-team white">team</span>
              <span className="logo-dot"></span>
              <span className="logo-tm white">TM</span>
              <div className="logo-sub white">TELECOM ARMENIA</div>
            </div>

            <div className="footer-socials">
              <a href="#fb" aria-label="Facebook">f</a>
              <a href="#ig" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href="#yt" aria-label="YouTube">▶</a>
            </div>

            <div className="footer-contacts">
              <div className="contact-line">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>100</span>
              </div>
              <div className="contact-line">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>info@telecomarmenia.am</span>
              </div>
            </div>

            <div className="footer-apps">
              <div className="qr-box">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#0b3b54">
                  <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm11-2h2v2h-2v-2zm3 0h2v2h-2v-2zm-5 3h2v4h-2v-4zm3 2h4v2h-4v-2z" />
                </svg>
              </div>
              <div className="store-buttons">
                <a href="#appstore" className="store-badge">
                  <span className="store-small">Download on the</span>
                  <span className="store-big">App Store</span>
                </a>
                <a href="#googleplay" className="store-badge">
                  <span className="store-small">GET IT ON</span>
                  <span className="store-big">Google Play</span>
                </a>
              </div>
            </div>

            <div className="footer-isos">
              <div className="iso-circle">ISO 9001</div>
              <div className="iso-circle">ISO 14001</div>
              <div className="iso-circle">ISO 27001</div>
            </div>
          </div>

          <div className="footer-col">
            <div className="footer-col-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8fb3c4" strokeWidth="1.5">
                <rect x="4" y="3" width="10" height="18" rx="1" />
                <path d="M14 9h6v12h-6" />
                <path d="M8 7h2M8 11h2M8 15h2M17 13h1M17 17h1" />
              </svg>
            </div>
            <h4>Ընկերության մասին</h4>
            <ul>
              <li><a href="#about">Մեր մասին</a></li>
              <li><a href="#museum">Կապի թանգարան</a></li>
              <li><a href="#news">Նորություններ</a></li>
              <li><a href="#career">Աշխատանք Տելեկոմ Արմենիայում</a></li>
              <li><a href="#reports">Արդյունքներ և հաշվետվություններ</a></li>
              <li><a href="#ethics">Գործարար էթիկա և Կոմպլայենս</a></li>
              <li><a href="#sdg">Կայուն զարգացում</a></li>
              <li><a href="#shareholders">Բաժնետերերին</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8fb3c4" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <line x1="12" y1="11" x2="12" y2="16" />
                <circle cx="12" cy="8" r="0.8" fill="#8fb3c4" />
              </svg>
            </div>
            <h4>Տեղեկատվություն</h4>
            <ul>
              <li><a href="#terms">Ընդհանուր դրույթներ և պայմաններ</a></li>
              <li><a href="#security">Անվտանգություն</a></li>
              <li><a href="#esim">E-shop պայմաններ</a></li>
              <li><a href="#credit">Ապառիկ վաճառքի պայմաններ</a></li>
              <li><a href="#delivery">Առաքման պայմաններ</a></li>
              <li><a href="#centers">Վաճառքի և սպասարկման կենտրոններ</a></li>
              <li><a href="#coverage">Ծածկույթ</a></li>
              <li><a href="#mobile-net">Բջջային ցանցի ծածկույթ</a></li>
              <li><a href="#internet-net">Team ինտերնետի հասանելիության ծածկույթ</a></li>
              <li><a href="#docs">Օգտակար փաստաթղթեր</a></li>
              <li><a href="#partners">Գործընկերներին և մատակարարներին</a></li>
              <li><a href="#privacy">Գաղտնիության քաղաքականություն</a></li>
              <li><a href="#spectrum">ՀՀ մարզերի կոդեր</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8fb3c4" strokeWidth="1.5">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </div>
            <h4>Team հավելվածներ</h4>
            <ul>
              <li><a href="#teamtv">TeamTV</a></li>
              <li><a href="#myteam">My Team</a></li>
              <li><a href="#teampay">TeamPay</a></li>
              <li><a href="#teamenergy">Team Energy</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            © 2026 Տելեկոմ Արմենիա ԲԲԸ։ Բոլոր իրավունքները պաշտպանված են։ Մշակվել է ԲիԱյ Սոլյուշնս ՍՊԸ կողմից։
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Ognutyun;







