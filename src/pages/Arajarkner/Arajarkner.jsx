
import "./Arajarkner.css";

function Arajarkner() {
    const benefits = [
        { icon: "📞", title: "Րոպեներ", desc: "Օգտագործեք կուտակած միավորները խոսելու համար" },
        { icon: "🌐", title: "Ինտերնետ", desc: "Փոխանակեք միավորները ինտերնետ փաթեթներով" },
        { icon: "⭐", title: "Գեղեցիկ համարներ", desc: "Ընտրեք Ձեզ դուր եկած համարը" },
        { icon: "🎁", title: "Պրոմոկոդեր", desc: "Ստացեք հատուկ առաջարկներ գործընկերներից" }
    ];

    const questions = [
        "Ի՞նչ է Team Բոնուս ծրագիրը",
        "Ինչպե՞ս կարող եմ կուտակել միավորներ",
        "Ինչպե՞ս կարող եմ օգտագործել իմ միավորները",
        "Ո՞վ կարող է օգտվել Team Բոնուսից"
    ];

    return (
        <div className="teamBonus">

            <header className="tb-header">
                <div className="tb-header-top">
                    <div className="tb-container tb-top-content">
                        <div className="tb-logo">
                            <span>team</span>
                        </div>

                        <div className="tb-top-links">
                            <a href="#">Անհատներին</a>
                            <a href="#">Բիզնես</a>
                            <a href="#">E-shop</a>
                            <a href="#">Հայ</a>
                            <a href="#">Рус</a>
                            <a href="#">Eng</a>
                        </div>
                    </div>
                </div>

                <div className="tb-container tb-navigation">
                    <nav>
                        <a href="#">Սակագներ</a>
                        <a href="#">Ինտերնետ</a>
                        <a href="#">Ծառայություններ</a>
                        <a href="#">Ռոումինգ</a>
                        <a href="#">Առցանց խանութ</a>
                        <a href="#" className="tb-active">Առաջարկներ</a>
                        <a href="#">Օգնություն</a>
                    </nav>

                    <button className="tb-account">
                        Անձնական գրասենյակ
                    </button>
                </div>
            </header>

            <main>

                <section className="tb-hero">
                    <div className="tb-container tb-hero-content">
                        <div className="tb-hero-text">
                            <span className="tb-label">TEAM BONUS</span>
                            <h1>
                                Կուտակե՛ք
                                <br />
                                միավորներ և
                                <br />
                                ստացե՛ք ավելին
                            </h1>

                            <p>
                                Օգտվե՛ք Team ծառայություններից,
                                կուտակե՛ք բոնուսային միավորներ
                                և փոխանակե՛ք դրանք բազմաթիվ
                                հետաքրքիր առաջարկներով։
                            </p>

                            <a href="#join" className="tb-button">
                                Իմանալ ավելին
                                <span>→</span>
                            </a>
                        </div>

                        <div className="tb-hero-visual">
                            <div className="tb-circle tb-circle-one"></div>
                            <div className="tb-circle tb-circle-two"></div>

                            <div className="tb-bonus-card">
                                <div className="tb-card-logo">team</div>
                                <div className="tb-card-star">★</div>
                                <h2>TEAM</h2>
                                <h3>BONUS</h3>
                                <p>Քո բոնուսները՝ քո հնարավորությունները</p>
                                <div className="tb-card-number">+1000</div>
                            </div>

                            <div className="tb-floating tb-floating-one">★</div>
                            <div className="tb-floating tb-floating-two">+</div>
                            <div className="tb-floating tb-floating-three">✦</div>
                        </div>
                    </div>
                </section>

                <section className="tb-about tb-container">
                    <div className="tb-section-heading">
                        <span>TEAM BONUS</span>
                        <h2>Ի՞նչ է «Team Բոնուս»-ը</h2>
                    </div>

                    <p className="tb-about-description">
                        «Team Բոնուս»-ը խրախուսական ծրագիր է, որը
                        հնարավորություն է տալիս կուտակել բոնուսային
                        միավորներ կատարված ծախսերի դիմաց և փոխանակել
                        մի շարք ծառայություններով։
                    </p>
                </section>

                <section className="tb-benefits">
                    <div className="tb-container">
                        <div className="tb-section-heading">
                            <span>ՔՈ ՄԻԱՎՈՐՆԵՐԸ</span>
                            <h2>Ի՞նչ կարող ես ստանալ</h2>
                            <p>
                                Օգտագործի՛ր կուտակած միավորներդ
                                և բացահայտի՛ր նոր հնարավորություններ։
                            </p>
                        </div>

                        <div className="tb-benefits-grid">
                            {benefits.map((item, index) => (
                                <div className="tb-benefit-card" key={index}>
                                    <div className="tb-benefit-icon">
                                        {item.icon}
                                    </div>

                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>

                                    <a href="#join">
                                        Ավելին <span>→</span>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="tb-roaming">
                    <div className="tb-container tb-roaming-content">
                        <div className="tb-roaming-text">
                            <span className="tb-label">ՀԱՏՈՒԿ ԱՌԱՋԱՐԿ</span>
                            <h2>
                                Ճամփորդի՛ր
                                <br />
                                Team Բոնուսի հետ
                            </h2>

                            <p>
                                Կուտակե՛ք բոնուսային միավորներ և
                                դարձրե՛ք Ձեր ճամփորդությունները
                                առավել հեշտ։
                            </p>

                            <div className="tb-roaming-price">
                                <strong>1 ԳԲ</strong>
                                <span>12 000 միավոր + 100 դրամ</span>
                            </div>

                            <a href="#" className="tb-button">
                                Ավելին <span>→</span>
                            </a>
                        </div>

                        <div className="tb-roaming-visual">
                            <div className="tb-globe">🌍</div>
                            <div className="tb-plane">✈</div>
                            <div className="tb-roaming-circle"></div>
                            <div className="tb-gb">1 GB</div>
                        </div>
                    </div>
                </section>

                <section className="tb-mobi tb-container">
                    <div className="tb-mobi-visual">
                        <div className="tb-game-card">
                            <span>🎮</span>
                            <h2>MOBI</h2>
                            <h3>BATTLE</h3>
                            <p>GAME ON!</p>
                        </div>
                    </div>

                    <div className="tb-mobi-text">
                        <span className="tb-label">ԳՈՐԾԸՆԿԵՐՆԵՐԻ ԱՌԱՋԱՐԿՆԵՐ</span>
                        <h2>MobiBattle պրոմոկոդեր</h2>

                        <p>
                            Ակտիվացրե՛ք MobiBattle-ի 7 օրյա անվճար
                            բաժանորդագրության պրոմոկոդը՝ 1000 Team
                            Բոնուս միավորի դիմաց։
                        </p>

                        <a href="https://www.telecomarmenia.am/hy/mobibattle"
                           className="tb-button">
                            Ավելին <span>→</span>
                        </a>
                    </div>
                </section>

                <section className="tb-faq">
                    <div className="tb-container">
                        <div className="tb-section-heading">
                            <span>ՕԳՏԱԿԱՐ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ</span>
                            <h2>Հաճախ տրվող հարցեր</h2>
                        </div>

                        <div className="tb-faq-list">
                            {questions.map((question, index) => (
                                <details className="tb-faq-item" key={index}>
                                    <summary>
                                        {question}
                                        <span>+</span>
                                    </summary>

                                    <p>
                                        Team Բոնուսի մասին մանրամասն
                                        տեղեկությունների համար կարող եք
                                        այցելել Team Armenia-ի պաշտոնական
                                        կայք։
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="tb-join" id="join">
                    <div className="tb-container tb-join-content">
                        <div>
                            <span>TEAM BONUS</span>
                            <h2>Հետաքրքրվա՞ծ ես</h2>
                            <p>Սկսի՛ր կուտակել միավորներ հենց հիմա։</p>
                        </div>

                        <a
                            href="https://www.telecomarmenia.am/hy/team-bonus"
                            className="tb-join-button"
                        >
                            Միանալ <span>→</span>
                        </a>
                    </div>
                </section>

            </main>

            <footer className="tb-footer">
                <div className="tb-container">
                    <div className="tb-footer-top">
                        <div className="tb-footer-logo">team</div>
                        <p>Կապի՛ր քո աշխարհը Team-ի հետ</p>
                    </div>

                    <div className="tb-footer-links">
                        <div>
                            <h3>Ընկերության մասին</h3>
                            <a href="#">Մեր մասին</a>
                            <a href="#">Նորություններ</a>
                            <a href="#">Աշխատանք Team-ում</a>
                        </div>

                        <div>
                            <h3>Տեղեկատվություն</h3>
                            <a href="#">Ընդհանուր դրույթներ</a>
                            <a href="#">Անվտանգություն</a>
                            <a href="#">Գաղտնիության քաղաքականություն</a>
                        </div>

                        <div>
                            <h3>Team հավելվածներ</h3>
                            <a href="#">TeamTV</a>
                            <a href="#">My Team</a>
                            <a href="#">TeamPay</a>
                        </div>
                    </div>

                    <div className="tb-footer-bottom">
                        © 2026 Տելեկոմ Արմենիա ԲԲԸ։ Բոլոր իրավունքները պաշտպանված են։
                    </div>
                </div>
            </footer>

        </div>
    );
}

export default Arajarkner;
