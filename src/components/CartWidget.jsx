import "./CartWidget.css";

const CartWidget = () => {
  return (
    <div className="cart-widget">
      <img 
        src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png" 
        alt="Carrito" 
        className="cart-icon"
      />
      <span className="cart-count">0</span>
    </div>
  );
};

export default CartWidget;
