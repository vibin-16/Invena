import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  
   


  const handleForm = (e) => {
    e.preventDefault();
    
    const FormData = {
      email,
      password,
    };

    localStorage.setItem(email, JSON.stringify(FormData))
    console.log(localStorage);
  }

  const CheckDetails = (e) => {
    console.log('CheckDetails');

    if (!email) {
      alert("Enter a E-mail")
      return
    }
    if (!password) {
      alert("Enter a password")
      return
    }
    if (email && password) {
      let dataString = localStorage.getItem(email);
      if (dataString) {
        let obj = JSON.parse(dataString);

        if (email == obj.email && password == obj.password) {
          navigate("/");
        } else {
          alert('Invalid credientials');
          return;
        }

      } else {
        alert('Mail id not exists');
      }
    }
  }

  return (
    <div className="container-fluid service-service">
      <div className="justify-content-center align-items-center p-5 service-form">
        <form onSubmit={handleForm} >
          <h1 className="text-center">Login</h1>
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


          <div className="d-flex justify-content-center align-items-center gap-5">
            <button type="submit" className="btn btn-sm service-btn d-flex justify-content-center align-items-center" onClick={CheckDetails} >Log In</button>

          </div>
        </form>
      </div>
    </div>
  )
}
export default Login;