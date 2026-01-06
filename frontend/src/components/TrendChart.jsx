import React, { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { generateHistoricalData, generatePredictiveData } from '../mockData'

export default function TrendChart() {
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    // Initial data load
    const historical = generateHistoricalData()
    const predictive = generatePredictiveData()
    setChartData([...historical, ...predictive])

    // Simulate live updates every 2 seconds
    const interval = setInterval(() => {
      const historical = generateHistoricalData()
      const predictive = generatePredictiveData()
      setChartData([...historical, ...predictive])
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-slate-900/95 backdrop-blur-md border border-primary/30 rounded-lg p-3 shadow-xl">
          <p className="text-xs text-slate-400 mb-2">{data.time}</p>
          {data.actualCount !== null && (
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-0.5 bg-primary" />
              <span className="text-sm font-bold text-white">Actual Count: {data.actualCount.toFixed(1)}</span>
            </div>
          )}
          {data.predictedCount !== null && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-primary border-t-2 border-dashed border-primary" />
              <span className="text-sm font-bold text-primary">Predicted Count: {data.predictedCount.toFixed(1)}</span>
            </div>
          )}
        </div>
      )
    }
    return null
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white/85 dark:bg-[#101a23]/75 backdrop-blur-md shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Predictive Analytics</h3>
          <p className="text-xs text-slate-500 dark:text-[#90adcb] uppercase tracking-wider font-medium">30-Second Future Projection</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-0.5 bg-primary" />
            <span className="text-xs text-slate-600 dark:text-[#90adcb]">History</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-0.5 border-t-2 border-dashed border-primary" />
            <span className="text-xs text-slate-600 dark:text-[#90adcb]">Prediction</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-0.5 bg-danger" />
            <span className="text-xs text-slate-600 dark:text-[#90adcb]">Critical (15)</span>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
            <XAxis 
              dataKey="time" 
              stroke="#94A3B8" 
              fontSize={11}
              tickLine={false}
            />
            <YAxis 
              stroke="#94A3B8" 
              fontSize={11}
              tickLine={false}
              domain={[0, 20]}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Critical threshold line */}
            <ReferenceLine 
              y={15} 
              stroke="#EF4444" 
              strokeWidth={2}
              strokeDasharray="0"
              label={{ 
                value: 'Critical Limit', 
                position: 'right',
                fill: '#EF4444',
                fontSize: 11,
                fontWeight: 'bold'
              }}
            />
            
            {/* Historical data - solid cyan line */}
            <Line
              type="monotone"
              dataKey="actualCount"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ fill: '#3B82F6', r: 4 }}
              activeDot={{ r: 6 }}
              connectNulls={false}
            />
            
            {/* Predicted data - dashed cyan line */}
            <Line
              type="monotone"
              dataKey="predictedCount"
              stroke="#3B82F6"
              strokeWidth={3}
              strokeDasharray="8 4"
              dot={{ fill: '#3B82F6', r: 4, strokeDasharray: '0' }}
              activeDot={{ r: 6 }}
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-[#90adcb]">
        <span className="material-symbols-outlined text-sm text-primary">psychology</span>
        <span>AI Model: Linear Regression | Confidence: 94% | Next Update: 2s</span>
      </div>
    </div>
  )
}