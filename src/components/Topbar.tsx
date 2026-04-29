// src/components/Topbar.tsx
export default function Topbar() {
  return (
    <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-full bg-gray-200" />
      </div>
    </div>
  )
}