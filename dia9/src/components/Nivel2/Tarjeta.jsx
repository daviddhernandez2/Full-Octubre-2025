import PropTypes from 'prop-types';

export default function Tarjeta({ titulo, children }) {
  return (
    <section className="card">
      {titulo ? <h2>{titulo}</h2> : null}
      <div className="caja">{children}</div>
    </section>
  );
}

Tarjeta.propTypes = {
  titulo: PropTypes.string,
  children: PropTypes.node.isRequired,
};
