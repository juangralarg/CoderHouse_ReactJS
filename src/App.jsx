import { useState, useEffect } from "react";
import NavBar from "./components/NavBar.jsx";
import ItemListContainer from "./components/ItemListContainer";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    const userName = prompt("Hola! ¿Cuál es tu nombre?");
    setNombre(userName || "Usuario");
  }, []);

  return (
    <div className="App">
      <NavBar />
      <ItemListContainer saludo={`Bienvenido, ${nombre}!`} />
    </div>
  );
}

export default App;
