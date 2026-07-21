import { useState, type ReactNode } from 'react'
import SideDrawer from './SideDrawer'
import StaticSidebar from './StaticSidebar'
import TopBar from './TopBar'

// Placeholder session user — wire up to real auth state later.
const USER = { name: 'Kampala Bites Catering', id: 'TURNUP-PRV-2026-0417' }

export default function ProviderShell({ title, children }: { title: string; children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <StaticSidebar userName={USER.name} userId={USER.id} role="provider" />
      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        userName={USER.name}
        userId={USER.id}
        role="provider"
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar title={title} onMenuClick={() => setDrawerOpen(true)} notifCount={3} />

        <div className="flex-1 w-full max-w-6xl mx-auto px-5 py-5 lg:px-10 lg:py-8">{children}</div>
      </div>
    </div>
  )
}