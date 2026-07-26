import AttendeeShell from '../components/dashboard/AttendeeShell'
import WelcomeCard from '../components/dashboard/WelcomeCard'
import FeaturedEventCard from '../components/dashboard/FeaturedEventCard'
import ActivityStats from '../components/dashboard/ActivityStats'
import QuickActions from '../components/dashboard/QuickActions'
import UpcomingEvents from '../components/dashboard/UpcomingEvents'

const USER_NAME = 'Tricia Namugenyi'

export default function Dashboard() {
  return (
    <AttendeeShell title="Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        <div className="lg:col-span-2 flex flex-col gap-5 lg:gap-6">
          <WelcomeCard name={USER_NAME} />
          <FeaturedEventCard />
          <ActivityStats />
        </div>
        <div className="flex flex-col gap-5 lg:gap-6">
          <QuickActions />
          <UpcomingEvents />
        </div>
      </div>
    </AttendeeShell>
  )
}