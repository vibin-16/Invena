import Image from '../assets/ads.webp'
function Advertisement() {
  return (
    <div className="container-fluid p-0 mb-0">
      <div className="d-flex banner-section">
        <div className="d-flex align-items-center justify-content-center p-5">
          <div>
            <span className="pre-title">
              <img src="https://html.themewant.com/invena/assets/images/banner/icon/03.svg" />
              Accounting &amp; Tax Services
            </span>
            <h1 className="display-1 fw-bold">Charlotte Emma</h1>
            <p className="text-muted fw-bold">Porttitor ornare fertum aliquam pharetra facilisis gravida risus suscipit Dui
              feugiat fusce conubia ridiculus tristique parturient</p>
            <div className="d-flex banner-btn mt-4">
              <button type="button" className="btn-lg btn-quote">Get A Free Quote</button>
              <button type="button" className="btn-lg btn-start">Get Started</button>
            </div>
          </div>
        </div>
        <div className=" banner-img p-2">
          <img src={Image} className="img-container"></img>
        </div>
      </div>
    </div>

  )
}

export default Advertisement;