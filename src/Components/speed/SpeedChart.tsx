
"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  TooltipContentProps,
  XAxis,
  YAxis,
} from "recharts";

import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";

function CustomTooltip({
  active,
  payload,
  label,
}: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) return null;

  const value = payload[0]?.value;

  return (
    <div className="rounded-xl border border-white/10 bg-main px-4 py-3 shadow-xl">
      <p className="mb-1 text-xs text-gray-400">
        {label}
      </p>

      <p className="text-lg font-bold text-white">
        {value} WPM
      </p>

      <p className="mt-1 text-xs text-gray-400">
        Typing speed
      </p>
    </div>
  );
}

type SpeedEntry = { day: string; wpm: number };

export default function SpeedChart({data}:{data: SpeedEntry[]}) {
  return (
    <>

      {/* Header */}
      <div className="mb-6 max-[900px]:w-full flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-gray-400">
            Typing Speed
          </p>

          <div className="mt-2 flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-main">
              {data.at(-1)?.wpm}
            </h2>

            <span className="text-sm text-gray-400">
              WPM
            </span>
          </div>

          <p className="mt-1 text-xs text-gray-500">
            Your best speed this week
          </p>
        </div>

        <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-2">
          <span className="text-sm font-medium text-cyan-400">
            +18.4%
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 8,
              left: -20,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="wpmGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#192060"
                  stopOpacity={0.3}
                />

                <stop
                  offset="95%"
                  stopColor="#192060"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#334155"
              strokeDasharray="3 6"
              strokeOpacity={0.45}
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#192060",
                fontSize: 12,
              }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#192060",
                fontSize: 12,
              }}
              domain={[0, "dataMax + 10"]}
              tickCount={5}
            />

            <Tooltip
              content={<CustomTooltip active={false} payload={[]} coordinate={undefined} accessibilityLayer={false} activeIndex={undefined} />}
              cursor={{
                stroke: "#192060",
                strokeOpacity: 0.25,
                strokeDasharray: "4 4",
              }}
            />

            <Area
              type="monotone"
              dataKey="wpm"
              stroke="#192060"
              strokeWidth={3}
              fill="url(#wpmGradient)"
              activeDot={{
                r: 6,
                fill: "#192060",
                stroke: "#0f172a",
                strokeWidth: 3,
              }}
              dot={false}
              animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-white/6 pt-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-main" />
          <span className="text-xs text-gray-400">
            Speed Progress
          </span>
        </div>

        <span className="text-xs text-gray-500">
          Last 7 days
        </span>
      </div>
    </>
  );
}
