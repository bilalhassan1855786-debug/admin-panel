'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { name: 'Mon', users: 30 },
  { name: 'Tue', users: 45 },
  { name: 'Wed', users: 28 },
  { name: 'Thu', users: 60 },
  { name: 'Fri', users: 75 },
]

export default function TrafficChart() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border h-72">
      <h3 className="font-semibold mb-4">Traffic Overview</h3>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="users" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}