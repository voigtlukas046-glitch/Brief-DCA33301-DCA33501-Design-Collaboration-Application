"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

export function PointsChart({
  data,
}: {
  data: Array<{ day: string; points: number }>;
}) {
  return (
    <div className="h-40 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="pointsFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FD9A4A" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#FD9A4A" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#6b7b87", fontSize: 11 }} />
          <Tooltip cursor={false} />
          <Area type="monotone" dataKey="points" stroke="#193C52" strokeWidth={3} fill="url(#pointsFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
