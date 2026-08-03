import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

import { auth } from "../../firebase/firebase";
import { signOut } from "firebase/auth";

export default function Navbar() {

  const navigate = useNavigate();

  const logout = async () => {

    await signOut(auth);

    alert("Logout Successful");

    navigate("/login");

  };

  return (

    <nav className="navbar">

      <h2 className="logo">
      OM<span> सेतू..</span>
      </h2>

      <div className="menu">

        <Link to="/">Home</Link>

        <Link to="/orders">Download</Link>

        <Link to="/profile">Profile</Link>

        <button
          onClick={logout}
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "8px 15px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>

      </div>

    </nav>

  );
}