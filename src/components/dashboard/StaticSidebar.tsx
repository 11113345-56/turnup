import SidebarContent from './SidebarContent'

interface Props {
  userName: string
  userId: string
  role: 'attendee' | 'organiser' | 'provider'
}

export default function StaticSidebar({ userName, userId, role }: Props) {
  return (
    <aside className="hidden lg:flex lg:flex-col w-[280px] shrink-0 bg-gradient-to-b from-ink-900 to-violet-950 min-h-screen sticky top-0">
      <SidebarContent userName={userName} userId={userId} role={role} />
    </aside>
  )
}