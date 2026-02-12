import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function OtpVerify() {
  const inputs = useRef([]);
  const navigate = useNavigate();

  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [mobile] = useState("9876543210"); // temporary mobile

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (e, index) => {
    if (e.target.value && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  const handleVerify = async () => {
    const otp =
      inputs.current[0].value +
      inputs.current[1].value +
      inputs.current[2].value +
      inputs.current[3].value;

    try {
      const response = await fetch("http://localhost:5000/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile: mobile,
          otp: otp,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("OTP Verified ✅");
        navigate("/dashboard");
      } else {
        alert("Invalid OTP ❌");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server Error");
    }
  };

  const handleResend = async () => {
    setTimer(30);
    setCanResend(false);

    await fetch("http://localhost:5000/send-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mobile: mobile,
      }),
    });

    alert("OTP Resent 🔁 Check backend terminal");
  };

  return (
    <div style={{ padding: "60px" }}>
      <div className="card" style={{ display: "flex", minHeight: "520px" }}>
        <div
          style={{
            width: "40%",
            background: "linear-gradient(135deg,#2563eb,#1e40af)",
            color: "white",
            borderRadius: "20px 0 0 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "40px",
          }}
        >
          <h1>Nutmeg BI Analytics</h1>
          <p>OTP Verification</p>
        </div>

        <div style={{ width: "60%", padding: "60px" }}>
          <h2>Verify Identity 🔐</h2>
          <p style={{ color: "#64748b" }}>
            Enter the 4-digit OTP sent to your number
          </p>

          <br />

          <div style={{ display: "flex", gap: "15px" }}>
            {[0, 1, 2, 3].map((i) => (
              <input
                key={i}
                maxLength="1"
                ref={(el) => (inputs.current[i] = el)}
                onChange={(e) => handleChange(e, i)}
                style={{
                  width: "65px",
                  height: "65px",
                  fontSize: "24px",
                  textAlign: "center",
                  borderRadius: "14px",
                  border: "1px solid #cbd5e1",
                }}
              />
            ))}
          </div>

          <br />

          {!canResend ? (
            <p style={{ color: "#64748b" }}>Resend OTP in {timer}s</p>
          ) : (
            <p
              onClick={handleResend}
              style={{
                color: "#2563eb",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              🔁 Resend OTP
            </p>
          )}

          <br />

          <button className="primary-btn" onClick={handleVerify}>
            Verify & Login
          </button>
        </div>
      </div>
    </div>
  );
}
