function KPICard({ title, value }) {
  return (
    <div style={{
      padding: "20px",
      borderRadius: "10px",
      background: "#1f2933",
      color: "white"
    }}>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}
export default KPICard;