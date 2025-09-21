import CartWidget from "./CartWidget";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/img/logoharduer.png" alt="logo" />
      </div>
      <ul className="menu">
        <li><a href="#">INICIO</a></li>
        <li><a href="#">PRODUCTOS</a></li>
        <li><a href="#">CONTACTO</a></li>
      </ul>
      <CartWidget />
    </nav>
  );
};

export default NavBar;
