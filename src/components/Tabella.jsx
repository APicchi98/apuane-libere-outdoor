// Tabella semplice. Su telefono ogni riga diventa un blocco con le etichette delle colonne.
// righe: [{ id, celle: [...] }]. La prima cella fa da intestazione della riga.
export default function Tabella({ titolo, colonne, righe, className = '' }) {
  return (
    <table className={`tab ${className}`}>
      <caption className="nascosto">{titolo}</caption>
      <thead>
        <tr>
          {colonne.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {righe.map((r) => (
          <tr key={r.id}>
            {r.celle.map((c, i) =>
              i === 0 ? (
                <th key={colonne[i]} scope="row">
                  {c}
                </th>
              ) : (
                <td key={colonne[i]} data-nome={colonne[i]}>
                  {c}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
