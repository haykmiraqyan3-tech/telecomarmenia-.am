import React, { useState } from 'react';
import './biznes.css';
import {
    Search, User, ChevronDown, ChevronRight, Phone, Mail,
    Smartphone, Wifi, Cloud, ShieldCheck, Server, Globe,
    ArrowRight, CheckCircle2, Building2, Headphones, Menu, X
} from 'lucide-react';

export default function Biznes() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [formData, setFormData] = useState({
        company: '',
        name: '',
        phone: '',
        service: 'Բջջային կապ'
    });
    const [submitted, setSubmitted] = useState(false);

    const heroSlides = [
        {
            tag: 'ԲԻԶՆԵՍ ԼՈՒԾՈՒՄՆԵՐ',
            title: 'Հուսալի կապ և թվային լուծումներ Ձեր բիզնեսի աճի համար',
            desc: 'Անսահմանափակ զանգեր, գերարագ ինտերնետ և ամպային տեխնոլոգիաներ՝ հարմարեցված ցանկացած մասշտաբի ընկերության կարիքներին։',
            btnText: 'Միանալ հիմա',
            slideClass: 'slide-bg-1'
        },
        {
            tag: 'ԱՄՊԱՅԻՆ ՏԵԽՆՈԼՈԳԻԱՆԵՐ',
            title: 'Վիրտուալ ԱՀԿ և ամպային սերվերներ առանց հավելյալ ծախսերի',
            desc: 'Կառավարեք Ձեր բիզնեսի զանգերը և տվյալները աշխարհի ցանկացած կետից՝ 24/7 տեխնիկական աջակցությամբ։',
            btnText: 'Իմանալ ավելին',
            slideClass: 'slide-bg-2'
        }
    ];

    const services = [
        {
            icon: <Smartphone size={30} color="#E30613" />,
            title: 'Բջջային կապ բիզնեսի համար',
            desc: 'Կորպորատիվ սակագնային փաթեթներ, անսահմանափակ ներցանցային զանգեր և մեծ ծավալի գերարագ ինտերնետ։',
            badge: 'Պոպուլյար'
        },
        {
            icon: <Wifi size={30} color="#01415F" />,
            title: 'Ֆիքսված ինտերնետ և Wi-Fi',
            desc: 'Երաշխավորված արագությամբ օպտիկամանրաթելային ինտերնետ գրասենյակների և խոշոր ձեռնարկությունների համար։',
            badge: null
        },
        {
            icon: <Phone size={30} color="#01415F" />,
            title: 'Վիրտուալ ԱՀԿ (IP Հեռախոսակապ)',
            desc: 'Մեկ միասնական բազմալիք հեռախոսահամար, զանգերի ձայնագրում և CRM համակարգերի հետ ինտեգրում։',
            badge: 'Նոր'
        },
        {
            icon: <Cloud size={30} color="#01415F" />,
            title: 'Ամպային լուծումներ (Cloud)',
            desc: 'Վիրտուալ սերվերների վարձակալություն, տվյալների պահուստավորում և անվտանգ հոսթինգ Հայաստանում։',
            badge: null
        },
        {
            icon: <ShieldCheck size={30} color="#01415F" />,
            title: 'Կիբերանվտանգություն',
            desc: 'DDoS հարձակումներից պաշտպանություն, կորպորատիվ ցանցերի անվտանգություն և մոնիթորինգ։',
            badge: null
        },
        {
            icon: <Globe size={30} color="#01415F" />,
            title: 'M2M և IoT լուծումներ',
            desc: 'Սարքավորումների հեռակառավարում, GPS մոնիթորինգ և բանկային տերմինալների անխափան կապ։',
            badge: null
        }
    ];

    const tariffs = [
        {
            name: 'Բիզնես Ստարտ',
            price: '3 500',
            internet: '15 ԳԲ',
            minutes: '500 րոպե',
            onNet: 'Անսահմանափակ',
            sms: '500 SMS',
            highlight: false
        },
        {
            name: 'Բիզնես Պրո',
            price: '6 500',
            internet: '40 ԳԲ',
            minutes: '1 500 րոպե',
            onNet: 'Անսահմանափակ',
            sms: '1000 SMS',
            highlight: true
        },
        {
            name: 'Բիզնես Անսահմանափակ',
            price: '12 000',
            internet: 'Անսահմանափակ',
            minutes: '3 000 րոպե',
            onNet: 'Անսահմանափակ',
            sms: 'Անսահմանափակ',
            highlight: false
        }
    ];

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <div className="biznes-page">
            {/* 1. TOP UTILITY BAR */}
            <div className="top-bar">
                <div className="container top-bar-inner">
                    <div className="top-links">
                        <a href="#b2c" className="top-link">Անհատներին</a>
                        <a href="#b2b" className="top-link active">Բիզնեսին</a>
                        <a href="#eshop" className="top-link hide-mobile">E-shop</a>
                    </div>

                    <div className="top-right">
                        <a href="tel:0674" className="support-phone">
                            <Phone size={14} color="#E30613" />
                            <span>Կորպորատիվ սպասարկում՝ <strong>0674</strong></span>
                        </a>
                        <div className="lang-switcher">
                            <span className="lang active">ՀԱՅ</span>
                            <span className="lang">РУС</span>
                            <span className="lang">ENG</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. MAIN HEADER */}
            <header className="main-header">
                <div className="container header-inner">
                    <div className="header-left">
                        <a href="#top" className="logo">
                            <div className="logo-box">
                                <span className="logo-letter">T</span>
                                <span className="logo-accent"></span>
                            </div>
                            <div className="logo-text">
                                <span className="logo-title">Team</span>
                                <span className="logo-sub">Telecom Armenia</span>
                            </div>
                        </a>

                        <nav className="desktop-nav">
                            <a href="#mobile" className="nav-item">Բջջային կապ <ChevronDown size={15} /></a>
                            <a href="#internet" className="nav-item">Ինտերնետ և հեռախոսակապ <ChevronDown size={15} /></a>
                            <a href="#solutions" className="nav-item">Բիզնես լուծումներ <ChevronDown size={15} /></a>
                            <a href="#roaming" className="nav-item">Ռոումինգ</a>
                            <a href="#offers" className="nav-item">Հատուկ առաջարկներ</a>
                        </nav>
                    </div>

                    <div className="header-actions">
                        <button className="icon-btn" aria-label="Որոնում">
                            <Search size={20} />
                        </button>
                        <a href="#contact" className="cabinet-btn">
                            <User size={16} />
                            <span>Անձնական գրասենյակ</span>
                        </a>
                        <button
                            className="mobile-menu-btn"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Մենյու"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div className="mobile-dropdown">
                        <a href="#mobile" onClick={() => setMobileMenuOpen(false)}>Բջջային կապ</a>
                        <a href="#internet" onClick={() => setMobileMenuOpen(false)}>Ինտերնետ և հեռախոսակապ</a>
                        <a href="#solutions" onClick={() => setMobileMenuOpen(false)}>Բիզնես լուծումներ</a>
                        <a href="#roaming" onClick={() => setMobileMenuOpen(false)}>Ռոումինգ</a>
                        <a href="#contact" className="mobile-cta" onClick={() => setMobileMenuOpen(false)}>
                            Դառնալ բաժանորդ
                        </a>
                    </div>
                )}
            </header>

            {/* 3. HERO BANNER */}
            <section className={`hero-section ${heroSlides[activeSlide].slideClass}`}>
                <div className="hero-glow-1"></div>
                <div className="hero-glow-2"></div>

                <div className="container hero-container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <span className="hero-tag">{heroSlides[activeSlide].tag}</span>
                            <h1 className="hero-title">{heroSlides[activeSlide].title}</h1>
                            <p className="hero-desc">{heroSlides[activeSlide].desc}</p>
                            <div className="hero-buttons">
                                <a href="#contact" className="btn-primary">
                                    <span>{heroSlides[activeSlide].btnText}</span>
                                    <ArrowRight size={16} />
                                </a>
                                <a href="#solutions" className="btn-secondary">
                                    Բոլոր ծառայությունները
                                </a>
                            </div>
                        </div>

                        <div className="hero-card-wrapper">
                            <div className="hero-glass-card">
                                <div className="glass-card-header">
                                    <div className="glass-card-brand">
                                        <div className="glass-icon-box">
                                            <Building2 size={22} color="#fff" />
                                        </div>
                                        <div>
                                            <p className="glass-title">Team Business</p>
                                            <p className="glass-sub">24/7 Անհատական մենեջեր</p>
                                        </div>
                                    </div>
                                    <span className="uptime-badge">99.9% Uptime</span>
                                </div>

                                <div className="glass-stats">
                                    <div className="stat-box">
                                        <p className="stat-num">25G+</p>
                                        <p className="stat-label">Օպտիկամանրաթելային ցանց</p>
                                    </div>
                                    <div className="stat-box">
                                        <p className="stat-num">10 000+</p>
                                        <p className="stat-label">Կորպորատիվ գործընկերներ</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="slider-dots">
                        {heroSlides.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveSlide(idx)}
                                className={`dot ${activeSlide === idx ? 'active' : ''}`}
                                aria-label={`Սլայդ ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. QUICK ACTION BAR */}
            <section className="container quick-bar-wrapper">
                <div className="quick-bar">
                    <a href="#contact" className="quick-item">
                        <div className="quick-icon">
                            <Smartphone size={20} color="#E30613" />
                        </div>
                        <div>
                            <h3>Դառնալ կորպորատիվ բաժանորդ</h3>
                            <p>Համարի պահպանմամբ (MNP)</p>
                        </div>
                    </a>

                    <a href="#contact" className="quick-item">
                        <div className="quick-icon">
                            <Server size={20} color="#01415F" />
                        </div>
                        <div>
                            <h3>Օնլայն վճարում</h3>
                            <p>Հաշվի արագ համալրում</p>
                        </div>
                    </a>

                    <a href="#mobile" className="quick-item">
                        <div className="quick-icon">
                            <Building2 size={20} color="#01415F" />
                        </div>
                        <div>
                            <h3>Բիզնես սակագներ</h3>
                            <p>Ընտրել լավագույն փաթեթը</p>
                        </div>
                    </a>

                    <a href="#contact" className="quick-item">
                        <div className="quick-icon">
                            <Headphones size={20} color="#01415F" />
                        </div>
                        <div>
                            <h3>Աջակցություն 24/7</h3>
                            <p>Անհատական խորհրդատվություն</p>
                        </div>
                    </a>
                </div>
            </section>

            {/* 5. B2B SERVICES GRID */}
            <section id="solutions" className="container section-padding">
                <div className="section-header-row">
                    <div>
                        <span className="section-eyebrow">Թվային էկոհամակարգ</span>
                        <h2 className="section-title">Ծառայություններ Ձեր բիզնեսի համար</h2>
                    </div>
                    <a href="#contact" className="section-more-link">
                        Ստանալ անհատական առաջարկ <ChevronRight size={16} />
                    </a>
                </div>

                <div className="services-grid">
                    {services.map((service, idx) => (
                        <div key={idx} className="service-card">
                            <div>
                                <div className="service-card-top">
                                    <div className="service-icon-box">{service.icon}</div>
                                    {service.badge && <span className="service-badge">{service.badge}</span>}
                                </div>
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-desc">{service.desc}</p>
                            </div>
                            <div className="service-footer">
                                <a href="#contact" className="service-link">
                                    Մանրամասն <ChevronRight size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 6. CORPORATE TARIFFS */}
            <section id="mobile" className="tariffs-section">
                <div className="container">
                    <div className="section-header-center">
                        <span className="section-eyebrow">Բջջային կապ</span>
                        <h2 className="section-title">Կորպորատիվ սակագնային փաթեթներ</h2>
                        <p className="section-subtitle">
                            Ճկուն պայմաններ՝ հարմարեցված փոքր, միջին և խոշոր ձեռնարկությունների աշխատակիցների համար
                        </p>
                    </div>

                    <div className="tariffs-grid">
                        {tariffs.map((tariff, idx) => (
                            <div key={idx} className={`tariff-card ${tariff.highlight ? 'highlighted' : ''}`}>
                                <div className="tariff-top">
                                    <h3 className="tariff-name">{tariff.name}</h3>
                                    {tariff.highlight && <span className="tariff-popular-badge">Լավագույն ընտրություն</span>}
                                </div>

                                <div className="tariff-price-box">
                                    <span className="tariff-price">{tariff.price}</span>
                                    <span className="tariff-currency">֏ / ամիս</span>
                                </div>

                                <ul className="tariff-features">
                                    <li>
                                        <CheckCircle2 size={17} color={tariff.highlight ? '#E30613' : '#01415F'} />
                                        <span>Ինտերնետ՝ <strong>{tariff.internet}</strong></span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={17} color={tariff.highlight ? '#E30613' : '#01415F'} />
                                        <span>Զանգեր ՀՀ բոլոր ցանցեր՝ <strong>{tariff.minutes}</strong></span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={17} color={tariff.highlight ? '#E30613' : '#01415F'} />
                                        <span>Team ցանցի ներսում՝ <strong>{tariff.onNet}</strong></span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={17} color={tariff.highlight ? '#E30613' : '#01415F'} />
                                        <span>SMS փաթեթ՝ <strong>{tariff.sms}</strong></span>
                                    </li>
                                </ul>

                                <a href="#contact" className="tariff-btn">
                                    Միանալ փաթեթին
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. CONTACT FORM */}
            <section id="contact" className="container section-padding">
                <div className="contact-box">
                    <div className="contact-info">
                        <div>
                            <span className="section-eyebrow">Հետադարձ կապ</span>
                            <h2 className="contact-title">Պատվիրեք անհատական խորհրդատվություն</h2>
                            <p className="contact-desc">
                                Թողեք Ձեր կոնտակտային տվյալները, և մեր կորպորատիվ վաճառքի մասնագետը կկապվի Ձեզ հետ՝ առաջարկելով Ձեր բիզնեսին համապատասխան լավագույն լուծումը։
                            </p>
                        </div>

                        <div className="contact-details">
                            <div className="contact-detail-item">
                                <Phone size={20} color="#E30613" />
                                <span>Կորպորատիվ բաժին՝ <strong>0674</strong> կամ <strong>+374 10 700 700</strong></span>
                            </div>
                            <div className="contact-detail-item">
                                <Mail size={20} color="#E30613" />
                                <span>b2b@telecomarmenia.am</span>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-side">
                        {submitted ? (
                            <div className="form-success">
                                <div className="success-icon">
                                    <CheckCircle2 size={36} />
                                </div>
                                <h3>Ձեր հայտը հաջողությամբ ուղարկվել է</h3>
                                <p>Շնորհակալություն։ Մեր մասնագետը շուտով կապ կհաստատի Ձեզ հետ նշված հեռախոսահամարով։</p>
                            </div>
                        ) : (
                            <form onSubmit={handleFormSubmit} className="lead-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Կազմակերպության անվանում *</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Օրինակ՝ ԱԲԳ ՍՊԸ"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Կոնտակտային անձ *</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Անուն Ազգանուն"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Հեռախոսահամար *</label>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="+374 (__) __-__-__"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Հետաքրքրող ծառայություն</label>
                                        <select
                                            value={formData.service}
                                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        >
                                            <option>Բջջային կապ</option>
                                            <option>Ֆիքսված ինտերնետ</option>
                                            <option>Վիրտուալ ԱՀԿ</option>
                                            <option>Ամպային լուծումներ (Cloud)</option>
                                            <option>Այլ բիզնես լուծում</option>
                                        </select>
                                    </div>
                                </div>

                                <button type="submit" className="submit-btn">
                                    Ուղարկել հայտը
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* 8. FOOTER */}
            <footer className="main-footer">
                <div className="container">
                    <div className="footer-grid">
                        <div>
                            <h4>Բիզնեսին</h4>
                            <ul>
                                <li><a href="#mobile">Բջջային կապ</a></li>
                                <li><a href="#internet">Ֆիքսված ինտերնետ</a></li>
                                <li><a href="#solutions">Վիրտուալ ԱՀԿ</a></li>
                                <li><a href="#solutions">Ամպային սերվերներ</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4>Ընկերության մասին</h4>
                            <ul>
                                <li><a href="#about">Մեր մասին</a></li>
                                <li><a href="#news">Նորություններ</a></li>
                                <li><a href="#procurement">Գնումներ</a></li>
                                <li><a href="#careers">Աշխատանք Team-ում</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4>Օգտակար</h4>
                            <ul>
                                <li><a href="#centers">Վաճառքի և սպասարկման կենտրոններ</a></li>
                                <li><a href="#coverage">Ծածկույթ</a></li>
                                <li><a href="#security">Անվտանգություն</a></li>
                                <li><a href="#docs">Փաստաթղթեր և պայմանագրեր</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4>Հավելված My Team</h4>
                            <p className="footer-app-desc">
                                Կառավարեք Ձեր ծառայությունները և ստուգեք հաշվեկշիռը անմիջապես սմարթֆոնից։
                            </p>
                            <div className="app-badges">
                                <span className="app-badge">App Store</span>
                                <span className="app-badge">Google Play</span>
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>© {new Date().getFullYear()} «Տելեկոմ Արմենիա» ԲԲԸ։ Բոլոր իրավունքները պաշտպանված են։</p>
                        <p>Ազատության պող. 24/1, Երևան, Հայաստան</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}