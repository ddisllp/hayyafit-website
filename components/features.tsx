"use client"

import { Dumbbell, Trophy, Users, Zap } from "lucide-react"

const features = [
  {
    icon: Dumbbell,
    title: "Book Gyms & Courts",
    description: "Reserve your favorite sports courts and gym facilities in seconds",
  },
  {
    icon: Trophy,
    title: "Expert Trainers",
    description: "Connect with certified fitness experts and sports trainers",
  },
  {
    icon: Users,
    title: "Find Your Team",
    description: "Meet players and fitness enthusiasts with shared interests",
  },
  {
    icon: Zap,
    title: "Sports Events",
    description: "Book tickets to live events and sports competitions",
  },
]

export default function Features() {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            Everything for Your Active Lifestyle
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            All the tools you need to book venues, find trainers, connect with players, and stay active
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-card-foreground mb-3">{feature.title}</h3>
                <p className="text-card-foreground/70 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
