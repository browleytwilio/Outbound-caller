"use client"
import React from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function BvaChart({ cRev = 0, nRev = 0, cCost = 0, nCost = 0, mode = 'collections' }) {
  const revLabel = mode === 'collections' ? 'Recovered Debt / Mo' : 'Created ACV / Mo'
  const data = {
    labels: ['Current Baseline', 'Twilio 2026 Engine'],
    datasets: [
      { label: revLabel, data: [cRev, nRev], backgroundColor: '#10b981', borderRadius: 6 },
      { label: 'OpEx / Cost', data: [cCost, nCost], backgroundColor: '#f43f5e', borderRadius: 6 }
    ]
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top' }, tooltip: { enabled: true } },
    scales: { y: { beginAtZero: true } }
  }

  return (
    <div className="chart-container min-h-[260px]">
      <Bar data={data} options={options} />
    </div>
  )
}
