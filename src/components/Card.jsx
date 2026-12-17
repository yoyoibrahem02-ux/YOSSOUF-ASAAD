function Card({ children }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        margin: "10px 0",
        borderRadius: "6px",
      }}
    >
      {children}
    </div>
  );
}

export default Card;
