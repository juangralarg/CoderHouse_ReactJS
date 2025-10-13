import './App.css';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      {/* Aqui el componente NavBar ahora es parte del layout principal y es visible siempre en todas las rutas */}
      <NavBar />
      
        <Routes>
        {/* catálogo principal */}
        <Route path='/' element={<ItemListContainer greeting={'¡Si existe, lo tenemos!'} />} />
        
        {/* se ve filtrado por categoría. Uso el parámetro dinámico :categoryId */}
        <Route path='/category/:categoryId' element={<ItemListContainer greeting={'Productos filtrados:'} />} />
        
        {/* Para la vista en detalle de un producto. Usoun parámetro dinámico :itemId */}
        <Route path='/item/:itemId' element={<ItemDetailContainer />} />

        {/* Ruta "catch-all" para cuando no se encuentra lo que busco */}
        <Route path='*' element={<h1 style={{textAlign: 'center', marginTop: '20px'}}>404 NOT FOUND</h1>} />
      </Routes>
    </>
  );
}

export default App;