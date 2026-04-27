"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const points = [
  { t: "09:30", p: 100 },
  { t: "10:30", p: 101.2 },
  { t: "11:30", p: 100.8 },
  { t: "12:30", p: 102.4 },
  { t: "13:30", p: 101.9 },
  { t: "14:30", p: 103.3 },
  { t: "15:30", p: 102.7 }
];

export function PriceChart() {
  return (
    <div className="h-60 w-full">
      <ResponsiveContainer>
        <LineChart data={points}>
          <XAxis dataKey="t" stroke="#64748b" />
          <YAxis stroke="#64748b" domain={["dataMin - 1", "dataMax + 1"]} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="p"
            stroke="#38bdf8"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
