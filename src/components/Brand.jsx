import Img1 from '../assets/01.webp'
import Img2 from '../assets/02.webp'
import Img3 from '../assets/03.webp'
import Img4 from '../assets/04.webp'
import Img5 from '../assets/05.webp'
import Img6 from '../assets/06.webp'

function Brand() {
  return (
    <>
      <div className="my-3 p-5 our-clients">
        <hr className="horizontal-rule" />
        <h3 className="p-0 m-0 our-clients-heading">Our Trusted Clients</h3>
        <hr className="horizontal-rule" />
      </div>



      <div className="row ">
        <div className="d-flex justify-content-center align-items-center brand p-5 mb-5 ">

            <div className="container  ">
              <img src={Img1} style={{width:'80%' }}  />
            </div>

            <div className="container ">
              <img src={Img2} style={{width:'80%' }} />
            </div>

            <div className="container ">
              <img src={Img3} style={{ width:'80%' }} />
            </div>

            <div className="container ">
              <img src={Img4} style={{ width:'80%' }} />
            </div>

            <div className="container ">
              <img src={Img6} style={{ width:'80%' }} />
            </div>

            <div className="container ">
              <img src={Img5} style={{ width:'80%' }} />
            </div>
             
          
        </div>
      </div>






    </>
  )
}

export default Brand;