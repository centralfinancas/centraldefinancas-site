"use client";

import { useState } from "react";

export default function JurosCompostos() {
  const [capital, setCapital] = useState("");
  const [taxa, setTaxa] = useState("");
  const [periodos, setPeriodos] = useState("");
  const [resultado, setResultado] = useState<number | null>(null);

  function calcularJurosCompostos() {
    const C = parseFloat(capital);
    const i = parseFloat(taxa) / 100;
    const n = parseFloat(periodos);

    if (!C || !i || !n) {
      setResultado(null);
      return;
    }

    const M = C * Math.pow(1 + i, n);
    setResultado(parseFloat(M.toFixed(2)));
  }

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "24px" }}>
      <h1>Calculadora de Juros Compostos</h1>

      <label>Capital inicial (ex: 1000)</label>
      <input
        type="number"
        value={capital}
        onChange={(e) => setCapital(e.target.value)}
      />

      <label>Taxa de juros (%)</label>
      <input
        type="number"
        value={taxa}
        onChange={(e) => setTaxa(e.target.value)}
      />

      <label>Períodos (ex: meses)</label>
      <input
        type="number"
        value={periodos}
        onChange={(e) => setPeriodos(e.target.value)}
      />

      <button onClick={calcularJurosCompostos}>Calcular</button>

      {resultado !== null && (
        <p>Resultado: <strong>{resultado}</strong></p>
      )}
    </div>
  );
}

