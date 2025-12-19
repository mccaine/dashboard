"use client"

import { useEffect, useState } from "react"

type Item = {
  id: number
  name: string
  status: string
}

export default function DashboardPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/items")
      .then((res) => res.json())
      .then((data) => {
        setItems(data)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="p-4 border rounded-lg">
            <h2 className="font-semibold">{item.name}</h2>
            <p className="text-muted-foreground">{item.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
