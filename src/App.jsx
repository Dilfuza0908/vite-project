
import { useMemo, useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "iPhone 15 Pro Max", price: 14500000, oldPrice: 16000000, category: "Telefonlar", image: "https://images.unsplash.com/photo-1696446702183-cbd13d4f4b3e?w=500", discount: 10 },
  { id: 2, name: "MacBook Air M3", price: 12500000, oldPrice: 14000000, category: "Kompyuterlar", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", discount: 11 },
  { id: 3, name: "AirPods Pro", price: 2300000, oldPrice: 2800000, category: "Aksessuarlar", image: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500", discount: 18 },
  { id: 4, name: "Nike Air Max", price: 1250000, oldPrice: 1500000, category: "Kiyimlar", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", discount: 17 },
  { id: 5, name: "Samsung Galaxy S24", price: 9800000, oldPrice: 11000000, category: "Telefonlar", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500", discount: 11 },
  { id: 6, name: "Smart Watch", price: 850000, oldPrice: 1100000, category: "Aksessuarlar", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", discount: 23 },
  { id: 7, name: "Gaming Laptop", price: 15500000, oldPrice: 18000000, category: "Kompyuterlar", image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500", discount: 14 },
  { id: 8, name: "Sport krossovka", price: 650000, oldPrice: 850000, category: "Kiyimlar", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", discount: 24 },
];

const categories = [
  { name: "Barchasi", icon: "🏪" },
  { name: "Telefonlar", icon: "📱" },
  { name: "Kompyuterlar", icon: "💻" },
  { name: "Aksessuarlar", icon: "🎧" },
  { name: "Kiyimlar", icon: "👕" },
];

const money = (n) => new Intl.NumberFormat("uz-UZ").format(n) + " so'm";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Barchasi");
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      (category === "Barchasi" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [category, search]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div className="app">
      <div className="topbar">
        🚀 MarketUz — xarid qilish endi yanada oson!
        <span>Yetkazib berish bepul — 500 000 so'mdan boshlab</span>
      </div>

      <header className="header">
        <a className="logo" href="#">Market<span>Uz</span> 🛍️</a>

        <div className="search">
          <input
            placeholder="Mahsulotlarni qidiring..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>🔍</button>
        </div>

        <div className="header-actions">
          <button onClick={() => setShowCart(!showCart)}>
            🛒 Savatcha <b>{totalCount}</b>
          </button>
          <span>❤️ {favorites.length}</span>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-tag">🔥 KATTA CHEGIRMALAR</span>
            <h1>Orzu qilgan narsangni <span>hoziroq xarid qil!</span></h1>
            <p>Eng yaxshi mahsulotlar, hamyonbop narxlar va tezkor yetkazib berish — barchasi bir joyda.</p>
            <a href="#products" className="hero-button">Xarid qilish →</a>
          </div>
          <div className="hero-emoji">🛍️</div>
          <div className="hero-circle"></div>
        </section>

        <section className="categories">
          <h2>🧩 Kategoriyalar</h2>
          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item.name}
                className={category === item.name ? "category active" : "category"}
                onClick={() => setCategory(item.name)}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            ))}
          </div>
        </section>

        <section id="products" className="products-section">
          <div className="section-title">
            <div>
              <h2>🔥 Mashhur mahsulotlar</h2>
              <p>Eng ko'p xarid qilinayotgan mahsulotlar</p>
            </div>
            <span>{filteredProducts.length} ta mahsulot</span>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="discount">-{product.discount}%</span>
                  <button
                    className="favorite"
                    onClick={() => toggleFavorite(product.id)}
                  >
                    {favorites.includes(product.id) ? "❤️" : "🤍"}
                  </button>
                </div>
                <div className="product-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <div className="stars">⭐ ⭐ ⭐ ⭐ ⭐</div>
                  <p className="old-price">{money(product.oldPrice)}</p>
                  <div className="price-row">
                    <strong>{money(product.price)}</strong>
                    <button onClick={() => addToCart(product)}>+</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty">😔 Mahsulot topilmadi!</div>
          )}
        </section>

        <section className="advantages">
          <div>🚚 <b>Tez yetkazish</b><small>Buyurtmangiz eshigingizgacha</small></div>
          <div>🔒 <b>Xavfsiz to'lov</b><small>Ishonchli xarid</small></div>
          <div>💯 <b>Sifat kafolati</b><small>Eng yaxshi mahsulotlar</small></div>
          <div>🎁 <b>Bonuslar</b><small>Doimiy chegirmalar</small></div>
        </section>
      </main>

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-heading">
              <h2>🛒 Savatcham</h2>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>
            {cart.length === 0 ? (
              <p className="empty">Savatchangiz hozircha bo'sh 😔</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <b>{item.name}</b>
                      <p>{item.quantity} dona</p>
                      <strong>{money(item.price * item.quantity)}</strong>
                    </div>
                    <button onClick={() =>
                      setCart((prev) => prev.filter((p) => p.id !== item.id))
                    }>🗑️</button>
                  </div>
                ))}
                <div className="cart-total">
                  <b>Jami:</b>
                  <strong>{money(totalPrice)}</strong>
                </div>
                <button
                  className="checkout"
                  onClick={() => alert("Buyurtma berish uchun backend va to'lov tizimini ulash kerak!")}
                >
                  Buyurtma berish →
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <footer>
        <a className="logo" href="#">Market<span>Uz</span> 🛍️</a>
        <p>© 2026 MarketUz. Barcha huquqlar himoyalangan.</p>
        <p>Biz bilan xarid qilish maroqli! ❤️</p>
      </footer>
    </div>
  );
}

export default App;
