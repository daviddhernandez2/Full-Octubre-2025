import { useCart } from "../../context/CartContext.jsx";

const PRODUCTS = [
  { id: 1, name: "Camiseta", price: 20 },
  { id: 2, name: "Sudadera", price: 35 },
  { id: 3, name: "Gorra", price: 15 },
];

export default function ProductList() {
  const { addItem } = useCart();

  return (
    <div className="widget">
      <h3 className="widget-title">ProductList</h3>
      <p className="widget-label">Productos disponibles</p>
      <ul className="product-list">
        {PRODUCTS.map((product) => (
          <li key={product.id} className="product-item">
            <div>
              <p className="product-name">{product.name}</p>
              <p className="product-price">{product.price} €</p>
            </div>
            <button
              className="btn small primary"
              onClick={() => addItem(product)}
            >
              Agregar
            </button>
          </li>
        ))}
      </ul>
      <p className="widget-caption">
        Cada click agrega el producto al <code>CartContext</code>.
      </p>
    </div>
  );
}