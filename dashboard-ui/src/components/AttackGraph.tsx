interface AttackPath {
  path: string[];
  confidence: number;
}

const AttackGraph = ({ paths }: { paths: AttackPath[] }) => {
  return (
    <>
      <h2>Attack Path Predictions</h2>

      {paths.map((p, i) => (
        <div key={i} style={{ marginBottom: "12px" }}>
          <strong>Path {i + 1}</strong>
          <p>{p.path.join(" → ")}</p>
          <span>Confidence: {p.confidence}%</span>
        </div>
      ))}
    </>
  );
};

export default AttackGraph;
