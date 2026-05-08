import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap-icons/font/bootstrap-icons.css';
import NavigationBar from "./components/NavigationBar";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Footer from "./components/Footer"
import About from "./pages/About";
import Blog from "./pages/Blog";
import  Service from "./pages/Service";
import Login from "./pages/Login";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignUp from "./pages/SignUp";

function App() {
  return (

    <BrowserRouter>
    <NavigationBar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/About' element={<About />}></Route>
        <Route path='/Blog' element={<Blog />}></Route>
        <Route path='/SignUp' element={<SignUp />}></Route>
        <Route path='/Login' element={<Login />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>



  );
}

export default App;
