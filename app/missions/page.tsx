'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import SidebarLayout from '../../components/SidebarLayout'
import { listMissions, type BackendMission } from '../../lib/api'

export default function MissionsPage() {
  const [missions, setMissions] = useState<BackendMission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listMissions()
      .then(setMissions)
      .catch((err) => setError(err.message || 'Could not load missions'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <SidebarLayout>
      <div className="space-y-6">
        <Link href="/missions/launch" className="block group">
          <div className="card border-blue-400/30 bg-gradient-to-r from-blue-500/10 to-green-500/10 hover:from-blue-500/15 hover:to-green-500/15 transition-all cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">🚀 Launch New Mission</h3>
                <p className="text-sm text-gray-400">Configure and deploy autonomous prospecting mission</p>
              </div>
              <div className="text-2xl text-blue-400 group-hover:translate-x-1 transition-transform">→</div>
            </div>
          </div>
        </Link>

        <div>
          <h2 className="text-lg font-semibold mb-4">Missions</h2>

          {loading && <div className="card text-gray-400">Loading missions...</div>}
          {error && <div className="card text-red-400">{error}</div>}
          {!loading && !error && missions.length === 0 && (
            <div className="card text-gray-400">No missions yet. Launch your first mission.</div>
          )}

          <div className="space-y-4">
            {missions.map((mission) => (
              <div key={mission.id} className="card">
                <div className="flex justify-between gap-4">
                  <div>
                    <h4 className="font-semibold">{mission.name}</h4>
                    <p className="text-sm text-gray-300">{mission.objective}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Target: {mission.target_market || 'General'} · Leads: {mission.lead_count}
                    </p>
                  </div>
                  <div className="text-sm text-gray-400 capitalize">{mission.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SidebarLayout>
  )
}
