"use client"
import React, { useState } from 'react'
import { archData } from '../lib/data'
import { Card } from '@/components/ui/card'

function Node({ k, d, active, onClick }) {
  return (
    <div onClick={() => onClick(k)} className={`arch-node ${active ? 'active' : ''} bg-slate-50 p-4 rounded-xl w-44 text-center border border-slate-200 relative cursor-pointer`}> 
      <div className="text-3xl mb-2">{d.icon}</div>
      <div className="text-sm font-bold text-slate-800">{d.title.split(':')[0]}</div>
      <div className="text-[10px] text-slate-500 uppercase mt-1 font-semibold">{d.subtitle}</div>
    </div>
  )
}

export default function Architecture() {
  const keys = Object.keys(archData)
  const [active, setActive] = useState('dwh')

  const data = archData[active]

  return (
    <section id="architecture" className="fade-in block">
      <header className="mb-8">
        <div className="inline-block bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded uppercase tracking-widest mb-3">Architectural Blueprint</div>
        <h2 className="text-3xl font-bold" style={{ color: 'var(--twilio-dark)' }}>The 2026 CEP Orchestration Stack</h2>
        <p className="mt-4 text-slate-600 max-w-5xl text-lg leading-relaxed">Click the nodes below to reveal technical payloads and micro-sequences.</p>
      </header>

      <Card className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-200 mb-8 overflow-x-auto">
        <div className="flex flex-wrap gap-4 items-center justify-start min-w-[650px]">
          {keys.map(k => <Node key={k} k={k} d={archData[k]} active={k === active} onClick={setActive} />)}
        </div>
      </Card>

      <Card id="arch-details-panel" className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="fade-in grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-8">
          <div className="p-6 border-b lg:border-b-0 lg:border-r border-slate-100">
            <div className="flex items-center mb-6">
              <span className="text-4xl mr-4">{data.icon}</span>
              <div>
                <h3 className="text-2xl font-bold" style={{ color: 'var(--twilio-dark)' }}>{data.title}</h3>
                <p className="text-xs font-bold tracking-widest uppercase mt-1" style={{ color: 'var(--twilio-red)' }}>{data.subtitle}</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">{data.desc}</p>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Micro-Sequence Execution</h4>
            <div className="micro-seq">
              {data.sequence.map((s, i) => <div key={i} className="micro-seq-item">{s}</div>)}
            </div>
            <div className="mt-6 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 flex items-center"><span className="mr-2">🔒</span> Security & Compliance Posture</h4>
              <p className="text-xs text-slate-600">{data.security}</p>
            </div>
          </div>
          <div className="bg-slate-900 p-6 flex flex-col h-full rounded-b-xl lg:rounded-r-xl lg:rounded-bl-none">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center"><span className="mr-2 text-emerald-400">⚡</span> {data.payloadTitle}</h4>
            <pre className="text-sm font-mono text-slate-300 bg-black bg-opacity-40 p-5 rounded-xl overflow-x-auto border border-slate-700 shadow-inner flex-1 leading-relaxed"><code>{data.payload}</code></pre>
          </div>
        </div>
      </Card>
    </section>
  )
}
