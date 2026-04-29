// src/app/page.tsx
import StatCard from '@/components/StatCard'
import UsersTable from '@/components/UsersTable'
import TrafficChart from '@/components/TrafficChart'
import TopPages from '@/components/TopPages'

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">
        <StatCard title="Total Users" value="120" change="+12% from last month" />
        <StatCard title="Active Sessions" value="35" change="+8% from last month" />
        <StatCard title="Revenue" value="$1,200" change="+15% from last month" />
      </div>

      {/* Table */}
      <UsersTable />

      {/* Bottom */}
      <div className="grid grid-cols-2 gap-6">
        <TrafficChart />
        <TopPages />
      </div>
    </div>
  )
}