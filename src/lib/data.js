export const archData = {
  dwh: {
    title: "Source: Zero-Copy DWH",
    subtitle: "Segment Profiles Sync",
    icon: "☁️",
    desc: "Legacy dialers rely on brittle CSV batch extracts (ETL). In 2026, Twilio Segment natively connects directly to Snowflake/Databricks Materialized Views via Reverse ETL (Zero-Copy Architecture).",
    sequence: [
      "Data Eng teams create Materialized Views in Snowflake mapping to standard Twilio Identity specs.",
      "Segment queries the view based on sync-frequency (or streaming CDC for Databricks).",
      "Only the diffs/deltas are transmitted to Twilio's edge, completely eliminating the 24-hour data latency tax."
    ],
    security: "Data never persists in intermediate states. Complies with strict Data Residency (PDP) by querying only local DWH instances.",
    payloadTitle: "Snowflake DDL (Example)",
    payload: `CREATE MATERIALIZED VIEW twilio_outbound_queue AS\nSELECT user_id, phone_e164, acv_tier, churn_risk_score FROM core.enterprise_users WHERE churn_risk_score > 0.85;`
  },
  segment: {
    title: "Engine: Segment Unify",
    subtitle: "Event-Triggered Journeys",
    icon: "📊",
    desc: "Once the delta is ingested, Segment acts as the central state machine. It resolves identity across devices (Web, App, DWH) and executes 'Journeys' logic.",
    sequence: [
      "Segment ingests the <Cart_Abandoned> or <Payment_Failed> event.",
      "Identity Resolution merges this with the known DWH profile.",
      "Segment instantly evaluates Journey criteria. If met, it fires an HTTP Webhook to the Twilio AI Triage layer."
    ],
    security: "Idempotency keys ensure events are processed exactly once. PII is tokenized.",
    payloadTitle: "Segment -> Twilio Webhook JSON",
    payload: `{"type":"track","event":"High_Intent_Lead","userId":"usr_98231x","traits":{"phone":"+61412345678","acv_tier":"Enterprise","propensity_score":0.92}}`
  },
  orchestrator: {
    title: "Logic: AI Triage & Compliance",
    subtitle: "Twilio Serverless",
    icon: "🧠",
    desc: "Before any channel is invoked, a Twilio Function (Serverless) intercepts the payload. It queries the Compliance Toolkit and selects the channel with the highest conversion probability.",
    sequence: [
      "Check Twilio TrustHub API: Is this number on the local DND registry?",
      "Evaluate Predictive Traits: Does this user ignore unknown calls? If yes, route to RCS.",
      "If Voice is selected, trigger the <Connect><ConversationRelay> TwiML app."
    ],
    security: "Strict Frequency Capping prevents regulatory fines. Twilio Verify (Silent Network Auth) confirms SIM ownership before dialing.",
    payloadTitle: "Compliance Pre-Flight API Check",
    payload: `{status: 'approved', dnd_active: false, recommended_channel: 'voice', branded_call_eligible: true}`
  },
  voice: {
    title: "Execution: ConversationRelay",
    subtitle: "Voice AI & Branded Calling",
    icon: "🎙️",
    desc: "Twilio places an Enhanced Branded Call and streams audio to an LLM via WebSocket using the ConversationRelay node.",
    sequence: [
      "Twilio initiates SIP INVITE with SHAKEN/STIR attestation 'A' and Branded Caller ID.",
      "Upon answer, TwiML invokes <ConversationRelay>.",
      "Relay handles Voice Activity Detection (VAD) locally, buffering interruptions natively.",
      "Transcribed text + DTMF tones are streamed to the Enterprise LLM over WSS."
    ],
    security: "PCI-DSS compliance via Twilio Pay integration. Audio streams can be encrypted via TLS/SRTP.",
    payloadTitle: "TwiML Generation for Relay",
    payload: `<Response> <Connect> <ConversationRelay url="wss://llm.enterprise.com/bot" language="en-AU" dtmfDetection="true" interruptible="true">...</ConversationRelay> </Connect> </Response>`
  }
}

export const countryData = {
  AU: {
    name: "Australia",
    flag: "🇦🇺",
    subtitle: "ACMA Mandates & High Carrier Filtering",
    reg: "ACMA Scam Code: Tightened Do Not Call registry enforcement.",
    twilioReg: "TrustHub + Branded Calling: verifies ABN/ACN and enables SHAKEN/STIR.",
    channels: [
      { label: "RCS Business Messaging", val: "High (~55%)", style: "text-emerald-700 bg-emerald-100" },
      { label: "WhatsApp Business", val: "Moderate", style: "text-slate-600 bg-slate-100" },
      { label: "Spam Block Rate (Unknown CLI)", val: ">60%", style: "text-rose-700 bg-rose-100 font-bold" }
    ],
    twilioChannel: "Content API (Universal Sender): prioritizes RCS for Android and falls back to SMS for iOS.",
    ai: "Requires AU-EN neural TTS and low-latency STT.",
    twilioAi: "ConversationRelay language='en-AU' with premium AU neural voices."
  },
  SG: {
    name: "Singapore",
    flag: "🇸🇬",
    subtitle: "SSIR & Intense Anti-Scam Guardrails",
    reg: "SSIR & Anti-Scam Centre: SMS Sender ID Registry strictly enforced.",
    twilioReg: "Direct carrier interconnects and SSIR whitelisting.",
    channels: [
      { label: "WhatsApp Business", val: "Dominant (~98%)", style: "text-emerald-700 bg-emerald-100 font-bold" },
      { label: "RCS Business Messaging", val: "Emerging (~30%)", style: "text-slate-600 bg-slate-100" },
      { label: "Standard SMS", val: "OTP/Auth Only", style: "text-amber-700 bg-amber-100" }
    ],
    twilioChannel: "WhatsApp First Routing: Segment Profiles defaults to WhatsApp API.",
    ai: "Must handle Singlish code-switching and multilingual transcripts.",
    twilioAi: "Multi-lingual STT and code-switching support."
  }
}

export default { archData, countryData }
