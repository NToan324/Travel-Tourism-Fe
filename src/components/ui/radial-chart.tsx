'use client'

import { Label, PolarGrid, PolarRadiusAxis, RadialBar, RadialBarChart } from 'recharts'

export const description = 'A radial chart with a custom shape'

interface ChartRadialShapeProps {
  percent: number
}

export function ChartRadialShape({ percent }: ChartRadialShapeProps) {
  return (
    <div className="w-full max-w-[200px]">
      <RadialBarChart
        data={[{ name: 'Completion', visitors: percent }]}
        width={180}
        height={180}
        startAngle={0}
        endAngle={percent * 3.6}
        innerRadius={80}
        outerRadius={110}
      >
        <PolarGrid
          gridType="circle"
          radialLines={false}
          stroke="none"
          className="first:fill-muted last:fill-background"
          polarRadius={[86, 74]}
        />
        <RadialBar dataKey="visitors" background cornerRadius={10} fill="#0046ff" />
        <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
          <Label
            content={({ viewBox }) => {
              if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                return (
                  <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                    <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-4xl font-bold">
                      {percent}%
                    </tspan>
                  </text>
                )
              }
            }}
          />
        </PolarRadiusAxis>
      </RadialBarChart>
    </div>
  )
}
