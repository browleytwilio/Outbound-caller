"use client"
import React from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Sidebar({ current, setCurrent }) {
  const items = [
    { id: 'architecture', label: '1. Technical Architecture' },
    { id: 'use-cases', label: '2. Execution Workflows' },
    { id: 'pain-points', label: '3. CFO Business Justification' },
    { id: 'value-assessment', label: '4. Value Assessment Engine' },
    { id: 'apac-map', label: '5. APAC Regulatory Matrix' }
  ]

  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col hidden md:flex shadow-sm z-10 flex-shrink-0">
      <div className="p-6 border-b border-slate-100">
        <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--twilio-dark)' }}>Twilio <span style={{ color: 'var(--twilio-red)' }}>Solutions Arch</span></h1>
        <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Intelligent Outbound 2026</p>
        <Card className="mt-4 bg-slate-50 text-xs text-slate-600 p-3 rounded-lg border-slate-200 leading-relaxed">
          <div><strong>Role Context:</strong> Enterprise SA</div>
          <div><strong>Region:</strong> Asia Pacific (APAC)</div>
          <div><strong>Tech Focus:</strong> Segment, Relay, Copilot</div>
        </Card>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          {items.map(i => (
            <li key={i.id}>
              <Button variant={current===i.id ? 'default' : 'ghost'} onClick={() => setCurrent(i.id)} className={`w-full justify-start px-6 py-3 text-sm ${current===i.id ? 'nav-active' : 'text-slate-600 hover:bg-slate-50'}`}>
                {i.label}
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
