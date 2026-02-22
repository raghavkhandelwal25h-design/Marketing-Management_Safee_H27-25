"use client"

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';
import { likelihoodToTry, pricingComparison, marketingMix } from '@/lib/data';

const COLORS = ['#E31B23', '#222222', '#B30000', '#666666'];

export function LikelihoodChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={likelihoodToTry} layout="vertical" margin={{ left: 50, right: 30 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" domain={[0, 10]} />
        <YAxis dataKey="segment" type="category" width={100} />
        <Tooltip />
        <Bar dataKey="likelihood" fill="#E31B23" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PricingChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={pricingComparison}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="price" name="ReadyBake Price" fill="#E31B23" />
        <Bar dataKey="competitor" name="Frozen Competitor" fill="#666" />
        <Bar dataKey="delivery" name="Domino's Delivery" fill="#222" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PromotionPie() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={marketingMix.promotion}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {marketingMix.promotion.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend verticalAlign="bottom" height={36}/>
      </PieChart>
    </ResponsiveContainer>
  );
}
