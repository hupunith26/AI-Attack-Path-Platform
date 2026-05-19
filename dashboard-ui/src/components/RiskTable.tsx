import { AttackPath, PathRisk, Risk } from "../services/api";

interface Props {
  paths: AttackPath[];
  pathRisks: PathRisk[];
  assetRisks: Risk[];
}

const RiskTable = ({ paths, pathRisks, assetRisks }: Props) => {
  // helper to find asset risk score
  const getAssetRisk = (asset: string) => {
    const found = assetRisks.find(r => r.asset === asset);
    return found ? found.risk_score : 0;
  };

  return (
    <>
  <h2>Risk per Attack Path</h2>

  <div className="risk-path-row">
    {paths.map((p, index) => {
      const risk = pathRisks[index];

      return (
        <div key={index} className="risk-path-card">
          <strong>
            {risk?.path_id} — Total Risk: {risk?.risk_score}
          </strong>

          <ul>
            {p.path.slice(1).map((node, i) => (
              <li key={i}>
                {node}
                <span className="risk-score">
                  → Risk: {getAssetRisk(node)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    })}
  </div>
</>

  );
};

export default RiskTable;
