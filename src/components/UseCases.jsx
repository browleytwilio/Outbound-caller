"use client"
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function UseCases() {
  const [active, setActive] = useState('collections')

  return (
    <section id="use-cases" className="fade-in">
      <header className="mb-8">
        <div className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide mb-3">Execution Reality</div>
        <h2 className="text-3xl font-bold" style={{ color: 'var(--twilio-dark)' }}>Operational Workflows</h2>
      </header>

      <div role="tablist" aria-label="Use case selector" className="flex border-b border-slate-200 mb-8">
        <Button variant={active==='collections' ? 'default' : 'ghost'} onClick={() => setActive('collections')} aria-pressed={active==='collections'} className="px-6 py-3 text-sm">🏦 FinServ Collections (DPD 1-15)</Button>
        <Button variant={active==='sales' ? 'default' : 'ghost'} onClick={() => setActive('sales')} aria-pressed={active==='sales'} className="px-6 py-3 text-sm">🚀 B2B SaaS Sales Velocity</Button>
      </div>

      <div>
        {active === 'collections' && (
          <div id="content-collections" className="use-case-content block fade-in">
            <Card className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-6 text-xl">The Automated Collections Workflow</h3>
                <p className="text-slate-600"><em>{'Data-driven, zero-copy ingestion triggers rapid outbound while customer intent is high. Segment -> Compliance Preflight -> ConversationRelay or RCS.'}</em></p>
              </Card>
          </div>
        )}

        {active === 'sales' && (
          <div id="content-sales" className="use-case-content block fade-in">
            <Card className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-6 text-xl">The Sales Workflow</h3>
                <p className="text-slate-600"><em>{'Event-driven sales outreach with conversational AI and branded calling to maximize connect and conversion velocity.'}</em></p>
              </Card>
          </div>
        )}
      </div>
    </section>
  )
}
