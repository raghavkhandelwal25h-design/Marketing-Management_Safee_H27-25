"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const data = [
  { x: 80, y: 85, name: "Domino's Delivery", type: "primary" },
  { x: 40, y: 30, name: "Dr. Oetker", type: "competitor" },
  { x: 20, y: 20, name: "Local Frozen", type: "competitor" },
  { x: 90, y: 60, name: "ReadyBake (Goal)", type: "target" },
  { x: 50, y: 50, name: "Pizza Hut", type: "competitor" },
];

export function PerceptualMap() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Existing Domino's Positioning Map</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
            <CartesianGrid />
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Convenience" 
              label={{ value: 'Price Sensitivity →', position: 'bottom', offset: 0 }} 
              domain={[0, 100]}
              tick={false}
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Quality" 
              label={{ value: 'Convenience Orientation →', angle: -90, position: 'left', offset: 0 }} 
              domain={[0, 100]}
              tick={false}
            />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Scatter name="Brands" data={data}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.type === 'primary' ? '#E31B23' : entry.type === 'target' ? '#B30000' : '#888'} 
                />
              ))}
              <LabelList dataKey="name" position="top" />
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
