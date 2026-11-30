
import React, { useEffect, useRef, useState } from "react";
import "./ArcancXanut.css";

const products = [
  { id: 1, name: "iPhone 16 Pro", price: "499 000 ֏", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500" },
  { id: 2, name: "Samsung Galaxy S25", price: "399 000 ֏", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500" },
  { id: 3, name: "iPhone 15", price: "349 000 ֏", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500" },
  { id: 4, name: "Samsung Galaxy A55", price: "179 000 ֏", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500" },
  { id: 5, name: "Xiaomi Redmi Note", price: "119 000 ֏", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
  { id: 6, name: "Wireless Headphones", price: "49 000 ֏", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 7, name: "Smart Watch", price: "69 000 ֏", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 8, name: "Tablet", price: "199 000 ֏", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500" }
];

const slides = [
  { title: "Տեխնոլոգիաներ՝ նոր մակարդակում", subtitle: "Բացահայտիր նոր հնարավորությունները", color: "blue" },
  { title: "Քո նոր սմարթֆոնը սպասում է", subtitle: "Ընտրիր լավագույնը մեզ հետ", color: "purple" },
  { title: "Գնումներ՝ ավելի հեշտ", subtitle: "Լավագույն առաջարկները մեկ վայրում", color: "orange" }
];

const phoneNumbers = [
  "091 111 111",
  "093 222 222",
  "094 333 333",
  "077 444 444",
  "099 555 555",
  "043 666 666"
];

export default function ArcancXanut() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [cart, setCart] = useState([]);
  const [compare, setCompare] = useState([]);
  const [modal, setModal] = useState("");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5200);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message) => setToast(message);

  const changeSlide = (direction) => {
    setSlideIndex((prev) => (prev + direction + slides.length) % slides.length);
  };

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    showToast("Ապրանքը ավելացվեց զամբյուղում");
  };

  const toggleCompare = (product) => {
    setCompare((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product]
    );
  };

  const scrollProducts = (direction) => {
    trackRef.current?.scrollBy({
      left: direction * trackRef.current.clientWidth * 0.8,
      behavior: "smooth"
    });
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="arc-shop">

      <div className="shop-top">
        <div className="shop-container top-inner">
          <span>Telecom Armenia</span>
          <span>Օգնություն և աջակցություն՝ 100</span>
        </div>
      </div>

      <header className="shop-header">
        <div className="shop-container header-inner">
          <a className="shop-logo" href="#shop-home">
            TELECOM<span>ARMENIA</span>
          </a>

          <div className="shop-search">
            <input
              type="search"
              placeholder="Ի՞նչ եք փնտրում..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button onClick={() => setModal("search")}>⌕</button>
          </div>

          <div className="header-actions">
            <button onClick={() => setModal("cart")}>
              🛒 <span>Զամբյուղ</span>
              <b>{cart.length}</b>
            </button>

            <button onClick={() => setModal("compare")}>
              ⇄ <span>Համեմատել</span>
              <b>{compare.length}</b>
            </button>

            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              ☰
            </button>
          </div>
        </div>

        <nav className={`shop-nav ${menuOpen ? "open" : ""}`}>
          <div className="shop-container nav-inner">
            <a href="#shop-home">Գլխավոր</a>
            <a href="#products">Սմարթֆոններ</a>
            <a href="#numbers">Հեռախոսահամարներ</a>
            <a href="#offers">Առաջարկներ</a>
            <a href="#contacts">Կապ մեզ հետ</a>
          </div>
        </nav>
      </header>

      <main id="shop-home">

        <section className="shop-hero">
          <div className="shop-container hero-content">
            <div className="hero-text">
              <span className="hero-label">TELECOM ARMENIA SHOP</span>
              <h1>{slides[slideIndex].title}</h1>
              <p>{slides[slideIndex].subtitle}</p>
              <a href="#products" className="shop-main-btn">
                Գնել հիմա <span>→</span>
              </a>
            </div>

            <div className="hero-visual">
              <div className="hero-circle">
                <span>5G</span>
              </div>
              <div className="hero-phone">📱</div>
            </div>
          </div>

          <button className="hero-arrow prev" onClick={() => changeSlide(-1)}>
            ‹
          </button>
          <button className="hero-arrow next" onClick={() => changeSlide(1)}>
            ›
          </button>

          <div className="hero-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.color}
                className={slideIndex === index ? "active" : ""}
                onClick={() => setSlideIndex(index)}
                aria-label={`Սլայդ ${index + 1}`}
              />
            ))}
          </div>
        </section>

        <section className="shop-benefits">
          <div className="shop-container benefits-grid">
            <div>🚚 <span><b>Արագ առաքում</b><small>Հայաստանի ամբողջ տարածքում</small></span></div>
            <div>🛡️ <span><b>Երաշխիք</b><small>Պաշտոնական երաշխիք</small></span></div>
            <div>💳 <span><b>Հարմար վճարում</b><small>Տարբեր վճարման եղանակներ</small></span></div>
            <div>🎧 <span><b>Աջակցություն</b><small>Միշտ պատրաստ ենք օգնել</small></span></div>
          </div>
        </section>

        <section className="shop-products" id="products">
          <div className="shop-container">
            <div className="section-heading">
              <div>
                <span>ՄԵՐ ՏԵՍԱԿԱՆԻՆ</span>
                <h2>Հանրաճանաչ ապրանքներ</h2>
              </div>

              <div className="product-arrows">
                <button onClick={() => scrollProducts(-1)}>‹</button>
                <button onClick={() => scrollProducts(1)}>›</button>
              </div>
            </div>

            <div className="product-track" ref={trackRef}>
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="product-info">
                    <span className="product-category">TELECOM SHOP</span>
                    <h3>{product.name}</h3>
                    <p className="product-price">{product.price}</p>

                    <label className="compare-check">
                      <input
                        type="checkbox"
                        checked={compare.some((item) => item.id === product.id)}
                        onChange={() => toggleCompare(product)}
                      />
                      Համեմատել
                    </label>

                    <button className="buy" onClick={() => addToCart(product)}>
                      Ավելացնել զամբյուղ
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <p className="empty-message">Ապրանք չի գտնվել։</p>
            )}
          </div>
        </section>

        <section className="shop-numbers" id="numbers">
          <div className="shop-container">
            <div className="section-heading">
              <div>
                <span>ԸՆՏՐԻՐ ՔՈ ՀԱՄԱՐԸ</span>
                <h2>Գեղեցիկ հեռախոսահամարներ</h2>
              </div>
            </div>

            <div className="numbers-grid">
              {phoneNumbers.map((number, index) => (
                <div className="number-card" key={number}>
                  <span>📞</span>
                  <h3>{number}</h3>
                  <p>{index % 2 === 0 ? "Հատուկ համար" : "Գեղեցիկ համար"}</p>
                  <button className="buy" onClick={() => showToast("Համարը ընտրված է։ Մեր մասնագետը կօգնի ձևակերպել պատվերը։")}>
                    Ընտրել համարը
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="shop-offer" id="offers">
          <div className="shop-container offer-inner">
            <div>
              <span>ՀԱՏՈՒԿ ԱՌԱՋԱՐԿ</span>
              <h2>Ավելի շատ հնարավորություններ՝ մեկ վայրում</h2>
              <p>Բացահայտիր մեր խանութի առաջարկները։</p>
              <a href="#products" className="shop-main-btn">Դիտել ապրանքները →</a>
            </div>
            <div className="offer-icon">🎁</div>
          </div>
        </section>

      </main>

      <footer className="shop-footer" id="contacts">
        <div className="shop-container footer-inner">
          <div>
            <a className="shop-logo" href="#shop-home">
              TELECOM<span>ARMENIA</span>
            </a>
            <p>Տեխնոլոգիաներ և կապ՝ մեկ վայրում։</p>
          </div>

          <div>
            <h3>Հղումներ</h3>
            <a href="#products">Ապրանքներ</a>
            <a href="#numbers">Համարներ</a>
            <a href="#offers">Առաջարկներ</a>
          </div>

          <div>
            <h3>Կապ</h3>
            <p>Հեռախոս՝ 100</p>
            <p>Telecom Armenia</p>
          </div>
        </div>
        <div className="copyright">© 2026 Telecom Armenia. Բոլոր իրավունքները պաշտպանված են։</div>
      </footer>

      <button className="chat-launch" onClick={() => setModal("chat")}>
        💬
      </button>

      {modal && (
        <div className="shop-modal" onClick={() => setModal("")}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal("")}>×</button>

            {modal === "cart" && (
              <>
                <h2>Զամբյուղ</h2>
                {cart.length ? (
                  <>
                    {cart.map((item, index) => (
                      <div className="modal-product" key={`${item.id}-${index}`}>
                        <span>{item.name}</span>
                        <b>{item.price}</b>
                      </div>
                    ))}
                    <button className="buy" onClick={() => showToast("Շնորհակալություն։ Ձեր պատվերը կընդունվի։")}>
                      Շարունակել գնումները
                    </button>
                  </>
                ) : <p>Ձեր զամբյուղը դեռ դատարկ է։</p>}
              </>
            )}

            {modal === "compare" && (
              <>
                <h2>Համեմատություն</h2>
                {compare.length ? compare.map((item) => (
                  <div className="modal-product" key={item.id}>
                    <span>{item.name}</span>
                    <b>{item.price}</b>
                  </div>
                )) : <p>Համեմատության ցանկը դատարկ է։</p>}
              </>
            )}

            {modal === "search" && (
              <>
                <h2>Որոնում</h2>
                <input
                  className="modal-input"
                  type="search"
                  placeholder="Ի՞նչ եք փնտրում..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <p>Գտիր սմարթֆոններ և սարքավորումներ։</p>
                <button className="buy" onClick={() => { setModal(""); document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" }); }}>
                  Որոնել
                </button>
              </>
            )}

            {modal === "chat" && (
              <>
                <h2>Բարև։ Ինչո՞վ կարող ենք օգնել։</h2>
                <p>Գրիր քո հարցը, և մեր օնլայն խորհրդատուն կօգնի քեզ։</p>
                <input className="modal-input" placeholder="Գրիր հաղորդագրություն..." />
                <button className="buy" onClick={() => { setModal(""); showToast("Շնորհակալություն հաղորդագրության համար։"); }}>
                  Ուղարկել
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {toast && <div className="shop-toast">{toast}</div>}

    </div>
  );
}
