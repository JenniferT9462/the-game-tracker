import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage';
import AddGamePage from './pages/AddGamePage';
import NavBar from './components/NavBar'

function App() {
  

  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path = "/" element={<HomePage />} />
          <Route path = "/game" element={<AddGamePage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
