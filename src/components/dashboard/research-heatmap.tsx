"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { researchHeatmapData } from '@/lib/data';

const getHeatmapColor = (value: number) => {
  if (value >= 8) return 'bg-red-700 text-white';
  if (value >= 6) return 'bg-red-500 text-white';
  if (value >= 4) return 'bg-red-300 text-red-900';
  return 'bg-red-100 text-red-800';
};

export function ResearchHeatmap() {
  const metrics = [
    { key: 'price', label: 'Price Sensitivity' },
    { key: 'taste', label: 'Taste Concern' },
    { key: 'health', label: 'Health Concern' },
    { key: 'trust', label: 'Brand Trust' }
  ];

  return (
    <Card className="overflow-hidden border-none shadow-md">
      <CardHeader>
        <CardTitle className="text-lg">Research Sentiment Heatmap</CardTitle>
        <CardDescription>Comparative analysis of segment concerns (Score 1-10)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b">
                <th className="p-2 text-left bg-muted/50 rounded-tl-lg">Segment</th>
                {metrics.map(m => (
                  <th key={m.key} className="p-2 text-center bg-muted/50">{m.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {researchHeatmapData.map((row, idx) => (
                <tr key={idx} className="border-b last:border-0">
                  <td className="p-2 font-bold bg-muted/20">{row.segment}</td>
                  {metrics.map(m => (
                    <td key={m.key} className="p-2">
                      <div className={`w-full h-8 flex items-center justify-center rounded font-bold ${getHeatmapColor(row[m.key as keyof typeof row] as number)}`}>
                        {row[m.key as keyof typeof row]}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex justify-end items-center gap-4 text-[10px] uppercase font-bold text-muted-foreground">
          <span className="flex items-center gap-1"><div className="w-3 h-3 bg-red-100 border border-red-200" /> Low</span>
          <span className="flex items-center gap-1"><div className="w-3 h-3 bg-red-700" /> High</span>
        </div>
      </CardContent>
    </Card>
  );
}
