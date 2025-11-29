"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import DashboardHeader from "@/components/dashboard-header"
import { MessageCircle, Heart, FileText, AlertCircle, LogOut } from "lucide-react"

export default function VictimDashboard() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState("")

  useEffect(() => {
    const email = localStorage.getItem("userEmail")
    const role = localStorage.getItem("userRole")

    if (!email || role !== "victim") {
      router.push("/auth/login?role=victim")
    } else {
      setUserEmail(email)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userRole")
    router.push("/")
  }

  const resources = [
    {
      title: "Connect with Counsellor",
      description: "Get emotional support and guidance from trained counsellors",
      icon: MessageCircle,
      color: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Self-Care Tools",
      description: "Access wellness resources, safety plans, and coping strategies",
      icon: Heart,
      color: "bg-pink-100",
      iconColor: "text-pink-600",
    },
    {
      title: "Legal Information",
      description: "Learn about your rights and connect with legal advisors",
      icon: FileText,
      color: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Support Services",
      description: "Find shelters, hotlines, medical services, and local NGOs",
      icon: AlertCircle,
      color: "bg-purple-100",
      iconColor: "text-purple-600",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader userRole="Survivor" userEmail={userEmail} />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">
            You're not alone. We're here to support you on your journey to safety and healing.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card className="p-4 border-red-200 bg-red-50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-red-900">Emergency Help</h3>
                <p className="text-sm text-red-700">If you need immediate assistance</p>
              </div>
              <Button className="bg-red-600 hover:bg-red-700" size="sm">
                Call 911
              </Button>
            </div>
          </Card>

          <Card className="p-4 border-blue-200 bg-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-blue-900">Chat with Counsellor</h3>
                <p className="text-sm text-blue-700">Available 24/7 for support</p>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700" size="sm">
                Start Chat
              </Button>
            </div>
          </Card>
        </div>

        {/* Resources Grid */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {resources.map((resource, idx) => {
            const Icon = resource.icon
            return (
              <Card key={idx} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className={`${resource.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${resource.iconColor}`} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{resource.title}</h3>
                <p className="text-sm text-gray-600">{resource.description}</p>
              </Card>
            )
          })}
        </div>

        {/* My Progress Section */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">My Progress & History</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Counselling Sessions</p>
                <p className="text-sm text-gray-600">Last session: 2 days ago</p>
              </div>
              <span className="text-2xl font-bold text-blue-600">5</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Safety Plans Created</p>
                <p className="text-sm text-gray-600">Updated regularly</p>
              </div>
              <span className="text-2xl font-bold text-green-600">2</span>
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
