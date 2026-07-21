import OrganiserShell from '../components/dashboard/OrganiserShell'
import WelcomeCard from '../components/dashboard/WelcomeCard'
import CreateEventCard from '../components/dashboard/organiser/CreateEventCard'
import OrganiserStats from '../components/dashboard/organiser/OrganiserStats'
import OrganiserQuickActions from '../components/dashboard/organiser/OrganiserQuickActions'
import MyEventsList from '../components/dashboard/organiser/MyEventsList'

// Placeholder session user — wire up to real auth state later.
const USER_NAME = 'Jane Mukasa'

export default function OrganiserDashboard() {
  return (
    <OrganiserShell title="Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        <div className="lg:col-span-2 flex flex-col gap-5 lg:gap-6">
          <WelcomeCard name={USER_NAME} />
          <CreateEventCard />
          <OrganiserStats />
        </div>
        <div className="flex flex-col gap-5 lg:gap-6">
          <OrganiserQuickActions />
          <MyEventsList />
        </div>
      </div>
    </OrganiserShell>
  )
}