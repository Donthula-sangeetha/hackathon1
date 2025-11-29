"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import DashboardHeader from "@/components/dashboard-header"
import { Users, BarChart3, Settings, FileText, LogOut, Search } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const email = localStorage.getItem("userEmail")
    const role = localStorage.getItem("userRole")

    if (!email || role !== "admin") {
      router.push("/auth/login?role=admin")
    } else {
      setUserEmail(email)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userRole")
    router.push("/")
  }

  const users = [
    { id: 1, name: "Sarah Johnson", role: "Survivor", status: "Active", joinDate: "2024-11-01" },
    { id: 2, name: "Dr. Emma Wilson", role: "Counsellor", status: "Active", joinDate: "2024-10-15" },
    { id: 3, name: "James Lee", role: "Legal Advisor", status: "Active", joinDate: "2024-09-20" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader userRole="Administrator" userEmail={userEmail} />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Administrator Dashboard</h1>
          <p className="text-gray-600">Manage content, users, and system settings for the Haven platform.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Total Users</div>
            <div className="text-3xl font-bold text-blue-600">156</div>
            <p className="text-xs text-gray-500 mt-2">+12 this month</p>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Active Survivors</div>
            <div className="text-3xl font-bold text-pink-600">89</div>
            <p className="text-xs text-gray-500 mt-2">Seeking support</p>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Professional Staff</div>
            <div className="text-3xl font-bold text-green-600">32</div>
            <p className="text-xs text-gray-500 mt-2">Counsellors & Advisors</p>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Support Resources</div>
            <div className="text-3xl font-bold text-purple-600">245</div>
            <p className="text-xs text-gray-500 mt-2">Articles & Guides</p>
          </Card>
        </div>

        {/* User Management */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">User Management</h2>
            <Button className="bg-blue-600 hover:bg-blue-700">Add New User</Button>
          </div>

          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-blue-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Join Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-4 text-sm font-medium text-gray-900">{user.name}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{user.role}</td>
                    <td className="px-4 py-4 text-sm">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{user.joinDate}</td>
                    <td className="px-4 py-4 text-sm space-x-2">
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600 bg-transparent">
                        Deactivate
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Admin Functions Grid */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">Administrative Functions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <FileText className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">Content Management</h3>
            <p className="text-sm text-gray-600 mb-4">Create and manage articles, guides, and awareness resources</p>
            <Button variant="outline" className="w-full bg-transparent">
              Manage Content
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <Users className="w-8 h-8 text-green-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">Role Management</h3>
            <p className="text-sm text-gray-600 mb-4">Assign and monitor user roles and permissions</p>
            <Button variant="outline" className="w-full bg-transparent">
              Manage Roles
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <BarChart3 className="w-8 h-8 text-purple-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">Analytics & Reports</h3>
            <p className="text-sm text-gray-600 mb-4">View usage statistics and identify gaps in support</p>
            <Button variant="outline" className="w-full bg-transparent">
              View Reports
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <Settings className="w-8 h-8 text-orange-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">System Settings</h3>
            <p className="text-sm text-gray-600 mb-4">Configure platform security, data protection, and privacy</p>
            <Button variant="outline" className="w-full bg-transparent">
              System Config
            </Button>
          </Card>
        </div>

        {/* Data Security & Privacy */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h3 className="font-bold text-gray-900 mb-4">Data Security & Privacy Compliance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <p className="text-sm font-medium text-gray-700">Encryption Status</p>
              <p className="text-lg font-bold text-green-600 mt-1">Enabled</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="text-sm font-medium text-gray-700">Data Backup</p>
              <p className="text-lg font-bold text-green-600 mt-1">Up to Date</p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="text-sm font-medium text-gray-700">RLS Policies</p>
              <p className="text-lg font-bold text-green-600 mt-1">Active</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Logout Button */}
      <div className="fixed bottom-6 right-6">
        <Button onClick={handleLogout} variant="outline" className="flex items-center gap-2 bg-transparent">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </div>
  )
}
