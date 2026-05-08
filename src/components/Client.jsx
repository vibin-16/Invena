function Client() {
  return (
    <>
      <div className="container-fluid p-0 mb-0">
        <div className="d-flex banner-section">
          <div className=" banner-img mt-5">
            <img src="https://html.themewant.com/invena/assets/images/why-choose/11.webp" className="img-container" />
          </div>
          <div className="mt-5 choose-us ">
            <span className="pre-title">
              <p className="text-muted">WHY CHOOSE US</p>
            </span>
            <h1 className="display-6 fw-bold">We know how to manage business
              globally</h1>
            <br />

            <div className="d-flex">
              <img src="https://html.themewant.com/invena/assets/images/why-choose/icons/08.svg" alt="" className="img-box" />
              <div className="container">
                <h4 className="">Always On Time</h4>
                <p className="text-muted fw-bold ">Fusce condimentum mattis placerat odio donec lacus porta torquent,
                  mauris gravida rutrum</p>
              </div>
            </div>
            <br />
            <div className="d-flex">
              <img src="https://html.themewant.com/invena/assets/images/why-choose/icons/09.svg" alt="" className="img-box" />
              <div className="container">
                <h4 className="">24/7 Customer Support</h4>
                <p className="text-muted fw-bold ">Fusce condimentum mattis placerat odio donec lacus porta torquent,
                  mauris gravida rutrum</p>
              </div>
            </div>
            <br />
            <div className="container contact-btn-container">
              <button type="button" className="btn-lg btn-contact">Contact Us</button>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
export default Client;