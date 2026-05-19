export interface Risk {
  asset: string;
  risk_score: number;
}

export interface AttackPath {
  path: string[];
  confidence: number;
}

export interface AnalyzeResponse {
  analysis: any;
  attack_paths: AttackPath[];
  risks: Risk[];
  recommendations: string[];
}

export async function analyzeWebsite(url: string): Promise<AnalyzeResponse> {
  const response = await fetch("http://127.0.0.1:8000/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    throw new Error("Analysis failed");
  }

  return response.json();
}

export interface AttackPath {
  path: string[];
  confidence: number;
}

export interface PathRisk {
  path_id: string;
  risk_score: number;
}

export interface AnalyzeResponse {
  analysis: any;
  attack_paths: AttackPath[];
  risks: Risk[];
  path_risks: PathRisk[];
  recommendations: string[];
}
