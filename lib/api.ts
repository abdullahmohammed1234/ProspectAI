const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  })

  if (!res.ok) {
    const message = await res.text()
    throw new Error(message || `Request failed: ${res.status}`)
  }

  return res.json()
}

export type BackendMission = {
  id: string
  name: string
  objective: string
  target_market?: string | null
  lead_count: number
  outreach_style: string
  status: string
  assigned_lead_ids: string[]
  created_at: string
  updated_at: string
}

export type BackendLead = {
  id: string
  mission_id?: string | null
  full_name: string
  job_title: string
  company_name: string
  company_domain: string
  email: string
  location: string
  score: number
  status: string
  signals: string[]
  updated_at: string
}

export function listMissions() {
  return request<BackendMission[]>('/missions')
}

export function createMission(payload: {
  name: string
  objective: string
  target_market?: string
  lead_count?: number
  outreach_style?: string
}) {
  return request<BackendMission>('/missions', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function startMission(id: string) {
  return request(`/missions/${id}/start`, { method: 'POST' })
}

export function listLeads() {
  return request<BackendLead[]>('/leads')
}

export function getLead(id: string) {
  return request<BackendLead>(`/leads/${id}`)
}
