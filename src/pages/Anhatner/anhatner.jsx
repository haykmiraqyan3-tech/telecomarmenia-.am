import { Link } from "react-router-dom";
import "./anhatner.css"

const services = [
    {
        title: "Բջջային կապ",
        description: "Ընտրիր քեզ հարմար սակագնային պլանը",
        icon: "📱"
    },
    {
        title: "Ֆիքսված կապ",
        description: "Կայուն և որակյալ կապ քո տանը",
        icon: "☎️"
    },
    {
        title: "Հավելվածներ",
        description: "Օգտվիր Team-ի հավելվածներից",
        icon: "📲"
    },
    {
        title: "Ինտերնետ և TV",
        description: "Արագ ինտերնետ և հետաքրքիր ժամանց",
        icon: "🌐"
    }
];

const news = [
    {
        date: "13 Նոյեմբերի, 2026",
        title: "Team-ի ծառայությունների որակը բարձր է գնահատվել",
        description: "Team Telecom Armenia-ն շարունակում է զարգացնել իր ծառայություններն ու տեխնոլոգիաները։"
    },
    {
        date: "10 Նոյեմբերի, 2026",
        title: "Team-ի նոր հնարավորությունները",
        description: "Նոր նախաձեռնություններ և հետաքրքիր առաջարկներ Team-ի բաժանորդներին։"
    },
    {
        date: "03 Նոյեմբերի, 2026",
        title: "Արդյունավետ գործընկերություն",
        description: "Team-ը շարունակում է իրականացնել նոր նախագծեր։"
    }
];

function Anhatner() {
    return (
        <>
            <header>
                <div className="divforheader">
                    <div className="divskzbi3link">
                        <Link to="/">Անհատներին</Link>
                        <Link to="/Biznes">Բիզնես</Link>
                        <Link to="/E-Shop">E-shop</Link>
                    </div>
                    <div className="divverjinmas">
                        <i className="searchi" class="fa fa-search"></i>
                        <p className="haypteg">Հայ</p>
                        <p className="zutuxixgic">|</p>
                        <p className="ruspteg">Рус</p>
                        <p className="zutuxixgic">|</p>
                        <p className="englandpteg">Eng</p>
                        <i className="useri" class="fa fa-user"></i>
                        <Link to="/AndznakanGrasenyak">Անձնական գրասենյակ</Link>
                    </div>
                </div>
            </header>
            <section>
                <div className="divforsection">
                    <img className="imgforteam" src="https://www.telecomarmenia.am/img/logo-light.svg?v=1" alt="" />
                    <Link to="/Sakagner">Սակագներ</Link>
                    <Link to="/internet">Ինտերնետ</Link>
                    <Link to="/Tsarautyunner">Ծառայություններ</Link>
                    <Link to="/Rouming">Ռոումինգ</Link>
                    <Link to="/Arcanc Xanut">Առցանց խանութ</Link>
                    <Link to="/Arajarkner">Առաջարկներ</Link>
                    <Link to="/Ognutyun">Օգնություն</Link>
                    <Link to="/Vcharumner">Վճարումներ</Link>
                </div>
            </section>
            <main className="page">

                {/* Services */}

                <section className="services">
                    <div className="services-container">

                        {services.map((service, index) => (
                            <div className="service-card" key={index}>
                                <div className="service-icon">
                                    {service.icon}
                                </div>

                                <h2>{service.title}</h2>

                                <p>{service.description}</p>

                                <a href="#">Ավելին →</a>
                            </div>
                        ))}

                    </div>
                </section>


                {/* Main Banner */}

                <section className="main-banner">

                    <div className="banner-content">
                        <span className="banner-small">
                            TEAM TELECOM ARMENIA
                        </span>

                        <h1>
                            Դարձեք Team բաժանորդ
                        </h1>

                        <p>
                            Միացե՛ք մեզ ձեր համարով և օգտվեք
                            Team-ի բոլոր առավելություններից:
                        </p>

                        <button className="banner-button">
                            Միանալ →
                        </button>
                    </div>

                    <div className="banner-decoration">
                        <div className="banner-circle">
                            TEAM
                        </div>
                    </div>

                </section>


                {/* News */}

                <section className="news">

                    <div className="section-heading">
                        <div>
                            <span>TEAM TELECOM ARMENIA</span>
                            <h1>Լրահոս</h1>
                        </div>

                        <a href="#">Տեսնել ավելին →</a>
                    </div>

                    <div className="news-container">

                        {news.map((item, index) => (
                            <article className="news-card" key={index}>

                                <div className={`news-image news-image-${index}`}>
                                    <span>TEAM</span>
                                </div>

                                <div className="news-info">

                                    <span className="news-date">
                                        {item.date}
                                    </span>

                                    <h3>{item.title}</h3>

                                    <p>{item.description}</p>

                                    <a href="#">Կարդալ ավելին →</a>

                                </div>

                            </article>
                        ))}

                    </div>

                </section>


                {/* My Team App */}

                <section className="app-section">

                    <div className="app-content">

                        <span>ՔՈ ՀԵՌԱԽՈՍՈՒՄ</span>

                        <h1>Հավելված My Team</h1>

                        <p>
                            Ներբեռնե՛ք My Team-ը iOS և Android
                            համակարգերի համար։
                        </p>

                        <p>
                            Կատարե՛ք վճարումներ, ստացեք բոնուսներ
                            և օգտվեք այլ հնարավորություններից։
                        </p>

                        <div className="app-buttons">
                            <button>App Store</button>
                            <button>Google Play</button>
                        </div>

                    </div>

                    <div className="phone">
                        <div className="phone-screen">
                            <div className="phone-logo">TEAM</div>
                            <h2>My Team</h2>
                            <div className="phone-circle">📱</div>
                            <p>Կառավարիր քո ծառայությունները</p>
                        </div>
                    </div>

                </section>

            </main>
        </>
    )
}

export default Anhatner;