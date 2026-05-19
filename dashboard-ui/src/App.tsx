import { useState } from "react";
import "./App.css";

import UrlInput from "./components/UrlInput";
import AttackGraph from "./components/AttackGraph";
import RiskChart from "./components/RiskChart";
import RiskTable from "./components/RiskTable";
import Recommendations from "./components/Recommendations";

import { analyzeWebsite, AnalyzeResponse } from "./services/api";

const App = () => {
  const [data, setData] = useState<AnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ===============================
  // TOTAL RISK CALCULATION
  // ===============================
  const totalRisk = data
    ? data.risks.reduce((sum, r) => sum + r.risk_score, 0)
    : 0;

  const maxRisk = data ? data.risks.length * 5 : 0;
  const exposureMultiplier = data?.analysis?.max_exposure ?? 1;

  const normalizedRisk =
    maxRisk > 0
      ? Math.min((totalRisk / maxRisk) * 100 * exposureMultiplier, 100)
      : 0;

  // ===============================
  // RISK LEVEL (STRICT TABLE LOGIC)
  // ===============================
  let riskLevel = "Safe";
  let riskColor = "#22c55e"; // green

  if (normalizedRisk > 70) {
    riskLevel = "Very Dangerous";
    riskColor = "#7f1d1d"; // dark red
  } else if (normalizedRisk >= 55) {
    riskLevel = "Critical";
    riskColor = "#ef4444"; // red
  } else if (normalizedRisk >= 35) {
    riskLevel = "Difficult";
    riskColor = "#facc15"; // yellow
  } else {
    riskLevel = "Safe";
    riskColor = "#22c55e"; // green
  }

  // ===============================
  // ANALYZE HANDLER
  // ===============================
  const handleAnalyze = async (url: string) => {
    if (!url.trim()) {
      setError("Please enter a valid URL");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setData(null);

      const result = await analyzeWebsite(url);
      setData(result);
    } catch {
      setError("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {/* ===== HEADER ===== */}
      <header className="header">
        <h1>AI Attack Path Prediction</h1>
        <p>Automated Threat Modeling & Risk Prioritization</p>
      </header>

      {/* ===== INPUT ===== */}
      <div className="input-section">
        <UrlInput onAnalyze={handleAnalyze} loading={loading} />
      </div>

      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">Analyzing target...</p>}

      {data && (
        <div className="dashboard">
          {/* ===== TOP ROW ===== */}
          <div className="top-row">
            {/* TOTAL SYSTEM RISK */}
            <div className="card total-risk">
              <h2>Total System Risk</h2>

              <div className="risk-value" style={{ color: riskColor }}>
                {normalizedRisk.toFixed(1)}%
              </div>

              <span
                className="risk-badge"
                style={{ backgroundColor: riskColor }}
              >
                {riskLevel}
              </span>

              {/* ===== RISK INTERPRETATION TABLE ===== */}
              <div className="risk-legend">
                <table>
                  <thead>
                    <tr>
                      <th>Result</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>🟢 Safe</td>
                      <td>~20–35%</td>
                    </tr>
                    <tr>
                      <td>🟡 Difficult</td>
                      <td>~35–55%</td>
                    </tr>
                    <tr>
                      <td>🔴 Critical</td>
                      <td>~55–70%</td>
                    </tr>
                    <tr>
                      <td>🚨 Very Dangerous</td>
                      <td>Above 70%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* ATTACK PATH RISK COMPARISON */}
            <div className="card">
              <RiskChart data={data.path_risks} />
            </div>
          </div>

          {/* ATTACK PATHS */}
          <div className="card full-width">
            <AttackGraph paths={data.attack_paths} />
          </div>

          {/* RISK PER ATTACK PATH */}
          <div className="card full-width">
            <RiskTable
              paths={data.attack_paths}
              pathRisks={data.path_risks}
              assetRisks={data.risks}
            />
          </div>

          {/* RECOMMENDATIONS */}
          <div className="card full-width">
            <Recommendations items={data.recommendations} />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
