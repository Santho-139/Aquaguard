import { useState } from "react";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "firebase/auth";
import { auth } from "./firebase";

function Login() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [message, setMessage] = useState("");

  const sendOTP = async () => {
    try {
      if (!/^\d{10}$/.test(phone)) {
        setMessage("Enter a valid 10-digit mobile number.");
        return;
      }

      const verifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        { size: "normal" }
      );

      const result = await signInWithPhoneNumber(
        auth,
        "+91" + phone,
        verifier
      );

      setConfirmation(result);
      setMessage("OTP sent successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const verifyOTP = async () => {
    try {
      await confirmation.confirm(otp);
      setMessage("Login successful!");
    } catch (error) {
      setMessage("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <h1>💧 AQUAGUARD</h1>
      <h2>Household Login</h2>

      {!confirmation ? (
        <>
          <input
            type="tel"
            placeholder="Enter 10-digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <div id="recaptcha-container"></div>

          <button onClick={sendOTP}>
            Send OTP
          </button>
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <button onClick={verifyOTP}>
            Verify OTP
          </button>
        </>
      )}

      <p>{message}</p>
    </div>
  );
}

export default Login;