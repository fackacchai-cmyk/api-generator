import { useState } from "react";

const BACKEND_URL = "https://api-generator-xt1a.onrender.com";

// ─── Color Tokens ───────────────────────────────
// Deep navy bg, electric indigo accent, slate text
// Monospace type for API keys/code — feels like a dev tool
const styles = {
  root: {
    minHeight: "100vh",
    background: "#0d1117",
    color: "#e6edf3",
    fontFamily: "'Inter', system-ui, sans-serif",
    padding: "0",
  },
  nav: {
    background: "#161b22",
    borderBottom: "1px solid #30363d",
    padding: "0 32px",
    height: "56px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 700,
    fontSize: "18px",
    color: "#7c6af7",
    letterSpacing: "-0.5px",
  },
  logoSpan: { color: "#e6edf3" },
  badge: {
    background: "#1f2937",
    border: "1px solid #374151",
    color: "#9ca3af",
    fontSize: "11px",
    fontFamily: "monospace",
    padding: "3px 10px",
    borderRadius: "20px",
  },
  hero: {
    textAlign: "center",
    padding: "72px 24px 48px",
  },
  heroEyebrow: {
    display: "inline-block",
    background: "rgba(124,106,247,0.12)",
    color: "#7c6af7",
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    padding: "4px 14px",
    borderRadius: "20px",
    marginBottom: "20px",
    border: "1px solid rgba(124,106,247,0.25)",
  },
  heroTitle: {
    fontSize: "clamp(28px, 5vw, 48px)",
    fontWeight: 800,
    lineHeight: 1.15,
    marginBottom: "16px",
    letterSpacing: "-1px",
    color: "#e6edf3",
  },
  heroAccent: {
    background: "linear-gradient(135deg, #7c6af7, #a78bfa)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  heroSub: {
    color: "#8b949e",
    fontSize: "16px",
    maxWidth: "480px",
    margin: "0 auto",
    lineHeight: 1.6,
  },
  container: {
    maxWidth: "680px",
    margin: "0 auto",
    padding: "0 24px 80px",
  },
  card: {
    background: "#161b22",
    border: "1px solid #30363d",
    borderRadius: "12px",
    padding: "28px",
    marginBottom: "24px",
  },
  cardTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#8b949e",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  dot: {
    width: "8px",
    height: "8px",
    background: "#7c6af7",
    borderRadius: "50%",
    display: "inline-block",
  },
  label: {
    display: "block",
    fontSize: "13px",
    color: "#8b949e",
    marginBottom: "6px",
    fontWeight: 500,
  },
  input: {
    width: "100%",
    background: "#0d1117",
    border: "1px solid #30363d",
    borderRadius: "8px",
    padding: "10px 14px",
    color: "#e6edf3",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  dropZone: (dragging) => ({
    border: `2px dashed ${dragging ? "#7c6af7" : "#30363d"}`,
    borderRadius: "10px",
    padding: "36px",
    textAlign: "center",
    cursor: "pointer",
    background: dragging ? "rgba(124,106,247,0.06)" : "#0d1117",
    transition: "all 0.2s",
    marginBottom: "16px",
  }),
  dropIcon: {
    fontSize: "32px",
    marginBottom: "10px",
  },
  dropText: {
    color: "#8b949e",
    fontSize: "14px",
    marginBottom: "4px",
  },
  dropSub: {
    color: "#484f58",
    fontSize: "12px",
  },
  fileChip: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(124,106,247,0.12)",
    border: "1px solid rgba(124,106,247,0.3)",
    borderRadius: "6px",
    padding: "6px 12px",
    fontSize: "13px",
    color: "#a78bfa",
    marginBottom: "16px",
  },
  btn: {
    width: "100%",
    background: "linear-gradient(135deg, #7c6af7, #6d5ee0)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "12px",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "opacity 0.2s, transform 0.1s",
    letterSpacing: "0.2px",
  },
  btnDisabled: {
    opacity: 0.4,
    cursor: "not-allowed",
  },
  successCard: {
    background: "rgba(34,197,94,0.07)",
    border: "1px solid rgba(34,197,94,0.25)",
    borderRadius: "12px",
    padding: "28px",
    marginBottom: "24px",
  },
  successTitle: {
    color: "#4ade80",
    fontWeight: 700,
    fontSize: "16px",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  apiKeyBox: {
    background: "#0d1117",
    border: "1px solid #30363d",
    borderRadius: "8px",
    padding: "14px 16px",
    marginBottom: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
  },
  apiKeyText: {
    fontFamily: "'JetBrains Mono', 'Courier New', monospace",
    fontSize: "13px",
    color: "#7c6af7",
    wordBreak: "break-all",
    flex: 1,
  },
  copyBtn: {
    background: "#21262d",
    border: "1px solid #30363d",
    borderRadius: "6px",
    padding: "5px 12px",
    color: "#8b949e",
    fontSize: "12px",
    cursor: "pointer",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  metaRow: {
    fontSize: "12px",
    color: "#484f58",
    marginBottom: "6px",
    fontFamily: "monospace",
  },
  metaLabel: { color: "#6e7681" },
  divider: {
    borderTop: "1px solid #21262d",
    margin: "20px 0",
  },
  querySection: {
    marginTop: "4px",
  },
  queryRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "12px",
    flexWrap: "wrap",
  },
  queryInput: {
    flex: 1,
    minWidth: "120px",
    background: "#0d1117",
    border: "1px solid #30363d",
    borderRadius: "8px",
    padding: "9px 12px",
    color: "#e6edf3",
    fontSize: "13px",
    outline: "none",
    boxSizing: "border-box",
  },
  queryBtn: {
    background: "#21262d",
    border: "1px solid #30363d",
    borderRadius: "8px",
    padding: "9px 18px",
    color: "#e6edf3",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  resultBox: {
    background: "#0d1117",
    border: "1px solid #30363d",
    borderRadius: "8px",
    padding: "14px",
    fontFamily: "monospace",
    fontSize: "12px",
    color: "#7c6af7",
    whiteSpace: "pre-wrap",
    wordBreak: "break-all",
    maxHeight: "200px",
    overflowY: "auto",
  },
  errorBox: {
    background: "rgba(239,68,68,0.08)",
    border: "1px solid rgba(239,68,68,0.25)",
    borderRadius: "8px",
    padding: "12px 16px",
    color: "#f87171",
    fontSize: "13px",
    marginBottom: "12px",
  },
  stepsRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "32px",
    flexWrap: "wrap",
  },
  step: {
    flex: 1,
    minWidth: "140px",
    background: "#161b22",
    border: "1px solid #30363d",
    borderRadius: "10px",
    padding: "16px",
    textAlign: "center",
  },
  stepNum: {
    fontFamily: "monospace",
    fontSize: "11px",
    color: "#7c6af7",
    fontWeight: 700,
    marginBottom: "6px",
  },
  stepText: {
    fontSize: "12px",
    color: "#8b949e",
    lineHeight: 1.4,
  },
};

export default function ApiGenerator() {
  const [file, setFile] = useState(null);
  const [label, setLabel] = useState("");
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  // Query state
  const [searchVal, setSearchVal] = useState("");
  const [fieldVal, setFieldVal] = useState("");
  const [queryResult, setQueryResult] = useState(null);
  const [queryLoading, setQueryLoading] = useState(false);

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  }

  function handleFileInput(e) {
    if (e.target.files[0]) setFile(e.target.files[0]);
  }

  async function handleUpload() {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("label", label || "My API");

    try {
      const res = await fetch(`${BACKEND_URL}/api/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleQuery() {
    if (!result?.apiKey) return;
    setQueryLoading(true);

    const params = new URLSearchParams();
    if (searchVal) params.append("search", searchVal);
    if (fieldVal) params.append("field", fieldVal);

    try {
      const res = await fetch(`${BACKEND_URL}/api/query?${params}`, {
        headers: { "x-api-key": result.apiKey },
      });
      const data = await res.json();
      setQueryResult(JSON.stringify(data, null, 2));
    } catch (err) {
      setQueryResult("Error: " + err.message);
    } finally {
      setQueryLoading(false);
    }
  }

  function copyKey() {
    navigator.clipboard.writeText(result.apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div style={styles.root}>
      {/* Nav */}
      <nav style={styles.nav}>
        <div style={styles.logo}>
          api<span style={styles.logoSpan}>forge</span>
        </div>
        <div style={styles.badge}>v1.0.0</div>
      </nav>

      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroEyebrow}>Instant API Generator</div>
        <h1 style={styles.heroTitle}>
          Apna data upload karo,
          <br />
          <span style={styles.heroAccent}>API key turant pao</span>
        </h1>
        <p style={styles.heroSub}>
          JSON ya CSV file lo, ek click mein live API endpoint ban jaata hai.
          Koi coding nahi, koi server setup nahi.
        </p>
      </div>

      <div style={styles.container}>
        {/* How it works */}
        <div style={styles.stepsRow}>
          {[
            { n: "01", t: "File upload karo (JSON / CSV)" },
            { n: "02", t: "Unique API key milti hai" },
            { n: "03", t: "Kahi bhi use karo" },
          ].map((s) => (
            <div key={s.n} style={styles.step}>
              <div style={styles.stepNum}>{s.n}</div>
              <div style={styles.stepText}>{s.t}</div>
            </div>
          ))}
        </div>

        {/* Upload Card */}
        <div style={styles.card}>
          <div style={styles.cardTitle}>
            <span style={styles.dot} />
            File Upload
          </div>

          {/* Label */}
          <label style={styles.label}>API ka naam (optional)</label>
          <input
            style={{ ...styles.input, marginBottom: "16px" }}
            placeholder="e.g. Family Contacts, Product List"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />

          {/* Drop Zone */}
          <div
            style={styles.dropZone(dragging)}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => document.getElementById("fileInput").click()}
          >
            <div style={styles.dropIcon}>📂</div>
            <div style={styles.dropText}>
              File yahan drop karo ya click karo
            </div>
            <div style={styles.dropSub}>JSON aur CSV supported</div>
            <input
              id="fileInput"
              type="file"
              accept=".json,.csv"
              style={{ display: "none" }}
              onChange={handleFileInput}
            />
          </div>

          {/* Selected file chip */}
          {file && (
            <div style={styles.fileChip}>
              ✅ {file.name}{" "}
              <span style={{ color: "#6e7681" }}>
                ({(file.size / 1024).toFixed(1)} KB)
              </span>
            </div>
          )}

          {/* Error */}
          {error && <div style={styles.errorBox}>❌ {error}</div>}

          {/* Upload Button */}
          <button
            style={{
              ...styles.btn,
              ...((!file || loading) ? styles.btnDisabled : {}),
            }}
            onClick={handleUpload}
            disabled={!file || loading}
          >
            {loading ? "⏳ Upload ho raha hai..." : "🚀 API Generate Karo"}
          </button>
        </div>

        {/* Result Card */}
        {result && (
          <div style={styles.successCard}>
            <div style={styles.successTitle}>
              ✅ Teri API ready hai!
            </div>

            {/* API Key */}
            <label style={{ ...styles.label, marginBottom: "8px" }}>
              API Key
            </label>
            <div style={styles.apiKeyBox}>
              <span style={styles.apiKeyText}>{result.apiKey}</span>
              <button style={styles.copyBtn} onClick={copyKey}>
                {copied ? "✅ Copied" : "Copy"}
              </button>
            </div>

            {/* Meta */}
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>Label: </span>
              {result.label}
            </div>
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>Endpoint: </span>
              {result.endpoint}
            </div>

            <div style={styles.divider} />

            {/* Live Query Tester */}
            <div style={styles.cardTitle}>
              <span style={styles.dot} />
              Live Test Karo
            </div>

            <div style={styles.querySection}>
              <div style={styles.queryRow}>
                <input
                  style={styles.queryInput}
                  placeholder="search value (e.g. Ram)"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                />
                <input
                  style={styles.queryInput}
                  placeholder="field name (e.g. name)"
                  value={fieldVal}
                  onChange={(e) => setFieldVal(e.target.value)}
                />
                <button
                  style={styles.queryBtn}
                  onClick={handleQuery}
                  disabled={queryLoading}
                >
                  {queryLoading ? "..." : "Query"}
                </button>
              </div>

              {queryResult && (
                <div style={styles.resultBox}>{queryResult}</div>
              )}
            </div>
          </div>
        )}

        {/* Usage Guide */}
        <div style={styles.card}>
          <div style={styles.cardTitle}>
            <span style={styles.dot} />
            API Use Kaise Karein
          </div>

          <div style={styles.metaRow}>
            <span style={styles.metaLabel}># Poora data lo</span>
          </div>
          <div style={styles.resultBox}>
{`GET /api/query
Header: x-api-key: ak_your_key_here`}
          </div>

          <div style={{ height: "12px" }} />

          <div style={styles.metaRow}>
            <span style={styles.metaLabel}># Search karo</span>
          </div>
          <div style={styles.resultBox}>
{`GET /api/query?search=Ram&field=name
Header: x-api-key: ak_your_key_here`}
          </div>
        </div>
      </div>
    </div>
  );
}
