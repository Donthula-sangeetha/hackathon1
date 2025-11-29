"use client"
import { AlertCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="bg-white border-b border-blue-100 py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">⌂</span>
          </div>
          <div>
            <h1 className="font-bold text-lg text-gray-900">Haven</h1>
            <p className="text-xs text-gray-600">Domestic Violence Support Platform</p>
          </div>
        </div>

        {/* Quick Exit and Emergency */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
            onClick={() => window.open("about:blank", "_self")}
          >
            <AlertCircle className="w-4 h-4 mr-2" />
            Quick Exit
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
            <Phone className="w-4 h-4 mr-2" />
            Emergency: 911
          </Button>
        </div>
      </div>
    </header>
  )
}
