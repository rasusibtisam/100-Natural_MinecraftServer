import { useEffect, useMemo, useState } from "react";

const currency = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB"
});

const highlight = [
  "Быстрая доставка по РФ",
  "Продукты с натуральным составом",
  "Оплата картой или при получении"
];

const perks = [
  { title: "Подарочная упаковка", detail: "Добавим открытку и ленты по запросу." },
  { title: "Персональные подборки", detail: "Советы от нутрициолога и бариста." },
  { title: "Поддержка 24/7", detail: "Пишите в чат или на почту." }
];

const getCartTotal = (items) =>
  items.reduce((sum, item) => sum + item.price, 0);

export default function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsResponse, cartResponse] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/cart")
        ]);

        if (!productsResponse.ok || !cartResponse.ok) {
          throw new Error("Не удалось загрузить данные магазина.");
        }

        const productsData = await productsResponse.json();
        const cartData = await cartResponse.json();

        setProducts(productsData.items);
        setCartItems(cartData.items);
      } catch (err) {
        setError(err.message || "Сервис временно недоступен.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const cartTotal = useMemo(() => getCartTotal(cartItems), [cartItems]);

  const handleAddToCart = async (productId) => {
    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ productId })
      });

      if (!response.ok) {
        throw new Error("Не удалось добавить товар в корзину.");
      }

      const data = await response.json();
      setCartItems(data.items);
    } catch (err) {
      setError(err.message || "Не удалось обновить корзину.");
    }
  };

  const handleClearCart = async () => {
    try {
      const response = await fetch("/api/cart", { method: "DELETE" });

      if (!response.ok) {
        throw new Error("Не удалось очистить корзину.");
      }

      const data = await response.json();
      setCartItems(data.items);
    } catch (err) {
      setError(err.message || "Не удалось обновить корзину.");
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="loading">Загружаем витрину…</div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="hero__label">Natural Market</p>
          <h1>Интернет-магазин натуральных продуктов</h1>
          <p className="hero__subtitle">
            Собрали коллекцию продуктов для осознанного питания, ухода и уютных
            вечеров. Закажите сегодня — доставим завтра.
          </p>
          <div className="hero__actions">
            <button className="primary">Каталог недели</button>
            <button className="ghost">Подписка на новости</button>
          </div>
          <ul className="hero__list">
            {highlight.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="hero__card">
          <h2>Ваша корзина</h2>
          <p className="hero__total">{currency.format(cartTotal)}</p>
          <p className="hero__meta">{cartItems.length} товаров</p>
          <button
            className="secondary"
            onClick={handleClearCart}
            disabled={!cartItems.length}
          >
            Очистить корзину
          </button>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <section className="section">
        <div className="section__header">
          <h2>Популярные продукты</h2>
          <p>Сбалансированная подборка с честным составом.</p>
        </div>
        <div className="grid">
          {products.map((product) => (
            <article key={product.id} className="card">
              <img src={product.image} alt={product.name} />
              <div className="card__body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="card__footer">
                  <span>{currency.format(product.price)}</span>
                  <button onClick={() => handleAddToCart(product.id)}>
                    В корзину
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--light">
        <div className="section__header">
          <h2>Дополнительные сервисы</h2>
          <p>Мы заботимся о каждом заказе.</p>
        </div>
        <div className="perks">
          {perks.map((perk) => (
            <div key={perk.title} className="perk">
              <h3>{perk.title}</h3>
              <p>{perk.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>
          <h2>Natural Market</h2>
          <p>Честные продукты для современного ритма жизни.</p>
        </div>
        <div>
          <p>support@naturalmarket.ru</p>
          <p>+7 (800) 555-23-14</p>
        </div>
      </footer>
    </div>
  );
}
