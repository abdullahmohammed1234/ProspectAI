'use client'

import { useEffect, useMemo, useState } from 'react'
import SidebarLayout from '../../components/SidebarLayout'
import LeadIntelligenceCard from '../../components/LeadIntelligenceCard'
import { listLeads, type BackendLead } from '../../lib/api'
import type { Lead } from '../../types'

function mapLead(lead: BackendLead): Lead {
  return {
    id: lead.id,
    name: lead.full_name,
    company: lead.company_name,
    industry: lead.location || 'Unknown market',
    decisionMaker: `${lead.full_name}, ${lead.job_title}`,
    fitScore: lead.score,
    outreachStatus:
      lead.status === 'qualified'
        ? 'Qualified'
        : lead.status === 'archived'
          ? 'Archived'
          : lead.status === 'draft_saved'
            ? 'In conversation'
            : lead.status === 'assigned'
              ? 'Researching'
              : 'New',
    lastUpdated: lead.updated_at,
    qualificationReasoning: `${lead.company_name} matches the mission profile with a score of ${lead.score}/100.`,
    keyBusinessSignals: lead.signals?.length ? lead.signals : ['Backend lead record', 'Needs more enrichment'],
    role: lead.job_title,
    stage: lead.status,
  }
}

export default function LeadsPage() {
  const [backendLeads, setBackendLeads] = useState<BackendLead[]>([])
  const [archivedLeadIds, setArchivedLeadIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listLeads()
      .then(setBackendLeads)
      .catch((err) => setError(err.message || 'Could not load leads'))
      .finally(() => setLoading(false))
  }, [])

  const activeLeads = useMemo(
    () => backendLeads.map(mapLead).filter((lead) => !archivedLeadIds.includes(lead.id)),
    [backendLeads, archivedLeadIds]
  )

  return (
    <SidebarLayout>
      <div className="space-y-6">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.32em] text-white/42">Leads</p>
          <h1 className="mt-3 font-display text-3xl text-white sm:text-4xl">Lead intelligence cards</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">
            Live lead data loaded from the backend API.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/8 bg-white/5 px-4 py-3">
              <div className="text-xs uppercase tracking-[0.24em] text-white/42">Active</div>
              <div className="mt-2 text-2xl font-semibold text-white">{activeLeads.length}</div>
            </div>
            <div className="rounded-3xl border border-white/8 bg-white/5 px-4 py-3">
              <div className="text-xs uppercase tracking-[0.24em] text-white/42">Archived</div>
              <div className="mt-2 text-2xl font-semibold text-white">{archivedLeadIds.length}</div>
            </div>
            <div className="rounded-3xl border border-white/8 bg-white/5 px-4 py-3">
              <div className="text-xs uppercase tracking-[0.24em] text-white/42">Average fit</div>
              <div className="mt-2 text-2xl font-semibold text-white">
                {Math.round(activeLeads.reduce((sum, lead) => sum + lead.fitScore, 0) / (activeLeads.length || 1))}
              </div>
            </div>
          </div>
        </div>

        {loading && <div className="card text-gray-400">Loading leads...</div>}
        {error && <div className="card text-red-400">{error}</div>}
        {!loading && !error && activeLeads.length === 0 && <div className="card text-gray-400">No leads found.</div>}

        <div className="grid gap-5 xl:grid-cols-2">
          {activeLeads.map((lead) => (
            <LeadIntelligenceCard
              key={lead.id}
              lead={lead}
              onArchive={(leadId) => setArchivedLeadIds((current) => [...current, leadId])}
            />
          ))}
        </div>
      </div>
    </SidebarLayout>
  )
}
