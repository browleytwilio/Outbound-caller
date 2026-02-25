"use client"
import React from 'react'
import { Card } from '@/components/ui/card'

export default function PainPoints() {
  return (
    <section id="pain-points" className="fade-in">
      <header className="mb-10">
        <div className="inline-block bg-orange-100 text-orange-900 text-xs font-bold px-3 py-1.5 rounded uppercase tracking-widest mb-3">Executive Summary</div>
        <h2 className="text-3xl font-bold" style={{ color: 'var(--twilio-dark)' }}>The Financial Justification for Change</h2>
      </header>

      <Card className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden mb-12">
        <div className="bg-slate-900 px-6 py-4 border-b border-slate-800">
          <h3 className="text-white font-bold text-lg flex items-center"><span className="mr-2">📊</span> Enterprise Financial Impact Matrix</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-600">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-5 font-bold">Business Liability / Pain Point</th>
                <th className="px-6 py-5 font-bold">The Legacy Cost (Status Quo)</th>
                <th className="px-6 py-5 font-bold text-emerald-700 bg-emerald-50">Twilio 2026 Resolution</th>
                <th className="px-6 py-5 font-bold">EBITDA / KPI Impact</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b border-slate-100">
                <td className="px-6 py-5 font-bold text-slate-900 flex items-start"><span className="text-xl mr-3 leading-none">🚫</span> <div>CAC Multiplier<div className="text-xs font-normal text-slate-500 mt-1">Due to "Spam Likely"</div></div></td>
                <td className="px-6 py-5">Carriers block 65%+ of outbound calls. Effective CAC skyrockets as marketing spend is wasted on unreachable leads.</td>
                <td className="px-6 py-5 bg-emerald-50 font-medium text-slate-800"><strong>Enhanced Branded Calling</strong> natively bypasses STIR/SHAKEN filters by cryptographically signing the call.</td>
                <td className="px-6 py-5 font-bold text-emerald-600">+250% RPC <br/><span className="text-xs text-slate-500 font-normal">Lowers blended CAC.</span></td>
              </tr>
              <tr className="bg-white border-b border-slate-100">
                <td className="px-6 py-5 font-bold text-slate-900 flex items-start"><span className="text-xl mr-3 leading-none">⏳</span> <div>Opportunity Cost<div className="text-xs font-normal text-slate-500 mt-1">Due to 24h+ Latency</div></div></td>
                <td className="px-6 py-5">Legacy infrastructure relies on CSV uploads. Prospect intent decays by 400% within the first 5 minutes.</td>
                <td className="px-6 py-5 bg-emerald-50 font-medium text-slate-800"><strong>Segment Zero-Copy</strong> triggers APIs directly from Snowflake in &lt;200ms. Contact occurs while intent peaks.</td>
                <td className="px-6 py-5 font-bold text-emerald-600">3x Conversion <br/><span className="text-xs text-slate-500 font-normal">Accelerates Pipeline.</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  )
}
