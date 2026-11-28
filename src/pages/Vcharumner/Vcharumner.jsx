import { Link } from "react-router-dom";
import "./Vcharumner.css";

function Vcharumner() {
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
            <br />
            <main>
                <div className="maindiv">
                    <div className="divglxavorvcharumnerp">
                        <p className="pforall">Գլխավոր</p>
                        <p className="pforall">Վճարումներ</p>
                    </div>
                    <div className="divforh1">
                        <h1>Կատարեք առցանց վճարումներ</h1>
                    </div>
                    <div className="divhamarinput">
                        <p className="pforall"><b>Համար</b></p>
                        <input className="inputhamar" type="text" />
                        <p className="pforall">Կատարեք բջջային և ֆիքսված կապի <br /> կամ ինտերնետի վճարումներ <br /> մուտքագրելով համարը</p>
                    </div>
                    <div className="divgumarinput">
                        <p className="pforall"><b>Գումար</b></p>
                        <input type="text" className="inputhamar" placeholder="ՀՀ դրամ"/>
                        <p className="pforall">Վճարման գումարի <br /> սահմանաչափը`100 - 100.000 դրամ: <br /> Միջնորդավճար չի գանձվում:</p>
                    </div>
                    <div className="divvcharel">
                        <button className="btnvcharel">Վճարել</button>
                    </div>
                    <div className="divfooteriverevitext">
                        <p><b>«Տելեկոմ Արմենիա» ԲԲԸ-ն չի պահում կամ փոխանցում բանկային քարտի տվյալները: Բոլոր <br /> վճարումների անվտանգությունը ապահովվում է PCI DSS միջազգային ստանդարտներով:</b></p>
                    </div>
                </div>
            </main>
            <br /><br /><br />
            <footer>
                <div className="divfooteriverev">
                    <div className="divskzbi1gic">
                        <img src="https://www.telecomarmenia.am/files/icons/1/16511388037707/45x45.png" alt="" />
                        <p className="pforall"><b>Ընկերության մասին</b></p>
                        <p className="pforall">Մեր մասին</p>
                        <p className="pforall">Կապի թանգարան</p>
                        <p className="pforall">Նորություններ</p>
                        <p className="pforall">Աշխատանք Տելեկոմ Արմենիայում</p>
                        <p className="pforall">Արդյունքներ և հաշվետվություններ</p>
                        <p className="pforall">Գործարար Էթիկա և Կոմպլայենս</p>
                        <p className="pforall">Կայուն զարգացում</p>
                        <p className="pforall">Բաժնետերերին</p>
                    </div>
                    <div className="divskzbi2gic">
                        <img src="https://www.telecomarmenia.am/files/icons/1/16511387478667/45x45.png" alt="" />
                        <p className="pforall"><b>Տեղեկատվություն</b></p>
                        <p className="pforall">Ընդհանուր դրույթներ և պայմաններ</p>
                        <p className="pforall">Անվտանգություն</p>
                        <p className="pforall">E-shop պայմաններ</p>
                        <p className="pforall">Ապառիկ վաճառքի պայմաններ</p>
                        <p className="pforall">Վաճառքի և սպասարկման <br /> կենտրոններ</p>
                        <p className="pforall">Օգտակար փաստաթղթեր</p>
                        <p className="pforall">Գործընկերներին և <br /> մատակարարներին</p>
                        <p className="pforall">Գաղտնիության քաղաքականություն</p>
                        <p className="pforall">ՀՀ մարզերի կոդեր</p>
                    </div>
                    <div className="divskzbi3gic">
                        <img src="https://www.telecomarmenia.am/files/icons/1/16511387748123/45x45.png" alt="" />
                        <p className="pforall"><b>Team հավելվածներ</b></p>
                        <p className="pforall">TeamTV</p>
                        <p className="pforall">My Team</p>
                        <p className="pforall">TeamPay</p>
                        <p className="pforall">Team Energy</p>
                    </div>
                </div>
                <div className="divfooterinerqev">
                    <p className="verjinp">© 2026 Տելեկոմ Արմենիա ԲԲԸ։ Բոլոր իրավունքները պաշտպանված են։ Մշակվել է Թիմ Սոլյուշնս ՓԲԸ կողմից։</p>
                </div>
            </footer>
        </>
    )
}

export default Vcharumner;  