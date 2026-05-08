import { useState, useEffect } from "react";



function SignUp() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [number, setNumber] = useState("");

  

//  const CheckDetails = (e) => {
    
//     if (!name) {
//       alert("Enter a Name");
//       return
//     }
//     if (!email) {
//       alert("Enter a E-mail")
//       return
//     }
//     if (!password) {
//       alert("Enter a password")
//       return
//     }
//     if (!number) {
//       alert("Enter a number")
//       return
//     }
//   }


  const handleForm = (e) => {
    e.preventDefault();

    if (!name) {
      alert("Enter a Name");
      return
    }
    if (!email) {
      alert("Enter a E-mail")
      return
    }
    if (!password) {
      alert("Enter a password")
      return
    }
    if (!number) {
      alert("Enter a number")
      return
    }

    const FormData = {
      name,
      email,
      password,
      number,
    };
    
    localStorage.setItem(email,JSON.stringify(FormData))
    console.log(localStorage);
  };
  
 
  
return (
  <div className="container-fluid service-service">
    <div className="justify-content-center align-items-center p-5 service-form">
      <form onSubmit={handleForm} >
        <h1 className="text-center">Sign Up</h1>
        <br/>
        <div className="form-group">
          <label for="examplename">User Name :</label><br />
          <br />
          <input type="text" className="form-control" id="examplename" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <br />
        <div className="form-group">
          <label for="email">Email address :</label><br />
          <br />
          <input type="email" className="form-control" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <br />
        <div className="form-group">
          <label for="pwd">Password :</label><br />
          <br />
          <input type="password" className="form-control" id="pwd" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <br />
        <div className="form-group">
          <label for="examplenumber">Mobile Number :</label><br />
          <br />
          <input type="text" className="form-control" id="examplenumber" value={number} onChange={(e) => setNumber(e.target.value)} />
        </div>
        <br />

        <div className="d-flex justify-content-center align-items-center">
          <button type="submit" className="btn btn-sm service-btn d-flex justify-content-center align-items-center">Sign Up</button>

        </div>
      </form>
    </div>
  </div>
)
}
export default SignUp;