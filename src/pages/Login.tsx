import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

import { auth } from "../firebase/firebase";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

import type { ConfirmationResult } from "firebase/auth";

export default function Login() {

  const navigate = useNavigate();

  // ==========================
  // Email Login
  // ==========================

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  // ==========================
  // Mobile OTP
  // ==========================

  const [phone, setPhone] = useState("");

  const [otp, setOtp] = useState("");

  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);

  // ==========================
  // Login
  // ==========================

  const handleLogin = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!email || !password) {

      alert("Please Enter Email And Password");

      return;

    }

    try {

      await signInWithEmailAndPassword(

        auth,

        email,

        password

      );

      alert("Login Successful ✅");

      navigate("/");

    }

    catch (error: any) {

      alert(error.message);

    }

  };

  // ==========================
  // Create Account
  // ==========================

  const handleSignup = async () => {

    if (!email || !password) {

      alert("Please Enter Email And Password");

      return;

    }

    try {

      await createUserWithEmailAndPassword(

        auth,

        email,

        password

      );

      alert("Account Created Successfully ✅");

      setEmail("");

      setPassword("");

    }

    catch (error: any) {

      alert(error.message);

    }

  };

  // ==========================
// Forgot Password
// ==========================

const forgotPassword = async () => {

  if (!email) {

    alert("Please Enter Your Email");

    return;

  }

  try {

    await sendPasswordResetEmail(auth, email);

    alert("Password Reset Link Sent Successfully ✅");

  }

  catch (error: any) {

    alert(error.message);

  }

};

// ==========================
// Send OTP
// ==========================

const sendOTP = async () => {

  if (!phone) {

    alert("Enter Mobile Number");

    return;

  }

  try {

 let verifier = (window as any).recaptchaVerifier;

if (!verifier) {

  verifier = new RecaptchaVerifier(

    auth,

    "recaptcha-container",

    {
      size: "invisible",
    }

  );

  (window as any).recaptchaVerifier = verifier;

}

let mobile = phone.trim();

if (!mobile.startsWith("+91")) {

  mobile = "+91" + mobile;

}
    const confirmation = await signInWithPhoneNumber(

      auth,

      mobile,

      verifier

    );

    setConfirmationResult(confirmation);

    alert("OTP Sent Successfully ✅");

  }

catch (error: any) {

  console.log(error);

  console.log(error.code);

  console.log(error.message);

  alert(error.code + "\n" + error.message);

}
};

// ==========================
// Verify OTP
// ==========================

const verifyOTP = async () => {

  if (!confirmationResult) {

    alert("Please Send OTP First");

    return;

  }

  if (!otp) {

    alert("Enter OTP");

    return;

  }

  try {

    await confirmationResult.confirm(otp);

    alert("Mobile Login Successful ✅");

    navigate("/");

  }

  catch (error: any) {

    alert(error.message);

  }

};

return (

  <div className="loginPage">

    <form
      className="loginBox"
      onSubmit={handleLogin}
    >

      <h1>BannerStore Login</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">
        Login
      </button>

      <button
        type="button"
        onClick={handleSignup}
        style={{
          marginTop: "10px",
          width: "100%",
          padding: "12px",
          background: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        Create New Account
      </button>

      <p
        onClick={forgotPassword}
        style={{
          color: "#0d6efd",
          cursor: "pointer",
          textAlign: "center",
          fontWeight: "bold",
          marginTop: "10px",
        }}
      >
        Forgot Password?
      </p>

      <hr style={{ margin: "20px 0" }} />

      <h3 style={{ textAlign: "center" }}>
        Mobile OTP Login
      </h3>

     <input
  type="tel"
  placeholder="Enter Mobile Number"
  maxLength={10}
  value={phone}
  onChange={(e) =>
    setPhone(e.target.value.replace(/\D/g, ""))
  }
/>
      <button
        type="button"
        onClick={sendOTP}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "10px",
          background: "#ff9800",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Send OTP
      </button>

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <button
        type="button"
        onClick={verifyOTP}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "10px",
          background: "#0d6efd",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Verify OTP
      </button>

      <div
        id="recaptcha-container"
        style={{ marginTop: "15px" }}
      ></div>

    </form>

  </div>

);

}