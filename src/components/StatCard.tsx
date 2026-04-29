// src/components/StatCard.tsx
type Props = {
  title: string
  value: string
  change: string
}

export default function StatCard({ title, value, change }: Props) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <p className="text-gray-500">{title}</p>
      <h3 className="text-3xl font-bold my-2">{value}</h3>
      <p className="text-green-600 text-sm">{change}</p>
    </div>
  )
}