"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, Apple } from "lucide-react"

export default function HeroSection() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        onLoadedData={() => setIsVideoLoaded(true)}
      >
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Web%20Splash%201.3-B0dJRhIkljkLuyoAuRcXUyzaCpVIUF.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 bg-black/45 z-10" />

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 tracking-tight"
          style={{
            animation: "fadeInDown 0.8s ease-out",
          }}
        >
          HayyaFit
        </h1>

        <p
          className="text-lg sm:text-xl md:text-2xl text-gray-100 mb-8 sm:mb-12 font-light max-w-2xl"
          style={{
            animation: "fadeInUp 0.8s ease-out 0.2s both",
          }}
        >
          Book courts, gyms & experts. Play, train & grow together.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
          style={{
            animation: "fadeInUp 0.8s ease-out 0.4s both",
          }}
        >
          <Button
            size="lg"
            // disabled
            title="Coming Soon on Android & iOS"
            className="bg-white text-black font-semibold px-8 sm:px-10 py-6 sm:py-7 rounded-full text-base sm:text-lg flex items-center justify-center gap-3"
          >
            {/* <Apple className="w-5 h-5" /> */}
            <span>Coming Soon on Android & iOS</span>
            {/* <Download className="w-5 h-5" /> */}
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
