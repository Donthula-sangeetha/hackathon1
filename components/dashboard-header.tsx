"use client"

import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface DashboardHeaderProps {
  userRole: string
  userEmail: string
}

export default function DashboardHeader({ userRole, userEmail }: DashboardHeaderProps) {
  return (
    <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">⌂</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-900">Haven</h1>
              <p className="text-xs text-gray-600">{userRole}</p>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <p className="text-sm font-medium text-gray-900">{userRole}</p>
            <p className="text-xs text-gray-600">{userEmail}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
            onClick={() => window.open("about:blank", "_self")}
          >
            <AlertCircle className="w-4 h-4 mr-1" />
            Quick Exit
          </Button>
        </div>
      </div>
    </header>
  )
}
