import React, { useEffect, useState } from "react";
import data from "./data.json"; // place JSON in src/
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

export default function StockTable() {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");
  const [seriesFilter, setSeriesFilter] = useState("All");
  const [changeFilter, setChangeFilter] = useState("All");
  const [sortKey, setSortKey] = useState(null);
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    setStocks(data);
  }, []);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const filtered = stocks
    .filter((s) => s.Symbol.toLowerCase().includes(search.toLowerCase()))
    .filter((s) => (seriesFilter === "All" ? true : s.Series === seriesFilter))
    .filter((s) =>
      changeFilter === "All"
        ? true
        : changeFilter === "Positive"
        ? s["%chng"] >= 0
        : s["%chng"] < 0
    );

  const sorted = [...filtered].sort((a, b) => {
    if (!sortKey) return 0;
    const valA = a[sortKey];
    const valB = b[sortKey];
    if (typeof valA === "string") {
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortAsc ? valA - valB : valB - valA;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">
        📈 52-Week High Stocks Dashboard
      </h1>

      {/* Filters */}
      <Card className="p-4 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 shadow-md rounded-2xl">
        <Input
          placeholder="🔍 Search by symbol..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-2 border rounded-lg"
          value={seriesFilter}
          onChange={(e) => setSeriesFilter(e.target.value)}
        >
          <option value="All">All Series</option>
          <option value="EQ">EQ</option>
          <option value="ST">ST</option>
        </select>

        <select
          className="p-2 border rounded-lg"
          value={changeFilter}
          onChange={(e) => setChangeFilter(e.target.value)}
        >
          <option value="All">All Changes</option>
          <option value="Positive">Positive</option>
          <option value="Negative">Negative</option>
        </select>
      </Card>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse shadow-lg rounded-2xl overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              {[
                "Symbol",
                "Series",
                "LTP",
                "%chng",
                "New 52W/H price",
                "Prev.High",
                "Prev. High Date",
              ].map((col) => (
                <th
                  key={col}
                  className="p-3 text-left font-semibold cursor-pointer"
                  onClick={() => handleSort(col)}
                >
                  <div className="flex items-center gap-2">
                    {col} <ArrowUpDown className="h-4 w-4" />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((stock, i) => (
              <tr
                key={i}
                className="odd:bg-white even:bg-gray-50 hover:bg-gray-100 transition"
              >
                <td className="p-3 font-bold">{stock.Symbol}</td>
                <td className="p-3">{stock.Series}</td>
                <td className="p-3 text-right">{stock.LTP}</td>
                <td
                  className={`p-3 text-right font-semibold ${
                    stock["%chng"] >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stock["%chng"].toFixed(2)}%
                </td>
                <td className="p-3 text-right">{stock["New 52W/H price"]}</td>
                <td className="p-3 text-right">{stock["Prev.High"]}</td>
                <td className="p-3 text-gray-600 text-right">
                  {stock["Prev. High Date"]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
