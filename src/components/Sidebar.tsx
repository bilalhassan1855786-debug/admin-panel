// src/components/Sidebar.tsx
export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-5 flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-bold mb-8">Admin Panel</h1>

        <nav className="space-y-4 text-gray-600">
          <p className="font-semibold text-black">Dashboard</p>
          <p>Users</p>
          <p>Reports</p>
          <p>Settings</p>
        </nav>
      </div>

      <div className="bg-gray-100 p-3 rounded-lg text-sm">
        <p className="font-semibold">Admin User</p>
        <p className="text-gray-500">admin@example.com</p>
      </div>
    </aside>
  )
}