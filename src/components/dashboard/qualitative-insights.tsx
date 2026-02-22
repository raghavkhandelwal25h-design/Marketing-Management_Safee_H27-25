"use client"

import React, { useState } from 'react';
import { extractQualitativeInsights, type ExtractQualitativeInsightsOutput } from '@/ai/flows/extract-qualitative-insights';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Loader2, Zap, Utensils, Pizza } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const defaultData = `Consumers often view Domino's as a 'treat' for celebrations. However, they frequently settle for competitors like ITC or McCain during a quick midweek backup meal because delivery feels too 'eventful' or expensive for a single person. There is skepticism about frozen pizza quality, but high brand trust in Domino's dough technology. People want the 'Domino's taste' without the 30-minute wait or delivery premium when they are just hungry and tired.`;

export function QualitativeInsights() {
  const [data, setData] = useState<ExtractQualitativeInsightsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState(defaultData);

  const handleExtract = async () => {
    setLoading(true);
    try {
      const result = await extractQualitativeInsights({ qualitativeData: input });
      setData(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const freqMap = { High: 100, Medium: 60, Low: 30 };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Research & Sentiment Analysis</CardTitle>
          <CardDescription>Analyze interview transcripts or survey feedback using GenAI</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[100px]"
            placeholder="Paste research data here..."
          />
          <Button onClick={handleExtract} disabled={loading} className="w-full">
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
            Extract Qualitative Strategic Insights
          </Button>
        </CardContent>
      </Card>

      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Thematic Frequency Chart</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.thematicFrequencyChart.map(t => ({ ...t, score: freqMap[t.frequency as keyof typeof freqMap] }))} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="theme" type="category" width={150} fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#E31B23" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Pizza className="mr-2 h-5 w-5" /> Core Insight Box
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl font-semibold italic">"{data.coreInsightBox}"</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Occasion-Based Brand Architecture</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-lg text-center border-l-4 border-primary">
                  <h4 className="font-bold mb-1">Domino's Delivery</h4>
                  <p className="text-sm">{data.occasionVisualization.delivery}</p>
                  <Badge variant="outline" className="mt-2">Celebration</Badge>
                </div>
                <div className="p-4 bg-muted rounded-lg text-center border-l-4 border-black">
                  <h4 className="font-bold mb-1">Domino's ReadyBake</h4>
                  <p className="text-sm">{data.occasionVisualization.readyBake}</p>
                  <Badge variant="outline" className="mt-2">Utility/Backup</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
