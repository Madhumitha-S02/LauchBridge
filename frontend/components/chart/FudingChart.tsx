"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const data = [
  { startup: "AgriAI", funding: 50000 },
  { startup: "HealthPredict", funding: 70000 },
  { startup: "EduSmart", funding: 30000 },
  { startup: "ClimateSense", funding: 90000 }
];

export default function FundingChart() {
  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-blue-900">
      <h2 className="text-lg font-semibold mb-4 text-blue-400">
        Funding Raised
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid stroke="#1e293b" />
          <XAxis dataKey="startup" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Bar dataKey="funding" fill="#22c55e" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}