export default function Navbar() {
  return (
    <div style={{
      background: "#ffffff",
      padding: "16px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 12px rgba(0,0,0,0.05)"
    }}>
      <h2 style={{color:"#1e3a8a", margin:0}}>
        📊 Nutmeg BI Analytics
      </h2>

      <div style={{display:"flex", gap:"25px", alignItems:"center"}}>
        <span style={{color:"#475569"}}>Dashboard</span>
        <span style={{color:"#475569"}}>Reports</span>
        <button style={{
          background:"#2563eb",
          color:"white",
          border:"none",
          padding:"8px 18px",
          borderRadius:"8px",
          cursor:"pointer"
        }}>
          Login
        </button>
      </div>
    </div>
  );
}
