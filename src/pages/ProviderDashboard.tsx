import ProviderShell from '../components/dashboard/ProviderShell'
import WelcomeCard from '../components/dashboard/WelcomeCard'
import VerifyBadgeCard from '../components/dashboard/provider/VerifyBadgeCard'
import ProviderStats from '../components/dashboard/provider/ProviderStats'
import ProviderQuickActions from '../components/dashboard/provider/ProviderQuickActions'
import BookingRequestsList from '../components/dashboard/provider/BookingRequestsList'

const USER_NAME = 'Kampala Bites Catering'

export default function ProviderDashboard() {
  return (
    <ProviderShell title="Dashboard">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        <div className="lg:col-span-2 flex flex-col gap-5 lg:gap-6">
          <WelcomeCard name={USER_NAME} />
          <VerifyBadgeCard />
          <ProviderStats />
        </div>
        <div className="flex flex-col gap-5 lg:gap-6">
          <ProviderQuickActions />
          <BookingRequestsList />
        </div>
      </div>
    </ProviderShell>
  )
}