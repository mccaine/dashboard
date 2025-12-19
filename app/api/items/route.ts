import { NextResponse } from "next/server"

export async function GET() {
  // Test data for the dashboard
  const items = [
    { id: 1, name: "Project Alpha", status: "Active" },
    { id: 2, name: "Project Beta", status: "In Progress" },
    { id: 3, name: "Project Gamma", status: "Completed" },
    { id: 4, name: "Project Delta", status: "Pending" },
    { id: 5, name: "Project Epsilon", status: "Active" },
  ]

  return NextResponse.json(items)
}
