function Footer() {
  return (
    <>
      <div className="footer p-5 mt-3">
        <div className="container ">
          <div className="row">

            <div className="col-lg-4 mt-5 ">
              <img src="https://html.themewant.com/invena/assets/images/logo/03.svg" />
              <p className=" txt-info mt-3">Felis consquat magnis fames sagittis ultrices plasodales porttitor quisque ultrice
                tempor turpis.</p>
              <ul className="list-group list-group-horizontal">
                <li className="list-group-item border-0 footer-icon me-2"><i className="bi bi-facebook "></i></li>
                <li className="list-group-item border-0 footer-icon me-2"><i className="bi bi-twitter"></i></li>
                <li className="list-group-item border-0 footer-icon me-2"><i className="bi bi-linkedin"></i></li>
                <li className="list-group-item border-0 footer-icon me-2"><i className="bi bi-instagram"></i></li>
                <li className="list-group-item border-0 footer-icon me-2"><i className="bi bi-youtube"></i></li>
              </ul>
            </div>

            <div className="col-lg-4 mt-5 ">
              <div className="container ms-3">
                <h5 className="text-white">Quick Links</h5>
              </div>
              <div className="container d-flex ">
                <ul className="list-group list-group-horizontal d-flex flex-column">
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">Forem Support</i>
                  </li>
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">Help & FAQ</i>
                  </li>
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">Contact Us</i>
                  </li>
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">Pricing &
                    Plans</i></li>
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">Cookie Policy</i>
                  </li>
                </ul>

                <ul className="list-group list-group-horizontal d-flex flex-column ">
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">About us</i></li>
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">My Account</i>
                  </li>
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">Our Company</i>
                  </li>
                  <li className="list-group-item border-0 footer-link"><i className="bi bi-arrow-right footer-img">Service</i></li>
                </ul>
              </div>
            </div>

            <div className="col-lg-4 mt-5 ">
              <div className="container">
                <h5 className="text-white">Contact Us</h5>
              </div>
              <div className="container p-3">
                <div className="d-flex ">
                  <i className="bi bi-telephone-fill acc-pic"></i>
                  <div className="container">
                    <h4 className="text-white sub-heading">Call Us 24/7</h4>
                    <p className=" fw-bold txt-info">(+256)21452156</p>
                  </div>
                </div>

                <div className="d-flex">
                  <i className="bi bi-envelope-fill acc-pic"></i>
                  <div className="container">
                    <h4 className="text-white sub-heading">Work with us</h4>
                    <p className=" fw-bold txt-info">info@Ivena.com</p>
                  </div>
                </div>

                <div className="d-flex ">
                  <i className="bi bi-geo-alt-fill acc-pic"></i>
                  <div className="container">
                    <h4 className="text-white sub-heading">Location</h4>
                    <p className=" fw-bold txt-info">XYZ Hilton street ,125 Town United states</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>


      <div class="copyright">
        <div class="container">
          <div class="row">
            <div class="col-lg-6 mt-3 mb-3 copyright-ivena">
              <p class="text-white">Ivena-copyright2026.All rights reserved</p>
            </div>
            <div class="col-lg-6 mt-3 mb-3 d-flex justify-content-end align-items-center gap-5 text-end ivena-policy">
              <p class="text-light">Privacy Policy</p>
              <p class="text-light">Terms & Conditions</p>

            </div>

          </div>
        </div>
      </div>


    </>
  )
}
export default Footer;