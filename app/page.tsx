import HeroSection from "@/components/hero-section"
import Features from "@/components/features"
import Community from "@/components/community"
import DownloadSection from "@/components/download-section"
import Footer from "@/components/footer"

export const metadata = {
  title: "HayyaFit - Book Sports, Gyms & Experts",
  description:
    "Your all-in-one sports and fitness app. Book courts, gyms, trainers, and connect with players in your area.",
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <Features />
      <Community />
      <DownloadSection />
      <Footer />
    </main>
  )
}
