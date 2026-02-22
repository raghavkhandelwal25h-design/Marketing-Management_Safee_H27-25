"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, TrendingUp, Target, Shield, AlertCircle } from "lucide-react";

export function FinalRecommendations() {
  const scorecard = [
    { label: 'Brand Fit', score: 'Excellent', icon: Shield, status: 'pass' },
    { label: 'Market Gap', score: 'High Opportunity', icon: TrendingUp, status: 'pass' },
    { label: 'Risk Management', score: 'Manageable', icon: AlertCircle, status: 'warn' },
    { label: 'Financial Viability', score: 'Moderate-High', icon: Target, status: 'pass' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {scorecard.map((item, i) => (
          <Card key={i} className="text-center p-4">
            <item.icon className={`h-8 w-8 mx-auto mb-2 ${item.status === 'pass' ? 'text-green-600' : 'text-primary'}`} />
            <h4 className="text-xs font-bold text-muted-foreground uppercase">{item.label}</h4>
            <p className="text-sm font-bold mt-1">{item.score}</p>
          </Card>
        ))}
      </div>

      <Card className="border-l-8 border-primary">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Occasion-Based Portfolio Expansion Strategy</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-bold flex items-center text-primary">
              <Target className="mr-2 h-4 w-4" /> Strategic Pillars
            </h4>
            <ul className="space-y-3">
              {[
                'Position as "Backup Solution" not celebration replacement.',
                'Target "Secondary Occasions" (late night, quick lunch).',
                'Maintain 20-30% price premium over mass frozen brands.',
                'Utilize store-in-store first to minimize logistics cost.'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-xl space-y-4">
            <h4 className="font-bold">Next Steps (Boardroom Ready)</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span>Phase 1 Launch</span>
                <Badge>Q3 2024</Badge>
              </div>
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span>Revenue Target (Year 1)</span>
                <span className="font-bold">₹250 Cr+</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span>Cannibalization Limit</span>
                <Badge variant="destructive">15%</Badge>
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground italic">
              "ReadyBake allows Domino's to capture the 'unplanned' hunger occasion where we currently lose 100% of market share to frozen competitors."
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
