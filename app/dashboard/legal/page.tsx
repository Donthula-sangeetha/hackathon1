"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import DashboardHeader from "@/components/dashboard-header"
import { FileText, Scale, AlertCircle, BookOpen, LogOut, Search } from "lucide-react"

export default function LegalAdvisorDashboard() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const email = localStorage.getItem("userEmail")
    const role = localStorage.getItem("userRole")

    if (!email || role !== "legal") {
      router.push("/auth/login?role=legal")
    } else {
      setUserEmail(email)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userRole")
    router.push("/")
  }

  // Mock data for cases
  const cases = [
    { id: 1, survivorName: "Sarah Johnson", caseType: "Protection Order", status: "In Progress", priority: "High" },
    { id: 2, survivorName: "Emma Davis", caseType: "Custody Case", status: "Pending", priority: "Medium" },
    { id: 3, survivorName: "Jessica Lee", caseType: "Complaint Filing", status: "Completed", priority: "Low" },
  ]

  const laws = [
    { id: 1, title: "Domestic Violence Protection Act", jurisdiction: "State", lastUpdated: "2024" },
    { id: 2, title: "Restraining Order Procedures", jurisdiction: "Federal", lastUpdated: "2024" },
    { id: 3, title: "Victim Rights & Compensation", jurisdiction: "State", lastUpdated: "2023" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader userRole="Legal Advisor" userEmail={userEmail} />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Legal Advisor Dashboard</h1>
          <p className="text-gray-600">Provide legal advice and manage cases for domestic violence survivors.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Active Cases</div>
            <div className="text-3xl font-bold text-blue-600">8</div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Cases Completed</div>
            <div className="text-3xl font-bold text-green-600">15</div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Protection Orders Issued</div>
            <div className="text-3xl font-bold text-orange-600">12</div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-gray-600 mb-1">Laws & Resources</div>
            <div className="text-3xl font-bold text-purple-600">32</div>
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
                placeholder="Search cases..."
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
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Case Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Priority</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {cases.map((caseItem) => (
                  <tr key={caseItem.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-4 text-sm text-gray-900">{caseItem.survivorName}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{caseItem.caseType}</td>
                    <td className="px-4 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          caseItem.status === "In Progress"
                            ? "bg-blue-100 text-blue-700"
                            : caseItem.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {caseItem.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          caseItem.priority === "High"
                            ? "bg-red-100 text-red-700"
                            : caseItem.priority === "Medium"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {caseItem.priority}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <Scale className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Laws & Rights Section */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">Latest Laws & Rights Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {laws.map((law) => (
            <Card key={law.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <BookOpen className="w-6 h-6 text-blue-600 mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">{law.title}</h3>
              <div className="space-y-2 mb-4">
                <p className="text-xs text-gray-600">
                  <span className="font-medium">Jurisdiction:</span> {law.jurisdiction}
                </p>
                <p className="text-xs text-gray-600">
                  <span className="font-medium">Updated:</span> {law.lastUpdated}
                </p>
              </div>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Read Full Details
              </Button>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <Card className="p-6">
            <FileText className="w-8 h-8 text-green-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">Generate Legal Documents</h3>
            <p className="text-sm text-gray-600 mb-4">Create protection orders, complaint forms, and other documents</p>
            <Button className="bg-green-600 hover:bg-green-700 w-full">Generate</Button>
          </Card>

          <Card className="p-6">
            <AlertCircle className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">Law Enforcement Coordination</h3>
            <p className="text-sm text-gray-600 mb-4">Communicate with law enforcement agencies on survivor cases</p>
            <Button className="bg-blue-600 hover:bg-blue-700 w-full">Coordinate</Button>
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
