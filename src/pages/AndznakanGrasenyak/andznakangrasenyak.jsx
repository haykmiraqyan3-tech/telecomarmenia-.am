// function AndznakanGrasenyak(){
//     return(
//         <h1>AndznakanGrasenyak</h1>
//     )
// }

// export default AndznakanGrasenyak;



import React, { useState } from "react";
import "./andznakangrasenyak.css";

function AndznakanGrasenyak() {
  const [activeTab, setActiveTab] = useState("phone");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!phone || !password) {
      alert("Խնդրում ենք լրացնել բոլոր դաշտերը");
      return;
    }

    alert("Մուտքի տվյալները լրացված են");
  }

  return (
    <div className="account-page">

      {/* LEFT SIDE */}
      <div className="login-side">

        <div className="team-logo">
          <div className="logo-main">
            team<span className="logo-dot"></span>
            <sup>TM</sup>
          </div>
          <div className="logo-sub">
            TELECOM ARMENIA
          </div>
        </div>

        <div className="main-tabs">
          <button
            className={activeTab === "phone" ? "active" : ""}
            onClick={() => setActiveTab("phone")}
          >
            Անհատներին
          </button>

          <button
            className={activeTab === "business" ? "active" : ""}
            onClick={() => setActiveTab("business")}
          >
            Բիզնես
          </button>
        </div>

        <div className="login-card">

          <div className="card-tabs">
            <button className="selected">
              Հեռախոսահամար
            </button>

            <button>
              Էլ. հասցե
            </button>
          </div>

          <form onSubmit={handleLogin}>

            <div className="input-group">
              <label>Օգտանուն</label>

              <div className="phone-input">
                <span>+374</span>

                <input
                  type="tel"
                  placeholder="Մուտքագրեք ձեր օգտանունը"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="input-group">
              <label>Գաղտնաբառ</label>

              <div className="password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Մուտքագրեք գաղտնաբառը"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "◉" : "◉"}
                </button>
              </div>
            </div>

            <button type="submit" className="login-button">
              Մուտք
            </button>

            <a href="#" className="forgot-password">
              Մոռացե՞լ եք գաղտնաբառը
            </a>

            <button type="button" className="register-button">
              Գրանցում
            </button>

          </form>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="banner-side">

        <div className="banner-overlay">

          <h1>
            ԱՆՁՆԱԿԱՆ
            <br />
            ԳՐԱՍԵՆՅԱԿ
          </h1>

          <div className="download-buttons">

            <a
              href="https://apps.apple.com/am/app/my-team-am/id886204055"
              target="_blank"
              rel="noreferrer"
              className="store-button"
            >
              <span className="store-icon">●</span>
              <span>
                <small>Download on the</small>
                <strong>App Store</strong>
              </span>
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=am.beeline.odp"
              target="_blank"
              rel="noreferrer"
              className="store-button"
            >
              <span className="play-icon">▶</span>
              <span>
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </span>
            </a>

          </div>

          <div className="phone-mockup">
            <div className="phone-top"></div>
            <div className="phone-header">
              team
            </div>

            <div className="phone-content">
              <h3>Գլխավոր էջ</h3>
              <p>Ձեր հաշիվը</p>
              <h2>1000 ֏</h2>
              <div className="phone-line"></div>
              <p>Ծառայություններ</p>
              <div className="phone-line"></div>
              <p>Փաթեթներ</p>
              <div className="phone-line"></div>
              <p>Վճարումներ</p>
            </div>
          </div>

        </div>

        <footer className="banner-footer">

          <div className="social-icons">
            <a href="https://www.facebook.com/telecomarmenia/">f</a>
            <a href="https://www.instagram.com/telecom_armenia/">◎</a>
            <a href="https://www.youtube.com/">▶</a>
            <a href="https://twitter.com/">♥</a>
          </div>

          <span>Team © 2026.</span>

        </footer>

      </div>

    </div>
  );
}

export default AndznakanGrasenyak;
