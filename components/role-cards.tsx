"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Shield, Scale, Settings } from "lucide-react"

const roles = [
  {
    id: "victim",
    title: "I Need Help",
    description: "Access support services, legal resources, and emergency assistance",
    icon: Heart,
    color: "bg-pink-500",
    href: "/auth/login?role=victim",
  },
  {
    id: "counsellor",
    title: "Counsellor",
    description: "Provide emotional support and guidance to survivors",
    icon: Shield,
    color: "bg-blue-500",
    href: "/auth/login?role=counsellor",
  },
  {
    id: "legal",
    title: "Legal Advisor",
    description: "Share legal advice and manage legal resources",
    icon: Scale,
    color: "bg-green-500",
    href: "/auth/login?role=legal",
  },
  {
    id: "admin",
    title: "Administrator",
    description: "Manage content, users, and system settings",
    icon: Settings,
    color: "bg-purple-500",
    href: "/auth/login?role=admin",
  },
]

export default function RoleCards() {
  return (
    <section className="py-12 px-6 bg-blue-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <Card key={role.id} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className={`${role.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{role.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{role.description}</p>
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                  <Link href={role.href}>Get Started</Link>
                </Button>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
