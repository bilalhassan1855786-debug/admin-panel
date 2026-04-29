// src/components/TopPages.tsx
export default function TopPages() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border h-56">
      <h3 className="font-semibold mb-4">Top Pages</h3>
      <ul className="space-y-2 text-sm">
        <li>/dashboard — 230</li>
        <li>/dashboard/users — 180</li>
        <li>/dashboard/reports — 120</li>
        <li>/dashboard/settings — 80</li>
      </ul>
    </div>
  )
}