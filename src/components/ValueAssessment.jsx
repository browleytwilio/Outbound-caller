"use client"
import React, { useState, useMemo, useEffect } from 'react'
import BvaChart from './BvaChart'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

function Input({ label, id, value, onChange, prefix, suffix, type='number' }) {
  return (
    <div className="calc-input-group">
      <label className="calc-label">{label}</label>
      <span className="calc-icon-left">{prefix}</span>
      <input id={id} type={type} value={value} onChange={e => onChange(Number(e.target.value)||0)} className="calc-input" />
      {suffix ? <span className="calc-icon-right">{suffix}</span> : null}
    </div>
  )
}

export default function ValueAssessment() {
  const [mode, setMode] = useState('collections')

  // collections state
  const [colVolume, setColVolume] = useState(50000)
  const [colBalance, setColBalance] = useState(450)
  const [colRpc, setColRpc] = useState(12)
  const [colPtp, setColPtp] = useState(15)
  const [colCost, setColCost] = useState(4.5)

  // sales state
  const [salesVolume, setSalesVolume] = useState(3000)
  const [salesAcv, setSalesAcv] = useState(15000)
  const [salesConnect, setSalesConnect] = useState(15)
  const [salesMeet, setSalesMeet] = useState(20)
  const [salesClose, setSalesClose] = useState(25)
  const [salesSdrCost, setSalesSdrCost] = useState(8000)
  const [salesSdrCap, setSalesSdrCap] = useState(500)

  const calcCollections = () => {
    const vol = colVolume; const bal = colBalance; const rpc = colRpc/100; const ptp = colPtp/100; const costPerAccount = colCost
    const twilioRpc = 0.35, twilioPtp = 0.18, twilioCostPerAccount = 0.45
    const currentRev = vol * rpc * ptp * bal
    const newRev = vol * twilioRpc * twilioPtp * bal
    const revLift = Math.max(0, newRev - currentRev)
    const currentCost = vol * costPerAccount
    const newCost = vol * twilioCostPerAccount
    const costSavings = Math.max(0, currentCost - newCost)
    return { currentRev, newRev, currentCost, newCost, revLift, costSavings }
  }

  const calcSales = () => {
    const leads = salesVolume; const acv = salesAcv; const connect = salesConnect/100; const meet = salesMeet/100; const close = salesClose/100; const sdrCost = salesSdrCost; const sdrCap = salesSdrCap
    const twilioConnect = 0.40, twilioMeet = 0.25, twilioCostPerLead = 1.5
    const currentRev = leads * connect * meet * close * acv
    const newRev = leads * twilioConnect * twilioMeet * close * acv
    const revLift = Math.max(0, newRev - currentRev)
    const requiredSdrs = Math.ceil(leads / sdrCap)
    const currentCost = requiredSdrs * sdrCost
    const newCost = leads * twilioCostPerLead
    const costSavings = Math.max(0, currentCost - newCost)
    return { currentRev, newRev, currentCost, newCost, revLift, costSavings }
  }

  const values = useMemo(() => (mode === 'collections' ? calcCollections() : calcSales()), [mode, colVolume, colBalance, colRpc, colPtp, colCost, salesVolume, salesAcv, salesConnect, salesMeet, salesClose, salesSdrCost, salesSdrCap])

  useEffect(() => {
    // nothing extra for now
  }, [values])

  const formatExactCurrency = (num) => '$' + Math.round(num).toLocaleString()

  return (
    <section id="value-assessment" className="fade-in">
      <header className="mb-8">
        <div className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide mb-3">Enterprise Financial Modeling</div>
        <h2 className="text-3xl font-bold" style={{ color: 'var(--twilio-dark)' }}>Business Value Assessment (BVA) Engine</h2>
      </header>
      <div role="tablist" aria-label="BVA Mode" className="flex border-b border-slate-200 mb-8">
        <Button variant={mode==='collections' ? 'default' : 'ghost'} onClick={() => setMode('collections')} aria-pressed={mode==='collections'} className="px-6 py-3 text-sm">🏦 Financial Collections Model</Button>
        <Button variant={mode==='sales' ? 'default' : 'ghost'} onClick={() => setMode('sales')} aria-pressed={mode==='sales'} className="px-6 py-3 text-sm">🚀 B2B Sales Velocity Model</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <h3 className="font-bold text-slate-800 text-lg">Baseline Inputs</h3>
            <Button variant="ghost" onClick={() => { /* reset */ setColVolume(50000); setColBalance(450); setColRpc(12); setColPtp(15); setColCost(4.5); setSalesVolume(3000); setSalesAcv(15000); setSalesConnect(15); setSalesMeet(20); setSalesClose(25); setSalesSdrCost(8000); setSalesSdrCap(500); }} className="text-xs font-semibold text-slate-400">Reset Defaults</Button>
          </div>

          {mode === 'collections' ? (
            <div>
              <Input label="Monthly Accounts in Arrears" id="col-volume" value={colVolume} onChange={setColVolume} prefix="#" />
              <Input label="Avg. Outstanding Balance" id="col-balance" value={colBalance} onChange={setColBalance} prefix="$" />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Current RPC" id="col-rpc" value={colRpc} onChange={setColRpc} suffix="%" />
                <Input label="Current PTP" id="col-ptp" value={colPtp} onChange={setColPtp} suffix="%" />
              </div>
              <Input label="Current Cost Per Account" id="col-cost" value={colCost} onChange={setColCost} prefix="$" />
            </div>
          ) : (
            <div>
              <Input label="Monthly Leads" id="sales-volume" value={salesVolume} onChange={setSalesVolume} prefix="#" />
              <Input label="ACV" id="sales-acv" value={salesAcv} onChange={setSalesAcv} prefix="$" />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Connect Rate" id="sales-connect" value={salesConnect} onChange={setSalesConnect} suffix="%" />
                <Input label="Meet Conv" id="sales-meet" value={salesMeet} onChange={setSalesMeet} suffix="%" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input label="Cost/SDR" id="sales-sdr-cost" value={salesSdrCost} onChange={setSalesSdrCost} prefix="$" />
                <Input label="Leads/SDR" id="sales-sdr-cap" value={salesSdrCap} onChange={setSalesSdrCap} prefix="#" />
              </div>
              <Input label="Close Rate" id="sales-close" value={salesClose} onChange={setSalesClose} suffix="%" />
            </div>
          )}
        </div>

        <div className="lg:col-span-8 space-y-6 flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-slate-900 border-none shadow-lg text-white">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1" id="out-rev-label">Net New Debt Recovered / Mo</p>
              <div className="text-4xl font-black text-emerald-400 my-2">+{formatExactCurrency(values.revLift)}</div>
            </Card>
            <Card className="bg-slate-800 border-none shadow-lg text-white">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">OpEx Cost Savings / Mo</p>
              <div className="text-4xl font-black text-sky-400 my-2">+{formatExactCurrency(values.costSavings)}</div>
            </Card>
          </div>
          <Card className="flex-1 flex flex-col">
            <div className="flex justify-between mb-4 p-6 pt-0">
              <h3 className="font-bold text-slate-800 text-xl">Annualized ROI</h3>
              <div className="text-2xl font-black text-emerald-600">{formatExactCurrency((values.revLift + values.costSavings) * 12)}</div>
            </div>
            <div className="chart-container flex-1 min-h-[300px] p-6 pt-0"><BvaChart cRev={values.currentRev} nRev={values.newRev} cCost={values.currentCost} nCost={values.newCost} mode={mode} /></div>
          </Card>
        </div>
      </div>
    </section>
  )
}
