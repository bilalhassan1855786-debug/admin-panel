'use client'

export default function SettingsPage() {
  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <form className="space-y-4">
        <input
          className="border p-2 w-full rounded"
          placeholder="Site Name"
        />
        <input
          className="border p-2 w-full rounded"
          placeholder="Admin Email"
        />
        <button className="bg-black text-white px-4 py-2 rounded">
          Save Changes
        </button>
      </form>
    </div>
  )
}