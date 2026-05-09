import PropTypes from 'prop-types';

export default function Producto({ nombre, precio }) {
  return (
    <div className="card">
      <h3>Producto</h3>
      <ul>
        <li><strong>Nombre:</strong> {nombre}</li>
        <li><strong>Precio:</strong> {Number(precio).toFixed(2)} €</li>
      </ul>
    </div>
  );
}

Producto.propTypes = {
  nombre: PropTypes.string.isRequired,
  precio: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
};