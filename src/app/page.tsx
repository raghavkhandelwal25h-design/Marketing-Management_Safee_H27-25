"use client"

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  LayoutDashboard, 
  PieChart as PieChartIcon, 
  Search, 
  ShieldCheck, 
  Target, 
  Zap, 
  ArrowUpRight,
  TrendingUp,
  Pizza,
  FileText,
  Activity,
  UserCheck
} from "lucide-react";
import { kpis, existingSegmentation } from '@/lib/data';
import { PerceptualMap } from '@/components/dashboard/perceptual-map';
import { LikelihoodChart } from '@/components/dashboard/charts';
import { QualitativeInsights } from '@/components/dashboard/qualitative-insights';
import { MarketingPlan } from '@/components/dashboard/marketing-plan';
import { RiskAssessment } from '@/components/dashboard/risk-assessment';
import { FinalRecommendations } from '@/components/dashboard/final-recommendations';
import { ExtensionFit } from '@/components/dashboard/extension-fit';
import { ResearchHeatmap } from '@/components/dashboard/research-heatmap';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("snapshot");

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-8 space-y-8 bg-[#F5F5F5] min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-muted-foreground/20 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tighter flex items-center gap-2 text-foreground">
            <Pizza className="text-primary h-8 w-8" />
            STRATEGIC <span className="text-primary">SLICE</span>
          </h1>
          <p className="text-muted-foreground font-semibold uppercase text-xs tracking-[0.2em] mt-1">Domino's ReadyBake | Executive Strategy Dashboard</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1 border-primary/30 text-primary uppercase text-[10px] tracking-widest font-bold">Boardroom Ready</Badge>
          <div className="h-8 w-px bg-muted-foreground/20 hidden md:block" />
          <Badge className="px-3 py-1 bg-primary text-white border-none uppercase text-[10px] tracking-widest font-bold">Confidential</Badge>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi, i) => (
          <Card key={i} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow bg-white">
            <CardContent className="p-5 space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{kpi.label}</span>
              </div>
              <div className="text-2xl font-black text-foreground">{kpi.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="snapshot" className="space-y-8" onValueChange={setActiveTab}>
        <div className="sticky top-4 z-50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/80 backdrop-blur-md p-1.5 rounded-2xl shadow-lg border border-white/20">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full md:w-auto h-auto p-0 bg-transparent gap-1">
              <TabsTrigger value="snapshot" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl flex gap-2 py-3 px-6 transition-all font-bold text-xs uppercase tracking-tight">
                <LayoutDashboard className="h-4 w-4" /> Overview
              </TabsTrigger>
              <TabsTrigger value="stp" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl flex gap-2 py-3 px-6 transition-all font-bold text-xs uppercase tracking-tight">
                <Target className="h-4 w-4" /> Strategy & STP
              </TabsTrigger>
              <TabsTrigger value="insights" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl flex gap-2 py-3 px-6 transition-all font-bold text-xs uppercase tracking-tight">
                <Search className="h-4 w-4" /> Market Research
              </TabsTrigger>
              <TabsTrigger value="decision" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl flex gap-2 py-3 px-6 transition-all font-bold text-xs uppercase tracking-tight">
                <ShieldCheck className="h-4 w-4" /> Implementation
              </TabsTrigger>
            </TabsList>
            
            <div className="hidden md:flex items-center gap-6 px-6">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Simulation Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab 1: Executive Snapshot & Extension Fit */}
        <TabsContent value="snapshot" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-none shadow-md overflow-hidden bg-white">
              <CardHeader className="bg-muted/30 pb-4">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl font-black">Market Opportunity Gap</CardTitle>
                    <CardDescription className="text-xs uppercase font-bold tracking-widest">Growth Expansion Strategy</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 uppercase text-[9px] font-black tracking-widest">High Potential</Badge>
                </div>
              </CardHeader>
              <CardContent className="h-[320px] pt-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[{ name: 'Delivery Market', value: 85, color: '#E31B23' }, { name: 'Frozen Market', value: 65, color: '#222' }]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} fontWeight="bold" />
                    <YAxis label={{ value: 'Market Size ($B)', angle: -90, position: 'insideLeft', fontSize: 10, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: '#f8f8f8' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="value" fill="#E31B23" radius={[8, 8, 0, 0]} barSize={60} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-primary border-none shadow-xl flex flex-col justify-center items-center text-center p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <ArrowUpRight className="h-32 w-32" />
              </div>
              <TrendingUp className="h-16 w-16 mb-6 opacity-80" />
              <h3 className="text-6xl font-black mb-2 tracking-tighter">350%</h3>
              <p className="text-sm font-black uppercase tracking-[0.3em] opacity-90">Growth Multiplier</p>
              <div className="mt-8 flex flex-col items-center gap-2 bg-black/20 px-6 py-3 rounded-2xl w-full">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Category Insight</span>
                <span className="text-xs font-bold leading-relaxed">Untapped frozen category captures occasions lost to grocery rivals.</span>
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-black uppercase tracking-widest border-l-4 border-primary pl-3">Strategic Rationale & Fit</h3>
            <ExtensionFit />
          </div>
        </TabsContent>

        {/* Tab 2: Strategy & STP */}
        <TabsContent value="stp" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-xl font-black">Existing Portfolio Segmentation</CardTitle>
                <CardDescription className="text-xs font-bold uppercase tracking-widest">Performance Metrics per Segment</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={existingSegmentation}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                    <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} fontWeight="bold" />
                    <YAxis axisLine={false} tickLine={false} fontSize={10} />
                    <Tooltip cursor={{ fill: '#f8f8f8' }} />
                    <Legend iconType="circle" />
                    <Bar dataKey="size" name="Market Size" fill="#E31B23" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="profitability" name="Profit Potential" fill="#222" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <PerceptualMap />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-md overflow-hidden">
              <CardHeader className="bg-primary/5">
                <CardTitle className="text-xl font-black">ReadyBake Strategy Funnel</CardTitle>
                <CardDescription className="text-xs font-bold uppercase tracking-widest">Primary Target Allocation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">
                    <span>Segment B: Backup Planners</span>
                    <Badge className="bg-primary text-white font-black text-[9px]">PRIMARY (45%)</Badge>
                  </div>
                  <Progress value={45} className="h-3 bg-primary/10" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                    <span>Segment A: Convenience Seekers</span>
                    <Badge variant="secondary" className="font-black text-[9px]">35%</Badge>
                  </div>
                  <Progress value={35} className="h-3 bg-muted" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                    <span>Segment C: Access Constrained</span>
                    <Badge variant="secondary" className="font-black text-[9px]">20%</Badge>
                  </div>
                  <Progress value={20} className="h-3 bg-muted" />
                </div>
                
                <div className="bg-muted/50 p-4 rounded-xl border-l-4 border-primary mt-8">
                  <h4 className="font-black text-[10px] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-primary" />
                    Targeting Decision Matrix
                  </h4>
                  <p className="text-xs text-muted-foreground font-medium italic">
                    ReadyBake prioritizes "Backup Planners" to capture unplanned hunger occasions without cannibalizing high-margin delivery "Celebration" orders.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="flex flex-col border-none shadow-lg bg-white overflow-hidden">
              <div className="h-2 w-full bg-primary" />
              <CardHeader className="text-center pt-10">
                <div className="mx-auto bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Zap className="text-primary h-6 w-6" />
                </div>
                <CardTitle className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground">Positioning Statement</CardTitle>
              </CardHeader>
              <CardContent className="text-center px-10 pb-12 space-y-6">
                <h3 className="text-4xl font-black text-foreground uppercase tracking-tighter italic leading-none">
                  "DOMINO'S WHEN YOU NEED IT <span className="text-primary">NOW.</span>"
                </h3>
                <p className="text-sm max-w-sm mx-auto text-muted-foreground font-medium">
                  Positioning ReadyBake as the premium, reliable backup in the freezer. Leveraging brand trust and speed (3-min prep) to command a premium over mass-market frozen rivals.
                </p>
                <div className="pt-4 flex justify-center gap-2">
                  <Badge variant="outline" className="text-[9px] uppercase font-black">Speed Focused</Badge>
                  <Badge variant="outline" className="text-[9px] uppercase font-black">Quality First</Badge>
                  <Badge variant="outline" className="text-[9px] uppercase font-black">Backup Utility</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 3: Market Research */}
        <TabsContent value="insights" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-xl font-black">Segment Propensity to Purchase</CardTitle>
                <CardDescription className="text-xs font-bold uppercase tracking-widest">Likelihood-to-Try (Likert Scale 1-10)</CardDescription>
              </CardHeader>
              <CardContent>
                <LikelihoodChart />
              </CardContent>
            </Card>
            <ResearchHeatmap />
          </div>
          <div className="pt-4">
            <h3 className="text-lg font-black uppercase tracking-widest border-l-4 border-primary pl-3 mb-4">GenAI Research Synthesis</h3>
            <QualitativeInsights />
          </div>
        </TabsContent>

        {/* Tab 4: Implementation & Risk */}
        <TabsContent value="decision" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="space-y-4">
            <h3 className="text-lg font-black uppercase tracking-widest border-l-4 border-primary pl-3">4P Marketing Mix Implementation</h3>
            <MarketingPlan />
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-black uppercase tracking-widest border-l-4 border-primary pl-3">Cannibalization Risk Monitoring</h3>
            <RiskAssessment />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-black uppercase tracking-widest border-l-4 border-primary pl-3">Final Strategic Recommendations</h3>
            <FinalRecommendations />
          </div>
        </TabsContent>
      </Tabs>

      {/* Footer Branding */}
      <div className="pt-12 border-t border-muted-foreground/20 text-center text-muted-foreground space-y-3 pb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Pizza className="h-4 w-4 text-primary/50" />
          <p className="text-[10px] font-black uppercase tracking-[0.4em]">Domino's Strategic Planning Division</p>
        </div>
        <p className="text-[9px] font-bold uppercase tracking-widest opacity-60">© 2024 Proprietary MBA Research Framework | Strategy Deep-Dive Version 2.0</p>
        <div className="flex justify-center gap-6 mt-4">
          <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest"><ShieldCheck className="h-3.5 w-3.5 text-green-600" /> Compliance Verified</span>
          <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest"><Activity className="h-3.5 w-3.5 text-primary" /> Real-Time Analytics</span>
          <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest"><FileText className="h-3.5 w-3.5 text-blue-600" /> Boardroom Optimized</span>
        </div>
      </div>
    </div>
  );
}
