"use client";


import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const data = [
  { month: "Jan", ideas: 12 },
  { month: "Feb", ideas: 18 },
  { month: "Mar", ideas: 25 },
  { month: "Apr", ideas: 30 },
  { month: "May", ideas: 22 },
  { month: "Jun", ideas: 35 }
];

export default function IdeasChart() {
  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-blue-900">
      <h2 className="text-lg font-semibold mb-4 text-blue-400">
        Ideas Submitted
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid stroke="#1e293b" />
          <XAxis dataKey="month" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="ideas"
            stroke="#3b82f6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}