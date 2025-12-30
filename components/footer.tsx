"use client"

import { Heart } from "lucide-react"

const footerLinks = [
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  },
  {
    title: "Follow Us",
    links: ["Twitter", "Facebook", "Instagram"],
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
          {footerLinks.map((column, idx) => (
            <div key={idx}>
              <h3 className="font-semibold text-card-foreground mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a href="#" className="text-card-foreground/70 hover:text-primary transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-card-foreground/60 text-sm">© {currentYear} HayyaFit. All rights reserved.</p>
          <p className="text-card-foreground/60 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> for active communities
          </p>
        </div>
      </div>
    </footer>
  )
}
