import "./ItemListContainer.css";

const ItemListContainer = ({ saludo }) => {
  return (
    <div className="contenedor">
      <h1>{saludo}</h1>
      <p>Proximamente nuestro catálogo de productos </p>
      <p><img className="img-contenedor" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1XMHJgu0yAEXMCGPpHLoVfAvavTwQ4R1TjQ&sO" alt="Un dedo apuntando hacia abajo"/>  </p>
    </div>
  );
};

export default ItemListContainer;
