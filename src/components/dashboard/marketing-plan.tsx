"use client"

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Truck, ShoppingCart, CheckCircle2, Clock, MapPin } from "lucide-react";
import { marketingMix } from '@/lib/data';
import { PromotionPie, PricingChart } from './charts';

export function MarketingPlan() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-none shadow-md">
        <CardHeader className="bg-muted/30">
          <CardTitle className="flex items-center gap-2 text-xl font-black">
            <Package className="text-primary h-5 w-5" /> 
            Product & Price Strategy
          </CardTitle>
          <CardDescription className="text-xs font-bold uppercase tracking-widest">Premium Frozen Positioning</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 pt-6">
          <div className="grid grid-cols-2 gap-3">
            {marketingMix.product.map((item, i) => (
              <div key={i} className="p-3 bg-primary/5 rounded-xl flex items-start gap-2 border border-primary/5 group hover:border-primary/20 transition-all">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span className="text-[11px] font-bold leading-tight">{item}</span>
              </div>
            ))}
          </div>
          <div className="pt-2">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Price Positioning Matrix (vs Competitors)</h4>
            <PricingChart />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="bg-muted/30">
            <CardTitle className="flex items-center gap-2 text-xl font-black">
              <MapPin className="text-primary h-5 w-5" /> 
              Distribution (Place)
            </CardTitle>
            <CardDescription className="text-xs font-bold uppercase tracking-widest">Multi-Phase Channel Rollout</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="relative border-l-2 border-primary/20 ml-3 pl-6 space-y-8 py-2">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 bg-primary w-2.5 h-2.5 rounded-full ring-4 ring-white" />
                <div className="flex justify-between items-start">
                  <h4 className="font-black text-xs uppercase tracking-widest">Phase 1: Internal Hubs</h4>
                  <Badge className="text-[9px] bg-primary/10 text-primary border-none">Active</Badge>
                </div>
                <p className="text-xs text-muted-foreground font-medium mt-1">Leveraging 20,000 global stores as hyper-local fulfillment centers.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1 bg-muted w-2.5 h-2.5 rounded-full ring-4 ring-white" />
                <h4 className="font-black text-xs uppercase tracking-widest text-muted-foreground">Phase 2: Modern Trade</h4>
                <p className="text-xs text-muted-foreground font-medium mt-1">Partnering with premium supermarkets and Q-Commerce (Zepto/Blinkit).</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1 bg-muted w-2.5 h-2.5 rounded-full ring-4 ring-white" />
                <h4 className="font-black text-xs uppercase tracking-widest text-muted-foreground">Phase 3: Deep Retail</h4>
                <p className="text-xs text-muted-foreground font-medium mt-1">Wide-scale cold chain expansion to Tier 2/3 urban local shops.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="bg-muted/30">
            <CardTitle className="flex items-center gap-2 text-xl font-black">
              <ShoppingCart className="text-primary h-5 w-5" /> 
              Promotion Mix
            </CardTitle>
            <CardDescription className="text-xs font-bold uppercase tracking-widest">Budget Allocation Strategy</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <PromotionPie />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
