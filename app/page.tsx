"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import RoleCards from "@/components/role-cards"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Header />
      <main>
        <Hero />
        <RoleCards />
        <Footer />
      </main>
    </div>
  )
}
