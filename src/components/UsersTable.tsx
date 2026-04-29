// src/components/UsersTable.tsx
export default function UsersTable() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="text-lg font-semibold mb-4">Recent Users</h3>

      <table className="w-full text-left">
        <thead className="text-gray-500 text-sm border-b">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Joined</th>
          </tr>
        </thead>

        <tbody className="text-sm">
          {[
            { id: 1, name: 'Ali Khan', status: 'Active' },
            { id: 2, name: 'Sara Ahmed', status: 'Active' },
            { id: 3, name: 'Usman Tariq', status: 'Inactive' },
          ].map((u) => (
            <tr key={u.id} className="border-b h-12">
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>user@example.com</td>
              <td>
                <span className={`px-2 py-1 rounded text-xs ${
                  u.status === 'Active'
                    ? 'bg-green-100 text-green-600'
                    : 'bg-red-100 text-red-600'
                }`}>
                  {u.status}
                </span>
              </td>
              <td>29 Apr 2026</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}