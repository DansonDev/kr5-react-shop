import './App.css';
import Header from './components/Header.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import OrderPage from './pages/OrderPage.jsx';

function App() {
  return (
    <>
      <Header />
      <main className="app-main">
        <CatalogPage />
        <OrderPage />
      </main>
    </>
  );
}

export default App;
