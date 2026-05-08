function Assistance() {
  return (
    <>
      <div className="container mt-5">
        <div className="d-flex flex-column justify-content-center align-items-center">
          <p className="text-muted" id="service">Our Services</p>
          <h4 className="display-6 fw-bold">Effective Services</h4>
        </div>
      </div>

      <div className="container d-flex mt-5 service">

        <div className="container d-flex flex-column service-container justify-content-center align-items-center me-5 p-5 mb-5 mt-3">
          <img src="https://html.themewant.com/invena/assets/images/service/icons/08.svg" classNameName="service-img"></img>
          <h4 className="title-1">Management Planning</h4>
          <p className="para">Purus dui eget sollicitudin curae leo proin platea cras, morbi torquent massa</p>
          <button type="button" className="btn-lg btn-read">Read More</button>
        </div>

        <div className="container d-flex flex-column service-container justify-content-center align-items-center me-5 p-5 mb-5 mt-3">
          <img src="https://html.themewant.com/invena/assets/images/service/icons/09.svg" classNameName="service-img"></img>
          <h4 className="title-1 ">Business Growth</h4>
          <p className="para ">Purus dui eget sollicitudin curae leo proin platea cras, morbi torquent massa</p>
          <button type="button" className="btn-lg btn-read ">Read More</button>
        </div>

        <div className="container d-flex flex-column service-container justify-content-center align-items-center me-5 p-5 mb-5 mt-3">
          <img src="https://html.themewant.com/invena/assets/images/service/icons/10.svg" classNameName="service-img"></img>
          <h4 className="title-1">Social Planning</h4>
          <p className="para">Purus dui eget sollicitudin curae leo proin platea cras, morbi torquent massa</p>
          <button type="button" className="btn-lg btn-read ">Read More</button>
        </div>

      </div>
    </>
  )
}
export default Assistance;