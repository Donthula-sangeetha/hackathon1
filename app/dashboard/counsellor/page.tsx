"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import DashboardHeader from "@/components/dashboard-header"
import { MessageCircle, Users, FileText, Calendar, LogOut, Search } from "lucide-react"

export default function CounsellorDashboard() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const email = localStorage.getItem("userEmail")
    const role = localStorage.getItem("userRole")

    if (!email || role !== "counsellor") {
      router.push("/auth/login?role=counsellor")
    } else {
      setUserEmail(email)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userRole")
    router.push("/")
  }

  // Mock data for survivors
  const survivors = [
    { id: 1, name: "Sarah Johnson", status: "Active", lastSession: "2 days ago", sessionCount: 5 },
    { id: 2, name: "Emma Davis", status: "Active", lastSession: "1 day ago", sessionCount: 8 },
    { id: 3, name: "Jessica Lee", status: "Inactive", lastSession: "2 weeks ago", sessionCount: 3 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader userRole="Counsellor" userEmail={userEmail} />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Counsellor Dashboard</h1>
          <p className="text-gray-600">Provide psychological support and guidance to survivors.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Active Cases</div>
            <div className="text-3xl font-bold text-blue-600">12</div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Sessions This Month</div>
            <div className="text-3xl font-bold text-green-600">24</div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Follow-ups Pending</div>
            <div className="text-3xl font-bold text-orange-600">5</div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Safety Plans Created</div>
            <div className="text-3xl font-bold text-purple-600">18</div>
          </Card>
        </div>

        {/* Active Cases Section */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Your Cases</h2>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search survivors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-blue-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Survivor Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Last Session</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Sessions</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {survivors.map((survivor) => (
                  <tr key={survivor.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-4 text-sm text-gray-900">{survivor.name}</td>
                    <td className="px-4 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          survivor.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {survivor.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{survivor.lastSession}</td>
                    <td className="px-4 py-4 text-sm font-semibold text-gray-900">{survivor.sessionCount}</td>
                    <td className="px-4 py-4 text-sm">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Chat
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Resources for Counsellors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <FileText className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">Safety Plans & Resources</h3>
            <p className="text-sm text-gray-600 mb-4">Access templates and guidelines for creating safety plans</p>
            <Button variant="outline" className="w-full bg-transparent">
              View Resources
            </Button>
          </Card>

          <Card className="p-6">
            <Calendar className="w-8 h-8 text-green-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">Schedule Session</h3>
            <p className="text-sm text-gray-600 mb-4">Book and manage counselling sessions with survivors</p>
            <Button variant="outline" className="w-full bg-transparent">
              Schedule Now
            </Button>
          </Card>

          <Card className="p-6">
            <Users className="w-8 h-8 text-purple-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">Referrals</h3>
            <p className="text-sm text-gray-600 mb-4">Refer survivors to legal advisors or medical professionals</p>
            <Button variant="outline" className="w-full bg-transparent">
              Make Referral
            </Button>
          </Card>
        </div>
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
