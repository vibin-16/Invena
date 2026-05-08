import { useState, useEffect } from "react";

function Blog() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const FormData = {
      name,
      email,
      message,
    };

    console.log(FormData);
  };

  return (
    <>
      <div className="d-flex justify-content-center p-5">
        <form onSubmit={handleSubmit}>
          <label>Name :</label><br />
          <input
            type="text"
            placeholder="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          ></input>
          <br />
          <br />
          <label>E-mail :</label><br />
          <input
            type="email"
            placeholder="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></input>
          <br />
          <br />
          <label>Message :</label><br />
          <textarea
            placeholder="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea><br />
          <button type="submit">Send</button>
        </form>
      </div>


    </>
  );
}

export default Blog;