import { Routes, Route } from 'react-router-dom'
import Splash from './pages/Splash'
import Onboarding from './pages/Onboarding'
import SignIn from './pages/SignIn'
import AttendeeSignUp from './pages/signup/AttendeeSignUp'
import OrganiserSignUp from './pages/signup/OrganiserSignUp'
import ProviderSignUp from './pages/signup/ProviderSignUp'
import Dashboard from './pages/Dashboard'
import OrganiserDashboard from './pages/OrganiserDashboard'
import ProviderDashboard from './pages/ProviderDashboard'
import CreateEvent from './pages/organiser/CreateEvent'
import MyEvents from './pages/organiser/MyEvents'
import TicketAnalytics from './pages/organiser/TicketAnalytics'
import MyTickets from './pages/attendee/MyTickets'
import PartyRadar from './pages/attendee/PartyRadar'
import Messages from './pages/attendee/Messages'
import Notifications from './pages/attendee/Notifications'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup/attendee" element={<AttendeeSignUp />} />
      <Route path="/signup/organiser" element={<OrganiserSignUp />} />
      <Route path="/signup/provider" element={<ProviderSignUp />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/my-tickets" element={<MyTickets />} />
      <Route path="/dashboard/party-radar" element={<PartyRadar />} />
      <Route path="/dashboard/messages" element={<Messages />} />
      <Route path="/dashboard/notifications" element={<Notifications />} />
      <Route path="/dashboard/organiser" element={<OrganiserDashboard />} />
      <Route path="/dashboard/organiser/create-event" element={<CreateEvent />} />
      <Route path="/dashboard/organiser/events" element={<MyEvents />} />
      <Route path="/dashboard/organiser/analytics" element={<TicketAnalytics />} />
      <Route path="/dashboard/provider" element={<ProviderDashboard />} />
    </Routes>
  )
}