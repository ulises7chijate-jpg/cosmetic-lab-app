import React, { useMemo, useState } from "react";

export default function App() {
  const [materials, setMaterials] = useState([]);
  const [name, setName] = useState("");
  const [inci, setInci] = useState("");
  const [cost, setCost] = useState("");

  const [formulaName, setFormulaName] = useState("Mi fórmula");
  const [formulaItems, setFormulaItems] = useState([]);
  const [selectedMaterialIndex, setSelectedMaterialIndex] = useState("");
  const [percent, setPercent] = useState("");

  const addMaterial = () => {
    if (!name.trim()) return;
    setMaterials([
      ...materials,
      { name: name.trim(), inci: inci.trim(), cost: parseFloat(cost) || 0 },
    ]);
    setName("");
    setInci("");
    setCost("");
  };

  const addToFormula = () => {
    if (selectedMaterialIndex === "" || percent === "") return;
    const material = materials[Number(selectedMaterialIndex)];
    if (!material) return;

    setFormulaItems([
      ...formulaItems,
      {
        materialName: material.name,
        inci: material.inci,
        cost: material.cost,
        percent: parseFloat(percent) || 0,
      },
    ]);
    setPercent("");
  };

  const totalPercent = useMemo(
    () => formulaItems.reduce((sum, item) => sum + item.percent, 0),
    [formulaItems]
  );

  const totalCostPerKg = useMemo(
    () =>
      formulaItems.reduce(
        (sum, item) => sum + (item.cost * item.percent) / 100,
        0
      ),
    [formulaItems]
  );

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Cosmetic Lab App</h1>

      <hr />
      <h2>1. Agregar Materia Prima</h2>

      <input
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />

      <input
        placeholder="INCI"
        value={inci}
        onChange={(e) => setInci(e.target.value)}
      />
      <br />
      <br />

      <input
        placeholder="Costo por kg"
        value={cost}
        onChange={(e) => setCost(e.target.value)}
      />
      <br />
      <br />

      <button onClick={addMaterial}>Agregar materia prima</button>

      <h3>Materias primas cargadas</h3>
      <ul>
        {materials.map((m, i) => (
          <li key={i}>
            {m.name} | {m.inci} | ${m.cost}/kg
          </li>
        ))}
      </ul>

      <hr />
      <h2>2. Crear fórmula</h2>

      <input
        placeholder="Nombre de la fórmula"
        value={formulaName}
        onChange={(e) => setFormulaName(e.target.value)}
      />
      <br />
      <br />

      <select
        value={selectedMaterialIndex}
        onChange={(e) => setSelectedMaterialIndex(e.target.value)}
      >
        <option value="">Selecciona una materia prima</option>
        {materials.map((m, i) => (
          <option key={i} value={i}>
            {m.name}
          </option>
        ))}
      </select>
      <br />
      <br />

      <input
        placeholder="% de uso"
        value={percent}
        onChange={(e) => setPercent(e.target.value)}
      />
      <br />
      <br />

      <button onClick={addToFormula}>Agregar a fórmula</button>

      <h3>{formulaName}</h3>
      <ul>
        {formulaItems.map((item, i) => (
          <li key={i}>
            {item.materialName} | {item.inci} | {item.percent}% | $
            {((item.cost * item.percent) / 100).toFixed(2)}
          </li>
        ))}
      </ul>

      <p>
        <strong>Total %:</strong> {totalPercent.toFixed(2)}%
      </p>
      <p>
        <strong>Costo total por kg:</strong> ${totalCostPerKg.toFixed(2)}
      </p>
    </div>
  );
}