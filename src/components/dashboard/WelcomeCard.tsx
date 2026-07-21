function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function WelcomeCard({ name }: { name: string }) {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-violet-600 via-violet-500 to-cyanx-500 px-6 py-7 text-white">
      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10" />
      <div className="absolute -right-4 top-16 w-24 h-24 rounded-full bg-white/10" />
      <p className="relative text-sm text-white/80">{greeting()}</p>
      <h2 className="relative mt-1 text-2xl font-extrabold leading-tight">
        Welcome back, {name.split(' ')[0]}!
      </h2>
      <p className="relative mt-2 text-sm text-white/80 max-w-[80%]">
        3 events near you this weekend. Your crew is already talking about Friday.
      </p>
    </div>
  )
}
