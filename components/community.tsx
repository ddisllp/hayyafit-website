"use client"

import { Heart, Share2, Users } from "lucide-react"

const communityFeatures = [
  {
    icon: Users,
    title: "Find Your Community",
    description: "Connect with people who share your passion for sports and fitness",
  },
  {
    icon: Share2,
    title: "Share Your Moments",
    description: "Post and view sports videos and fitness content from your network",
  },
  {
    icon: Heart,
    title: "Grow Together",
    description: "Support friends, celebrate wins, and achieve fitness goals as a community",
  },
]

export default function Community() {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-card-foreground mb-4 sm:mb-6 text-balance">
            Join a Thriving Community
          </h2>
          <p className="text-lg sm:text-xl text-card-foreground/60 max-w-2xl mx-auto text-balance">
            Connect with fitness enthusiasts and athletes in your area. Share moments, celebrate success, and inspire
            each other
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {communityFeatures.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-8 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                <div className="mb-6 p-4 rounded-full bg-primary/10">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Share Your Fitness Journey</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Post workout videos, fitness tips, and inspire others in the HayyaFit community to reach their goals
          </p>
        </div>
      </div>
    </section>
  )
}
