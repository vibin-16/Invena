function Offcanvas() {
  return (
    <>
      <div className="col-lg-4 d-flex align-items-center justify-content-end menu-container">

        <button type="button" className="btn btn-lg meeting-btn  text-white me-5 menu-btn">Book a Meeting</button>
        <button className="btn menu-area" type="button" data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions"><i
            className="bi bi-list"></i></button>

        <div className="offcanvas offcanvas-end" data-bs-scroll="true" tabindex="-1" id="offcanvasWithBothOptions"
          aria-labelledby="offcanvasWithBothOptionsLabel">

          <div className="offcanvas-header ">
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>

          <div className="offcanvas-body">
            <img src="https://html.themewant.com/invena/assets/images/logo/01.svg" />

            <div className="container mt-5">
              <p className="text-muted">We must explain to you how all seds this mistakens idea denouncing pleasures and
                praising account. All seds this mistakens idea denouncing pleasures.</p>
            </div>

            <div className="container d-flex flex-column justify-content-around align-items-around mt-5">
              <h6>Get In Touch</h6>
              <i className="bi bi-telephone mt-4 "><span className="ms-3 text-muted">+88012345678</span></i>
              <i className="bi bi-envelope "><span className="ms-3 text-muted">example.gamil.com</span></i>
              <i className="bi bi-globe"><span className="ms-3 text-muted">www.exampleweb.com</span></i>
              <i className="bi bi-geo-alt"><span className="ms-3 text-muted">13/A ,New pro street ,Ny</span></i>
            </div>

            <div className="d-flex mt-5 justify-content-around">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-twitter"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-whatsapp"></i>
            </div>

          </div>

        </div>
      </div>
    </>
  )
}
export default Offcanvas;