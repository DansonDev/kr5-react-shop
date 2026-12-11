import './App.css';
import Header from './components/Header.jsx';
import CatalogPage from './pages/CatalogPage.jsx';

function App() {
  return (
    <>
      <Header />
      <main className="app-main">
        <CatalogPage />
      </main>
    </>
  );
}

export default App;
