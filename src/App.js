// import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Nav from './shared/Navbar/Nav';
import Footer from './shared/Footer/Footer';
import About from './pages/About/About';
import Services from './pages/Services/Services';
import Product from './pages/Product/Product';
import Contact from './pages/Contact/Contact';

function App() {
  return (
    <>
    <Nav/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/product' element={<Product/>}/>
      <Route path='/contact' element={<Contact/>}/>
    </Routes>
    <Footer/>
    </>
  );
}

export default App;
