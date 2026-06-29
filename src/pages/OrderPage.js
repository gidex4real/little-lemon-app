import { useState } from "react";
import menu from "../data/menu";
import "./OrderPage.css";

const allItems = Object.values(menu).flat();

export default function OrderPage() {
  const [cart, setCart] = useState({});

  const addItem = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeItem = (id) => setCart((c) => {
    const next = { ...c };
    if (next[id] > 1) next[id]--;
    else delete next[id];
    return next;
  });

  const cartItems = allItems.filter((i) => cart[i.id]);
  const total = cartItems.reduce((sum, i) => sum + i.price * cart[i.id], 0);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <main id="main-content" className="order-page">
      <div className="order-page__inner">
        {/* Left: menu */}
        <section className="order-menu">
          <h1 className="order-menu__title">Order Online</h1>
          <p className="order-menu__sub">Fresh delivery · 30–45 min · Chicago only</p>

          {Object.entries(menu).map(([cat, items]) => (
            <div key={cat} className="order-category">
              <h2 className="order-category__name">{cat}</h2>
              <div className="order-items">
                {items.map((item) => (
                  <div key={item.id} className="order-item">
                    <span className="order-item__emoji" aria-hidden="true">{item.emoji}</span>
                    <div className="order-item__info">
                      <p className="order-item__name">{item.name}</p>
                      <p className="order-item__desc">{item.desc}</p>
                    </div>
                    <div className="order-item__right">
                      <span className="order-item__price">${item.price.toFixed(2)}</span>
                      <div className="order-item__controls">
                        {cart[item.id] ? (
                          <>
                            <button className="order-btn order-btn--minus" onClick={() => removeItem(item.id)} aria-label={`Remove one ${item.name}`}>−</button>
                            <span className="order-qty">{cart[item.id]}</span>
                          </>
                        ) : null}
                        <button className="order-btn order-btn--plus" onClick={() => addItem(item.id)} aria-label={`Add ${item.name}`}>+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Right: cart */}
        <aside className="order-cart" aria-label="Your order">
          <h2 className="order-cart__title">
            Your order {count > 0 && <span className="order-cart__count">{count}</span>}
          </h2>

          {cartItems.length === 0 ? (
            <p className="order-cart__empty">Add items from the menu to get started.</p>
          ) : (
            <>
              <ul className="order-cart__items">
                {cartItems.map((item) => (
                  <li key={item.id} className="order-cart__item">
                    <span className="order-cart__item-name">{item.name}</span>
                    <span className="order-cart__item-qty">×{cart[item.id]}</span>
                    <span className="order-cart__item-price">${(item.price * cart[item.id]).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="order-cart__total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <p className="order-cart__note">Delivery fee and tax calculated at checkout.</p>
              <button className="order-cart__checkout">Proceed to Checkout</button>
            </>
          )}
        </aside>
      </div>
    </main>
  );
}
