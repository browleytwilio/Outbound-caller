"use client"
import React, { useState } from 'react'
import { countryData } from '../lib/data'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function ApacMatrix() {
  const keys = Object.keys(countryData)
  const [active, setActive] = useState('AU')
  const data = countryData[active]

  return (
    <section id="apac-map" className="fade-in">
      <header className="mb-10">
        <div className="inline-block bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1.5 rounded uppercase tracking-widest mb-3">Hyper-Local Compliance & Edge</div>
        <h2 className="text-3xl font-bold" style={{ color: 'var(--twilio-dark)' }}>APAC 2026 Architectural Matrix</h2>
        <p className="mt-4 text-slate-600 max-w-5xl text-lg leading-relaxed">Select a market to view the precise regulatory drivers and Twilio technical counter-measures.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-3 grid grid-cols-1 gap-2 content-start pr-2 overflow-y-auto max-h-[800px]" style={{ scrollbarWidth: 'thin' }}>
          {keys.map(k => (
            <Button key={k} variant={active===k ? 'default' : 'ghost'} onClick={() => setActive(k)} aria-pressed={active===k} className={`w-full justify-start p-3 text-sm font-bold bg-white border rounded-lg text-left transition-all ${active===k ? 'ring-2 ring-red-500 bg-slate-50 shadow-inner' : 'shadow-sm'}`}>
              <span className="mr-2 text-lg">{countryData[k].flag}</span> {countryData[k].name}
            </Button>
          ))}
        </div>

        <div className="lg:col-span-9">
          <Card className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 px-8 py-6 flex items-center justify-between border-b border-slate-800 relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10 text-9xl -mt-4 -mr-4 pointer-events-none">{data.flag}</div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white flex items-center"><span className="mr-4 drop-shadow-md">{data.flag}</span> <span>{data.name}</span></h3>
                <div className="mt-2 text-slate-400 text-sm font-medium tracking-wide">{data.subtitle}</div>
              </div>
            </div>

            <div className="p-8 space-y-8 bg-slate-50/50">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-rose-50 border-b border-rose-100 flex justify-between items-center">
                  <h4 className="text-xs font-bold text-rose-800 uppercase tracking-widest flex items-center"><span className="mr-2 text-lg">⚖️</span> 2026 Regulatory & Legal Driver</h4>
                  <span className="text-[10px] font-bold bg-rose-200 text-rose-800 px-2 py-0.5 rounded uppercase">Risk Factor</span>
                </div>
                <div className="p-5">
                  <p className="text-sm text-slate-700 leading-relaxed font-medium mb-4">{data.reg}</p>
                  <div className="bg-slate-900 rounded-lg p-4 relative">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center"><span className="mr-1">🛡️</span> The Twilio Architecture Solve</h5>
                    <p className="text-sm text-emerald-400 font-mono leading-relaxed">{data.twilioReg}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="px-5 py-3 bg-blue-50 border-b border-blue-100">
                    <h4 className="text-xs font-bold text-blue-800 uppercase tracking-widest flex items-center"><span className="mr-2 text-lg">📱</span> Channel Penetration</h4>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <ul className="space-y-3 mb-6 text-sm">
                      {data.channels.map((c,i) => (
                        <li key={i} className="flex justify-between items-center border-b border-slate-100 pb-2">
                          <span className="text-slate-700 font-medium">{c.label}</span>
                          <span className={`text-[11px] px-2 py-0.5 rounded uppercase tracking-wide ${c.style}`}>{c.val}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bg-slate-50 p-3 rounded border border-slate-200">
                      <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Twilio Orchestration API</h5>
                      <p className="text-xs text-slate-700 font-medium">{data.twilioChannel}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="px-5 py-3 bg-purple-50 border-b border-purple-100">
                    <h4 className="text-xs font-bold text-purple-800 uppercase tracking-widest flex items-center"><span className="mr-2 text-lg">🤖</span> AI & Localization Specs</h4>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="text-sm text-slate-700 leading-relaxed mb-6">{data.ai}</p>
                    <div className="bg-slate-50 p-3 rounded border border-slate-200">
                      <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Twilio ConversationRelay</h5>
                      <p className="text-xs text-slate-700 font-medium">{data.twilioAi}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
