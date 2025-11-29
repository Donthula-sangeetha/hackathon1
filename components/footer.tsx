export default function Footer() {
  return (
    <footer className="bg-white border-t border-blue-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Commitment to Safety & Support</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-bold text-gray-900 mb-3">Safety First</h4>
            <p className="text-sm text-gray-600">
              Your privacy and security are our top priorities. All communications are encrypted and confidential.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">Gender Responsive</h4>
            <p className="text-sm text-gray-600">
              We support all survivors regardless of gender identity and recognize unique vulnerabilities of all groups.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">Holistic Support</h4>
            <p className="text-sm text-gray-600">
              Access legal, medical, psychological, and community-based assistance all in one place.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-blue-100 text-center text-xs text-gray-600">
          <p>© 2025 Haven - Domestic Violence Support Platform. All rights reserved.</p>
          <p className="mt-2">If you are in immediate danger, please call emergency services: 911</p>
        </div>
      </div>
    </footer>
  )
}
