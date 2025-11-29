import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, Heart, Scale } from "lucide-react"

export default function ResourcesHub() {
  const resources = [
    {
      category: "Legal Resources",
      icon: Scale,
      color: "text-green-600",
      items: [
        "Know Your Rights Guide",
        "Protection Order Information",
        "Custody & Family Law",
        "Immigration & Legal Status",
      ],
    },
    {
      category: "Health & Wellness",
      icon: Heart,
      color: "text-pink-600",
      items: [
        "Physical Health After Abuse",
        "Mental Health Support",
        "Pregnancy & Reproductive Health",
        "Substance Abuse Resources",
      ],
    },
    {
      category: "Community Support",
      icon: Users,
      color: "text-blue-600",
      items: ["Local Shelters & Housing", "Community Organizations", "Support Groups", "Financial Assistance Programs"],
    },
    {
      category: "Educational Materials",
      icon: BookOpen,
      color: "text-purple-600",
      items: [
        "Understanding Abuse Patterns",
        "Trauma & Recovery",
        "Children & Domestic Violence",
        "Healthy Relationships Guide",
      ],
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Comprehensive Resources Hub</h2>
        <p className="text-gray-600">Access verified information and support across all areas of need</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map((resource, idx) => {
          const Icon = resource.icon
          return (
            <Card key={idx} className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Icon className={`w-6 h-6 ${resource.color}`} />
                <h3 className="font-bold text-gray-900">{resource.category}</h3>
              </div>
              <ul className="space-y-2 mb-4">
                {resource.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="text-sm text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full bg-transparent">
                Explore {resource.category}
              </Button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
