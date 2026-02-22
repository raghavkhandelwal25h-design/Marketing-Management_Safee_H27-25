"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { extensionRationale } from '@/lib/data';
import { Target, Shield, TrendingUp, CheckCircle2 } from 'lucide-react';

const iconMap = {
  Target: Target,
  Shield: Shield,
  TrendingUp: TrendingUp
};

export function ExtensionFit() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {extensionRationale.map((item, idx) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] || Target;
          return (
            <Card key={idx} className="relative overflow-hidden group hover:border-primary transition-colors">
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon size={48} />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Icon size={16} className="text-primary" />
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <CheckCircle2 className="text-primary h-5 w-5" />
            Brand Alignment Audit
          </CardTitle>
          <CardDescription>How ReadyBake fits into the Domino's Brand Promise</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          {[
            { label: 'Convenience', status: 'High Fit' },
            { label: 'Dough Tech', status: 'High Fit' },
            { label: 'Price Premium', status: 'Moderate' },
            { label: 'Speed', status: 'High Fit' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-3 rounded-lg border border-primary/10 shadow-sm text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">{item.label}</div>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[10px] uppercase">
                {item.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
