import { useState } from "react";

const columns = ["Retail", "Member", "Wholesale"];
const initialRows = [
  { sku: "A-101", product: "Field notebook", prices: ["12.00", "10.00", "8.00"] },
  { sku: "A-102", product: "Desk planner", prices: ["18.00", "15.00", "12.00"] },
  { sku: "A-103", product: "Mechanical pencil", prices: ["5.00", "4.00", "3.00"] },
  { sku: "A-104", product: "Index cards", prices: ["3.00", "2.50", "2.00"] },
];

export default function App() {
  const [rows, setRows] = useState(initialRows);

  function editPrice(sku: string, columnIndex: number, value: string) {
    setRows((current) => current.map((row) =>
      row.sku === sku
        ? { ...row, prices: row.prices.map((price, index) => index === columnIndex ? value : price) }
        : row,
    ));
  }

  return (
    <main>
      <h2>Product prices</h2>
      <div>
        <button type="button" disabled>Undo</button>{" "}
        <button type="button" disabled>Redo</button>
      </div>
      <div className="price-grid">
        <table>
          <thead>
            <tr>
              <th scope="col">Product</th>
              {columns.map((column) => <th key={column} scope="col">{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.sku}>
                <th scope="row">{row.product}</th>
                {columns.map((column, columnIndex) => (
                  <td key={column}>
                    <input
                      aria-label={`${row.product} ${column} price`}
                      inputMode="decimal"
                      value={row.prices[columnIndex]}
                      onChange={(event) => editPrice(row.sku, columnIndex, event.target.value)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
