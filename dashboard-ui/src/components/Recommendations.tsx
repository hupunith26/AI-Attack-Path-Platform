const Recommendations = ({ items }: { items?: string[] }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="card">
      <h3>Recommendations</h3>
      <ul>
        {items.map((r, i) => (
          <li key={i} className="rec">{r}</li>
        ))}
      </ul>
    </div>
  );
};

export default Recommendations;
