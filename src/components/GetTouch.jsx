function GetTouch() {
  return (
    <>
      <div className="container-fluid getin-touch p-5">
        <div className="container ">
          <div className="row ">
            <div className="col-lg-6">
              <div className="container account-container mt-5">
                <div className="container p-3">
                  <p className="text-white">GET IN TOUCH</p>
                  <h4 className="text-white heading">Get a Dedicated Account Manager</h4>
                </div>

                <div className="container p-3">
                  <div className="d-flex ">
                    <i className="bi bi-telephone-fill acc-pic"></i>
                    <div className="container">
                      <h4 className="text-white sub-heading">Call Us 24/7</h4>
                      <p className=" fw-bold txt-info">(+256)2145.2156</p>
                    </div>
                  </div>
                  <br />
                  <div className="d-flex">
                    <i className="bi bi-envelope-fill acc-pic"></i>
                    <div className="container">
                      <h4 className="text-white sub-heading">Work with us</h4>
                      <p className=" fw-bold txt-info">info@Ivena.com</p>
                    </div>
                  </div>
                  <br />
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
            
            <div className="col-lg-6 p-5 mt-5">
              <form>
                <div className="row">
                  <div className="col">
                    <label for="inputname1" className="p-2">Your Name</label>
                    <input type="text" className="form-control" placeholder="Jonathan Doe" id="inputname1" />
                  </div>

                  <div className="col">
                    <label for="inputphone" className="p-2">Your Phone</label>
                    <input type="text" className="form-control" placeholder="+651234567889" id="inputphone" />
                  </div>
                </div>
                <br />

                <div className="row">
                  <div className="col">
                    <label for="inputemail" className="p-2">Email Address</label>
                    <input type="text" className="form-control" placeholder="Email" id="inputemail" />
                  </div>

                  <div className="col">
                    <label for="inputservice" className="p-2">Service interested in </label>
                    <select className="form-select" aria-label="Default select example" id="inputservice">
                      <option selected className="text-muted">Open this select menu</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </select>
                  </div>

                  <div className="container">
                    <label for="inputsubject" className="mt-3 p-2">subject Address</label>
                    <input type="text" className="form-control" placeholder="Personal Tex Planning" id="inputsubject" />
                  </div>

                  <div className="mb-5 mt-3">
                    <label for="exampleFormControlTextarea1" className="form-label p-2">How can we help?</label>
                    <textarea className="form-control" id="exampleFormControlTextarea1" rows="3"
                      placeholder="How can we help?"></textarea>
                  </div>
                </div>

                <div className="container message-btn">
                  <button type="button" className="btn-lg btn-quote mb-5">Submit Message</button>
                </div>
              </form>
              <br/>
            </div>


          </div>


        </div>
      </div>
     

    </>
  )
}
export default GetTouch;