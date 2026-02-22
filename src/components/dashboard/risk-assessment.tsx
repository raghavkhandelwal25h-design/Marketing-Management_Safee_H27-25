"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, ShieldAlert, TrendingUp, AlertTriangle } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { cannibalizationData } from '@/lib/data';

export function RiskAssessment() {
  const [cannibalRate, setCannibalRate] = useState([8]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <ShieldAlert className="mr-2" /> Risk Matrix (2x2)
          </CardTitle>
        </CardHeader>
        <CardContent className="h-[350px] flex flex-col justify-center">
          <div className="grid grid-cols-2 gap-4 h-full relative p-4">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-muted -translate-y-1/2" />
            <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-muted -translate-x-1/2" />
            
            <div className="flex flex-col items-center justify-center p-4 bg-red-50 rounded-lg text-center">
              <span className="text-xs font-bold text-primary">HIGH RISK</span>
              <p className="text-sm font-semibold">Strategic Cannibalization</p>
              <p className="text-[10px] text-muted-foreground mt-1">Acceptable if incremental growth &gt; 15%</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-muted/20 rounded-lg text-center opacity-50">
              <span className="text-xs font-bold">OUT OF SCOPE</span>
              <p className="text-sm font-semibold">Generic Low-Price</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-green-50 rounded-lg text-center">
              <span className="text-xs font-bold text-green-600">IDEAL ZONE</span>
              <p className="text-sm font-semibold">Premium ReadyBake</p>
              <p className="text-[10px] text-muted-foreground mt-1">High fit / Low brand dilution</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-muted/20 rounded-lg text-center opacity-50">
              <span className="text-xs font-bold">LOW FIT</span>
              <p className="text-sm font-semibold">Non-Pizza Frozen</p>
            </div>

            <div className="absolute -left-2 top-1/2 -rotate-90 text-[10px] font-bold text-muted-foreground">BRAND DILUTION →</div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] font-bold text-muted-foreground">CANNIBALIZATION RISK →</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="mr-2" /> Cannibalization Simulation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-semibold">Simulated Cannibalization Rate</span>
              <span className={cannibalRate[0] > 15 ? "text-primary font-bold" : "text-green-600 font-bold"}>
                {cannibalRate[0]}%
              </span>
            </div>
            <Slider 
              value={cannibalRate} 
              onValueChange={setCannibalRate} 
              max={30} 
              step={1} 
              className="py-4"
            />
            {cannibalRate[0] > 15 && (
              <div className="flex items-center p-2 bg-red-50 text-red-700 text-xs rounded border border-red-200">
                <AlertCircle className="h-4 w-4 mr-2" />
                Alert: Threshold exceeded. Re-evaluate personal SKU pricing.
              </div>
            )}
          </div>

          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cannibalizationData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={120} fontSize={10} />
                <Tooltip />
                <Legend />
                <Bar dataKey="delivery" name="Delivery Share" stackId="a" fill="#E31B23" />
                <Bar dataKey="frozen" name="ReadyBake Share" stackId="a" fill="#222" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
