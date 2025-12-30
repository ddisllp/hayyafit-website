"use client"

import { Button } from "@/components/ui/button"
import { Download, Apple } from "lucide-react"

export default function DownloadSection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-primary/5">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 p-8 sm:p-12 md:p-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            Ready to Level Up?
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-12 max-w-2xl mx-auto text-balance">
            Download HayyaFit now and start booking courts, connecting with trainers, and building your fitness
            community
          </p>

          <div className="flex justify-center">
            <Button
              size="lg"
              title="Coming Soon on Android & iOS"
              className="bg-primary text-primary-foreground font-semibold px-8 sm:px-10 py-6 sm:py-7 rounded-full text-base sm:text-lg flex items-center justify-center gap-3"
            >
              {/* <Apple className="w-5 h-5" /> */}
              <span>Coming Soon on Android & iOS</span>
              {/* <Download className="w-5 h-5" /> */}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
