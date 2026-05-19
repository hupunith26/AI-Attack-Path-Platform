// components/UrlInput.tsx

import { useState } from "react";

interface Props {
  onAnalyze: (url: string) => void;
  loading: boolean;
}

const UrlInput = ({ onAnalyze, loading }: Props) => {
  const [url, setUrl] = useState("");

  const handleClick = () => {
    onAnalyze(url);
  };

  return (
    <div className="url-input">
      <input
        type="text"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={handleClick} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>
    </div>
  );
};

export default UrlInput;
