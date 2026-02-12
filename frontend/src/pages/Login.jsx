import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{padding:"60px"}}>
      <div style={{
        display:"flex",
        minHeight:"520px",
        background:"#fff",
        borderRadius:"18px",
        boxShadow:"0 20px 40px rgba(0,0,0,0.08)"
      }}>

        <div style={{
          width:"40%",
          background:"linear-gradient(135deg,#2563eb,#1e40af)",
          color:"white",
          borderRadius:"18px 0 0 18px",
          display:"flex",
          flexDirection:"column",
          alignItems:"center",
          justifyContent:"center",
          textAlign:"center"
        }}>
          <h1>Nutmeg BI Analytics</h1>
          <p>Secure & Smart Data Insights</p>
        </div>

        <div style={{width:"60%", padding:"60px"}}>
          <h2>Welcome Back 👋</h2>
          <p style={{color:"#64748b"}}>
            Login using your registered mobile number
          </p>

          <br />

          <label>Mobile Number</label>
          <input
            placeholder="Enter mobile number"
            style={{
              width:"100%",
              padding:"12px",
              borderRadius:"10px",
              border:"1px solid #cbd5e1",
              marginTop:"6px"
            }}
          />

          <br /><br />

          <button
            onClick={() => navigate("/verify")}
            style={{
              width:"100%",
              padding:"14px",
              borderRadius:"10px",
              border:"none",
              background:"linear-gradient(135deg,#2563eb,#1e40af)",
              color:"white",
              fontSize:"16px",
              cursor:"pointer"
            }}
          >
            Get OTP
          </button>
        </div>

      </div>
    </div>
  );
}
