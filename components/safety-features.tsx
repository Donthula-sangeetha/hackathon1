"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Phone, Clock } from "lucide-react"

export default function SafetyFeatures() {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false)

  const emergencyContacts = [
    { name: "National Domestic Violence Hotline", number: "1-800-799-7233", available: "24/7" },
    { name: "Crisis Text Line", number: "Text HOME to 741741", available: "24/7" },
    { name: "Local Police", number: "911", available: "24/7" },
  ]

  return (
    <div className="space-y-6">
      {/* Emergency Alert */}
      <Card className="p-6 border-red-200 bg-red-50">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="font-bold text-red-900 mb-2">Emergency Assistance</h3>
            <p className="text-sm text-red-800 mb-4">
              If you are in immediate danger, please call emergency services or use the resources below.
            </p>
            <Button
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => setIsEmergencyActive(!isEmergencyActive)}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call for Help
            </Button>
          </div>
        </div>
      </Card>

      {/* Emergency Contacts */}
      <div>
        <h3 className="font-bold text-gray-900 mb-3">Emergency Contacts</h3>
        <div className="space-y-3">
          {emergencyContacts.map((contact, idx) => (
            <Card key={idx} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{contact.name}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4" />
                      {contact.number}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <Clock className="w-4 h-4" />
                      {contact.available}
                    </div>
                  </div>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Call
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Safety Planning */}
      <Card className="p-6">
        <h3 className="font-bold text-gray-900 mb-4">Create a Safety Plan</h3>
        <p className="text-sm text-gray-600 mb-4">
          A safety plan helps you prepare for emergencies and think about ways to protect yourself.
        </p>
        <Button className="bg-green-600 hover:bg-green-700 w-full">Start Safety Planning</Button>
      </Card>

      {/* Resources */}
      <Card className="p-6">
        <h3 className="font-bold text-gray-900 mb-4">Important Resources</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Information about abuse patterns and impact</li>
          <li>• Guide to creating a safety plan</li>
          <li>• Understanding your legal rights</li>
          <li>• Mental health and wellness resources</li>
          <li>• Economic empowerment and employment support</li>
        </ul>
      </Card>
    </div>
  )
}
