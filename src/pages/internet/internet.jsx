
import "./internet.css";

const categories = [
  { icon: "▯", title: "Սմարթֆոնի համար" },
  { icon: "▣", title: "Տան համար - ԿՈՄԲՈ" },
  { icon: "▣", title: "Տան համար - ԿՈՄԲՈ" },
  { icon: "▣", title: "Համակարգչի/պլանշետի համար" },
  { icon: "5G", title: "Team 5G" },
];

const unlimitedApps = [
  {
    title: "Video Unlimit",
    description: "Միացրու և վայելիր անսահմանափակ տեսանյութերը",
  },
  {
    title: "Music Unlimit",
    description: "Միացրու և վայելիր անսահմանափակ երաժշտությունը",
  },
  {
    title: "Social Unlimit",
    description: "Միացրու և վայելիր անսահմանափակ սոցիալական ցանցերը",
  },
  {
    title: "Messenger Unlimit",
    description: "Միացրու և վայելիր անսահմանափակ մեսենջերները",
  },
];

const gigaPackages = [
  { title: "Giga 1+1ԳԲ" },
  { title: "Giga 2+1ԳԲ" },
  { title: "Giga 5+1ԳԲ" },
  { title: "Giga 10 ԳԲ", featured: true },
  { title: "Giga 15 ԳԲ" },
];

const megaPackages = [
  { title: "Mega 300+" },
  { title: "Mega 500+" },
  { title: "Mega 300" },
  { title: "Mega 500" },
];

const specialPackages = [
  {
    title: "«39ԳԲ»",
    description:
      "Փաթեթը ներառում է «SMART» և «Be Free» կանխավճարային սակագնային փաթեթների...",
  },
];

const footerColumns = [
  {
    icon: "♧",
    title: "Ընկերության մասին",
    links: [
      "Մեր մասին",
      "Կապի քարտեզ",
      "Նորություններ",
      "Աշխատանք Տելեկոմ Արմենիայում",
      "Արդյունքներ և հաշվետվություններ",
      "Գործարար էթիկա և կոմպլայենս",
      "Կայուն զարգացում",
      "Բաժնետերերին",
    ],
  },
  {
    icon: "ⓘ",
    title: "Տեղեկատվություն",
    links: [
      "Ընդհանուր դրույթներ և պայմաններ",
      "Անվտանգություն",
      "E-shop պայմաններ",
      "Սպառիկ վաճառքի պայմաններ",
      "Առաջարկման պայմաններ",
      "Վաճառքի և սպասարկման կենտրոններ",
      "Ծանուցում",
      "Բջջային ցանցի ծանուցում",
      "Team ինտերնետի հասանելիության ծառայություն",
      "Օգտակար փաստաթղթեր",
      "Գործընկերներին և մատակարարներին",
      "Գաղտնիության քաղաքականություն",
      "ՀՀ նախագծերի կորեր",
    ],
  },
  {
    icon: "▦",
    title: "Team հավելվածներ",
    links: [
      "TeamTV",
      "My Team",
      "TeamPay",
      "Team Energy",
    ],
  },
];

function PackageCard({ item, className = "" }) {
  return (
    <div className={`package-card ${className}`}>
      <h3>{item.title}</h3>

      <p>
        {item.description ||
          "Գերարագ ինտերնետներ փաթեթը սմարթֆոնի համար"}
      </p>

      <button>Մանրամասն</button>
    </div>
  );
}

function Team() {
  return (
    <div className="team-page">

      {/* TOP HEADER */}

      <div className="top-header">
        <div className="top-left">
          <span className="top-active">Անհատներին</span>
          <span>Բիզնես</span>
          <span>🛒 E-shop</span>
        </div>

        <div className="top-right">
          <span>⌕</span>
          <span className="active-lang">Հայ</span>
          <span>Рус</span>
          <span>Eng</span>
          <span>♙ Անձնական գրասենյակ</span>
        </div>
      </div>

      {/* MAIN HEADER */}

      <header className="main-header">

        <div className="logo">
          <strong>
            team<span>●</span>
          </strong>
          <small>TELECOM ARMENIA</small>
        </div>

        <nav>
          <a href="#">Սակագներ</a>
          <a href="#" className="selected">Ինտերնետ</a>
          <a href="#">Ծառայություններ</a>
          <a href="#">Ռոումինգ</a>
          <a href="#">Առցանց խանութ</a>
          <a href="#">Առաջարկներ</a>
          <a href="#">Օգնություն</a>
        </nav>

        <div className="menu-icon">▤</div>

      </header>

      {/* HERO IMAGE */}

      <section className="hero">
        <img
          src="https://www.telecomarmenia.am/images/menu/1/16881410294975.jpeg"
          alt="Team Telecom Armenia"
        />
      </section>

      {/* MAIN CONTENT */}

      <main className="content">

        {/* CATEGORIES */}

        <div className="category-box">
          {categories.map((item, index) => (
            <div
              className={`category ${
                index === 0 ? "category-active" : ""
              }`}
              key={index}
            >
              <div className="category-icon">
                {item.icon}
              </div>

              <strong>{item.title}</strong>
            </div>
          ))}
        </div>

        {/* BREADCRUMBS */}

        <div className="breadcrumbs">
          <span>Գլխավոր</span>
          <b>›</b>
          <span>Սակագներ</span>
          <b>›</b>
          <span>Ինտերնետ</span>
          <b>›</b>
          <span>Սմարթֆոնի համար</span>
        </div>

        {/* TABS */}

        <div className="tabs">
          <div className="tab active-tab">
            Կանխավճարային
          </div>

          <div className="tab">
            Հետվճարային
          </div>
        </div>

        <h1 className="page-title">
          Սմարթֆոնի համար
        </h1>

        {/* UNLIMITED APPS */}

        <section className="unlimited-section">

          <div className="section-header">
            <h2>Անսահմանափակ հավելվածներ</h2>
            <span>⌃</span>
          </div>

          <div className="unlimited-cards">
            {unlimitedApps.map((item, index) => (
              <div className="unlimited-card" key={index}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <button>Մանրամասն</button>
              </div>
            ))}
          </div>

        </section>

        {/* GIGA SECTION */}

        <section className="package-section">

          <div className="section-header">
            <h2>Giga</h2>
            <span>⌃</span>
          </div>

          <div className="package-grid">
            {gigaPackages.map((item, index) => (
              <PackageCard
                item={item}
                key={index}
                className={item.featured ? "featured-card" : ""}
              />
            ))}
          </div>

        </section>

        {/* MEGA SECTION */}

        <section className="package-section">

          <div className="section-header">
            <h2>Mega</h2>
            <span>⌃</span>
          </div>

          <div className="package-grid">
            {megaPackages.map((item, index) => (
              <PackageCard item={item} key={index} />
            ))}
          </div>

        </section>

        {/* SPECIAL PACKAGE */}

        <section className="package-section">

          <div className="section-header">
            <h2>Փաթեթ «39ԳԲ» = 500֏</h2>
            <span>⌃</span>
          </div>

          <div className="package-grid special-grid">
            {specialPackages.map((item, index) => (
              <PackageCard item={item} key={index} />
            ))}
          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="team-footer">

        <div className="footer-container">

          {/* COLUMN 1 */}

          <div className="footer-column footer-first">

            <div className="footer-logo">
              <strong>
                team<span>●</span>
              </strong>
              <small>TELECOM ARMENIA</small>
            </div>

            <div className="footer-socials">
              <a href="#">f</a>
              <a href="#">◎</a>
              <a href="#">▶</a>
            </div>

            <div className="footer-contact">
              <div>
                <span className="footer-icon">♧</span>
                <span>100</span>
              </div>

              <div>
                <span className="footer-icon">✉</span>
                <span>info@telecomarmenia.am</span>
              </div>
            </div>

            <div className="footer-downloads">
              <img
                src="/images/footer-qr.png"
                alt="QR code"
              />

              <div className="download-buttons">
                <a href="#">
                  <img
                    src="/images/app-store.png"
                    alt="App Store"
                  />
                </a>

                <a href="#">
                  <img
                    src="/images/google-play.png"
                    alt="Google Play"
                  />
                </a>
              </div>
            </div>

            <div className="footer-certificates">
              <img src="/images/iso1.png" alt="ISO" />
              <img src="/images/iso2.png" alt="ISO" />
              <img src="/images/iso3.png" alt="ISO" />
            </div>

          </div>

          {/* OTHER FOOTER COLUMNS */}

          {footerColumns.map((column, index) => (
            <div className="footer-column" key={index}>

              <div className="footer-heading-icon">
                {column.icon}
              </div>

              <h3>{column.title}</h3>

              <ul>
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* COPYRIGHT */}

        <div className="footer-bottom">
          © 2026 Տելեկոմ Արմենիա ՓԲԸ: Բոլոր իրավունքները
          պաշտպանված են: Մշակվել է Թիմ Մուլտիշա ՓԲԸ կողմից:
        </div>

      </footer>

    </div>
  );
}

export default Team;
