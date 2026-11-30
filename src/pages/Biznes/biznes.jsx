import React, { useState } from 'react';
import './biznes.css';

function Biznes() {
  const [activeTab, setActiveTab] = useState('mobile');
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    phone: '',
    service: 'Բջջային կապ'
  });
  const [submitted, setSubmitted] = useState(false);

  const mobileTariffs = [
    {
      name: 'Բիզնես Սմարթ 2500',
      price: '2 500',
      internet: '10 ԳԲ',
      minutes: '400 րոպե',
      sms: '400 SMS',
      teamNet: 'Անսահմանափակ ներցանցային',
      badge: ''
    },
    {
      name: 'Բիզնես Սմարթ 4500',
      price: '4 500',
      internet: '30 ԳԲ',
      minutes: '1000 րոպե',
      sms: '1000 SMS',
      teamNet: 'Անսահմանափակ ներցանցային',
      badge: 'Ամենապահանջված'
    },
    {
      name: 'Բիզնես Սմարթ Անսահմանափակ',
      price: '8 500',
      internet: 'Անսահմանափակ',
      minutes: '3000 րոպե',
      sms: '3000 SMS',
      teamNet: 'Անսահմանափակ + Ռոումինգ փաթեթ',
      badge: 'Պրեմիում'
    }
  ];

  const internetTariffs = [
    {
      name: 'Օֆիս Ստարտ',
      price: '15 000',
      internet: 'Մինչև 100 Մբ/վ',
      minutes: 'Ստատիկ IP հասցե',
      sms: '24/7 տեխ. աջակցություն',
      teamNet: 'Անվճար Wi-Fi ռաութեր',
      badge: ''
    },
    {
      name: 'Օֆիս Պրո',
      price: '28 000',
      internet: 'Մինչև 300 Մբ/վ',
      minutes: '2 Ստատիկ IP հասցե',
      sms: 'Առաջնահերթ սպասարկում',
      teamNet: 'Պահուստային կապուղի',
      badge: 'Խորհուրդ է տրվում'
    },
    {
      name: 'Կորպորատիվ Էնթերփրայզ',
      price: 'Պայմանագրային',
      internet: 'Մինչև 10 Գբ/վ',
      minutes: 'Անհատական ենթացանց',
      sms: 'Անձնական մենեջեր 24/7',
      teamNet: 'SLA 99.9% երաշխիք',
      badge: 'Խոշոր բիզնես'
    }
  ];

  const solutions = [
    {
      title: 'Team Cloud և Տվյալների կենտրոն',
      desc: 'Վիրտուալ սերվերներ, տվյալների պահպանում և ամպային ենթակառուցվածքներ Հայաստանում տեղակայված սերվերներով։',
      tag: 'Ամպային լուծումներ'
    },
    {
      title: 'Վիրտուալ ԱՀԿ (IP Հեռախոսակայան)',
      desc: 'Միասնական կորպորատիվ համար, զանգերի ձայնագրում, CRM ինտեգրացիա և խելացի բաշխում առանց սարքավորումների։',
      tag: 'Հեռահաղորդակցություն'
    },
    {
      title: 'Կիբերանվտանգություն և DDoS պաշտպանություն',
      desc: 'Ձեր բիզնեսի թվային ակտիվների և ցանցերի շուրջօրյա պաշտպանություն արտաքին կիբերհարձակումներից։',
      tag: 'Անվտանգություն'
    },
    {
      title: 'M2M / IoT Լուծումներ',
      desc: 'Հատուկ SIM քարտեր GPS մոնիթորինգի, POS տերմինալների, խելացի հաշվիչների և ավտոմատացված համակարգերի համար։',
      tag: 'Խելացի բիզնես'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.phone) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ company: '', name: '', phone: '', service: 'Բջջային կապ' });
    }, 4000);
  };

  const currentTariffs = activeTab === 'mobile' ? mobileTariffs : internetTariffs;

  return (
    <div className="team-b2b-wrapper">
      {/* Top Bar */}
      <div className="team-topbar">
        <div className="team-container team-topbar-inner">
          <div className="team-segment-links">
            <a href="#personal">Անհատներին</a>
            <a href="#business" className="active">Բիզնեսին</a>
            <a href="#about">Մեր մասին</a>
          </div>
          <div className="team-topbar-right">
            <span>Բիզնես սպասարկում՝ <strong>060 70 70 70</strong></span>
            <span className="team-lang">Հայ ▾</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="team-header">
        <div className="team-container team-header-inner">
          <div className="team-logo">
            <span className="logo-accent">Team</span>
            <span className="logo-sub">Բիզնես</span>
          </div>
          <nav className="team-nav">
            <a href="#tariffs">Սակագներ</a>
            <a href="#solutions">Բիզնես լուծումներ</a>
            <a href="#cloud">Cloud և Անվտանգություն</a>
            <a href="#roaming">Ռոումինգ</a>
          </nav>
          <div className="team-header-actions">
            <a href="#contact-form" className="btn-outline">Միանալ հիմա</a>
            <button className="btn-primary">Իմ Team</button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="team-hero">
        <div className="team-container team-hero-grid">
          <div className="team-hero-content">
            <span className="hero-pill">Կորպորատիվ առաջարկ</span>
            <h1>Ամբողջական թվային և կապի լուծումներ Ձեր բիզնեսի աճի համար</h1>
            <p>
              Բարձր արագությամբ օպտիկամանրաթելային ինտերնետ, կորպորատիվ բջջային կապ,
              ամպային սերվերներ և վիրտուալ հեռախոսակայան մեկ հարթակում։
            </p>
            <div className="hero-buttons">
              <a href="#contact-form" className="btn-red">Ուղարկել հայտ</a>
              <a href="#tariffs" className="btn-white">Դիտել սակագները</a>
            </div>
          </div>
          <div className="team-hero-visual">
            <div className="hero-card-glass">
              <div className="stat-row">
                <div>
                  <h3>99.9%</h3>
                  <span>Ցանցի հասանելիություն</span>
                </div>
                <div>
                  <h3>24/7</h3>
                  <span>Անհատական աջակցություն</span>
                </div>
              </div>
              <div className="hero-highlight-box">
                <strong>Հատուկ առաջարկ նոր կորպորատիվ բաժանորդներին</strong>
                <p>Միացե՛ք մինչև ամսվա վերջ և ստացե՛ք 2 ամիս անվճար Վիրտուալ ԱՀԿ ծառայություն։</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tariffs Section */}
      <section id="tariffs" className="team-section">
        <div className="team-container">
          <div className="section-head">
            <h2>Բիզնես սակագնային փաթեթներ</h2>
            <p>Ընտրեք Ձեր ընկերության պահանջներին համապատասխանող կապի փաթեթը</p>
            <div className="tariff-switcher">
              <button
                className={activeTab === 'mobile' ? 'switch-btn active' : 'switch-btn'}
                onClick={() => setActiveTab('mobile')}
              >
                Բջջային կապ
              </button>
              <button
                className={activeTab === 'internet' ? 'switch-btn active' : 'switch-btn'}
                onClick={() => setActiveTab('internet')}
              >
                Ֆիքսված ինտերնետ
              </button>
            </div>
          </div>

          <div className="tariffs-grid">
            {currentTariffs.map((item, idx) => (
              <div key={idx} className={`tariff-card ${item.badge ? 'featured' : ''}`}>
                {item.badge && <span className="tariff-badge">{item.badge}</span>}
                <h3>{item.name}</h3>
                <div className="tariff-price">
                  <span className="amount">{item.price}</span>
                  {item.price !== 'Պայմանագրային' && <span className="currency"> ֏ / ամիս</span>}
                </div>
                <ul className="tariff-features">
                  <li><strong>Ինտերնետ՝</strong> {item.internet}</li>
                  <li><strong>Հնարավորություն՝</strong> {item.minutes}</li>
                  <li><strong>Ներառված՝</strong> {item.sms}</li>
                  <li><strong>Առավելություն՝</strong> {item.teamNet}</li>
                </ul>
                <a href="#contact-form" className="btn-tariff">Միանալ փաթեթին</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Solutions */}
      <section id="solutions" className="team-section bg-light">
        <div className="team-container">
          <div className="section-head">
            <h2>Թվային և ՏՏ լուծումներ բիզնեսի համար</h2>
            <p>Ժամանակակից տեխնոլոգիաներ՝ աշխատանքային գործընթացներն ավտոմատացնելու համար</p>
          </div>
          <div className="solutions-grid">
            {solutions.map((sol, index) => (
              <div key={index} className="solution-card">
                <span className="sol-tag">{sol.tag}</span>
                <h3>{sol.title}</h3>
                <p>{sol.desc}</p>
                <a href="#contact-form" className="sol-link">Իմանալ ավելին →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Lead Form */}
      <section id="contact-form" className="team-section">
        <div className="team-container">
          <div className="contact-box">
            <div className="contact-info">
              <h2>Դառնալ կորպորատիվ բաժանորդ</h2>
              <p>
                Լրացրեք հայտը, և մեր բիզնես խորհրդատուն կկապվի Ձեզ հետ՝ ներկայացնելու
                անհատական կոմերցիոն առաջարկ։
              </p>
              <div className="contact-details">
                <div><strong>Հեռախոս՝</strong> +374 60 70 70 70</div>
                <div><strong>Էլ. փոստ՝</strong> b2b@telecomarmenia.am</div>
                <div><strong>Հասցե՝</strong> ք. Երևան, Ազատության 24/1</div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              {submitted ? (
                <div className="form-success">
                  <h4>Շնորհակալություն, Ձեր հայտն ընդունված է։</h4>
                  <p>Մեր մասնագետը շուտով կապ կհաստատի Ձեզ հետ։</p>
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <label>Ընկերության անվանումը *</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Օր.՝ «ԱրմՏեք» ՍՊԸ"
                      value={formData.company}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Կոնտակտային անձ</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Անուն Ազգանուն"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Հեռախոսահամար *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="0XX XX XX XX"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Հետաքրքրող ծառայությունը</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                    >
                      <option value="Բջջային կապ">Կորպորատիվ բջջային կապ</option>
                      <option value="Ֆիքսված ինտերնետ">Ֆիքսված ինտերնետ օֆիսի համար</option>
                      <option value="Վիրտուալ ԱՀԿ">Վիրտուալ ԱՀԿ</option>
                      <option value="Team Cloud">Team Cloud և սերվերներ</option>
                    </select>
                  </div>
                  <button type="submit" className="btn-red full-width">Ուղարկել հայտը</button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="team-footer">
        <div className="team-container footer-grid">
          <div>
            <div className="team-logo footer-logo">
              <span className="logo-accent">Team</span>
              <span className="logo-sub">Telecom Armenia</span>
            </div>
            <p className="footer-desc">
              «Տելեկոմ Արմենիա» ԲԲԸ — Ժամանակակից հեռահաղորդակցության և թվային լուծումների առաջատար օպերատոր։
            </p>
          </div>
          <div>
            <h4>Բիզնեսին</h4>
            <ul>
              <li><a href="#tariffs">Սակագնային փաթեթներ</a></li>
              <li><a href="#solutions">Ամպային ծառայություններ</a></li>
              <li><a href="#solutions">Կիբերանվտանգություն</a></li>
              <li><a href="#solutions">M2M լուծումներ</a></li>
            </ul>
          </div>
          <div>
            <h4>Օգտակար</h4>
            <ul>
              <li><a href="#contact-form">Սպասարկման կենտրոններ</a></li>
              <li><a href="#contact-form">Փաստաթղթեր և պայմանագրեր</a></li>
              <li><a href="#contact-form">Գաղտնիության քաղաքականություն</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="team-container">
            <span>© {new Date().getFullYear()} «Տելեկոմ Արմենիա» ԲԲԸ. Բոլոր իրավունքները պաշտպանված են։</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Biznes;