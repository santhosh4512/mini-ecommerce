import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from './components/Header';
import Cart from "./pages/Cart";
import Home from './pages/Home';
import { Footer } from './components/Footer';
import Productdetails from "./pages/Productdetails";
import { useState } from "react";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {

  const [cartitems, setcartitems] = useState([]);

  return (

    <div className="App d-flex flex-column min-vh-100">

      <Router>

        <ToastContainer theme="dark" position="top-center"/>

        <Header cartitems={cartitems} />


        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/search" element={<Home />} />


          <Route 
            path="/cart" 
            element={
              <Cart 
                cartitems={cartitems}
                setcartitems={setcartitems}
              />
            } 
          />


          <Route 
            path="/product/:id" 
            element={
              <Productdetails 
                cartitems={cartitems}
                setcartitems={setcartitems}
              />
            } 
          />


        </Routes>


        <Footer />


      </Router>

    </div>

  );

}


export default App;