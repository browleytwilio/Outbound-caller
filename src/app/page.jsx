"use client"
import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Architecture from '../components/Architecture'
import ValueAssessment from '../components/ValueAssessment'
import ApacMatrix from '../components/ApacMatrix'
import UseCases from '../components/UseCases'
import PainPoints from '../components/PainPoints'

export default function Page() {
  const [current, setCurrent] = useState('architecture')

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar current={current} setCurrent={setCurrent} />

      <main className="flex-1 overflow-y-auto relative bg-slate-50/50">
        <div className="md:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-20 shadow-sm">
          <h1 className="text-lg font-bold" style={{ color: 'var(--twilio-red)' }}>Twilio SA '26</h1>
          <select value={current} onChange={e => setCurrent(e.target.value)} className="bg-slate-100 border-none text-sm rounded px-3 py-1.5 focus:ring-2 focus:ring-red-500 max-w-[160px] font-medium">
            <option value="architecture">1. Architecture</option>
            <option value="use-cases">2. Workflows</option>
            <option value="pain-points">3. CFO Justification</option>
            <option value="value-assessment">4. BVA Engine</option>
            <option value="apac-map">5. APAC Matrix</option>
          </select>
        </div>

        <div className="max-w-7xl mx-auto p-6 md:p-10 pb-24">
          {current === 'architecture' && <Architecture />}
          {current === 'value-assessment' && <ValueAssessment />}
          {current === 'apac-map' && <ApacMatrix />}
          {current === 'use-cases' && <UseCases />}
          {current === 'pain-points' && <PainPoints />}
        </div>
      </main>
    </div>
  )
}
