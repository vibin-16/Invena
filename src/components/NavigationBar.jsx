import { Link } from "react-router-dom";
import Offcanvas from "../components/Offcanvas";

function NavigationBar() {

  //  window.onscroll = function () { myFunction() };

  //  var navbar = document.getElementById("navi-bar");
  //  var sticky = navbar.offsetTop;  Initial distance from the top

  //  function myFunction() {
  //    if (window.pageYOffset >= sticky) {
  //      navbar.classNameList.add("sticky");
  //    } else {
  //      navbar.classList.remove("sticky");
  //    }
  //  }

  return (
    <>
      <header className="head-wrapper">
        <div className="container-fluid p-2 d-flex flex-column justify-content-center align-items-center home-card ">
          <div className="container-fluid row justify-content-around home-title">

            <div className="col-md-6 d-flex align-items-center">
              <p>Are you ready to grow up your business? <a href="" className="contact-link fw-bold">Contact us <i
                className="bi bi-arrow-right contact-arrow "></i></a></p>
            </div>

            <div className="col-md-6 d-flex align-items-center justify-content-end">
              <i className="bi bi-envelope me-5"><span className="ms-2 iosevka-charon-mono-medium">support@invena.com</span></i>
              <i className="bi bi-telephone ms-2"><span className="ms-2 iosevka-charon-mono-medium">Hotline:+210-8976569</span></i>
            </div>

          </div>
        </div>

        <div className="container-fluid p-2 d-flex flex-column justify-content-center align-items-center navigation-bar "
          id="navi-bar">
          <div className="container-fluid row justify-content-around ">

            <div className="col-lg-3 d-flex align-items-center">
              <img src="https://html.themewant.com/invena/assets/images/logo/07.svg" alt="invena-logo"></img>
            </div>

            <div className="col-lg-5 d-flex align-items-center justify-content-end home-link">
              <ul className="list-group list-group-horizontal">
                <li className="list-group-item border-0">
                  <Link to="/">Home</Link>
                </li>
                <li className="list-group-item border-0">
                  <Link to="/about">About</Link>
                </li>
                <li className="list-group-item border-0">
                  <Link to="/blog">Blog</Link>
                </li>
                <li className="list-group-item border-0">
                  <Link to="/contact">Contact</Link>
                </li>
                <li className="list-group-item border-0">
                  <Link to="/login">Login</Link>
                </li>
                <li className="list-group-item border-0">
                  <Link to="/SignUp">SignUp</Link>
                </li>
                
              </ul>
            </div>

            <Offcanvas />

          </div>
        </div>
      </header>


    </>

  );


}
export default NavigationBar;

