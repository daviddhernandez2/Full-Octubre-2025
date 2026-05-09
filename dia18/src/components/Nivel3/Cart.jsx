import { useCart } from "../../context/CartContext.jsx";

export default function Cart() {
  const { items, removeItem, clearCart } = useCart();

  const total = items.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="widget">
      <h3 className="widget-title">Carrito</h3>
      {items.length === 0 ? (
        <p className="widget-empty">El carrito está vacío.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item, index) => (
              <li key={item.id + "-" + index} className="cart-item">
                <div>
                  <p className="product-name">{item.name}</p>
                  <p className="product-price">{item.price} €</p>
                </div>
                <button
                  className="btn small outline"
                  onClick={() => removeItem(item.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-footer">
            <p className="cart-total">Total: {total} €</p>
            <button className="btn danger" onClick={clearCart}>
              Vaciar carrito
            </button>
          </div>
        </>
      )}
      <p className="widget-caption">
        El estado del carrito es global y accesible desde cualquier componente.
      </p>
    </div>
  );
}