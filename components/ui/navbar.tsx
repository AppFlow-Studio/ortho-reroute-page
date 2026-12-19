"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "./button"
import { HealingArc } from "./healing-arc"
import { Menu, X, Phone } from "lucide-react"
import Image from "next/image"
interface NavItem {
  label: string
  href: string
  description?: string
  /** Shown in the desktop row only from xl up: the row has no room for it below that. */
  wideOnly?: boolean
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "http://mountainspineorthopedics.com/treatments", description: "Our medical specialties" },
  { label: "Doctors", href: "https://mountainspineorthopedics.com/about/meetourdoctors", description: "Meet our specialists" },
  { label: "Locations", href: "http://mountainspineorthopedics.com/locations", description: "Find us near you" },
  { label: "Insurance", href: "https://mountainspineorthopedics.com/insurance-policy", description: "Coverage information" },
  { label: "Awards", href: "/about/awards", description: "Our doctors' awards and certifications", wideOnly: true },
]

export const NavBar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 shadow-sm">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <Image src="/bluemountainspinelogo2.png" alt="Mountain Spine and Orthopedics" width={100} height={100} />
            <span className="text-xl font-inter font-bold text-trust-navy-900">Mountain Spine and Orthopedics</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${item.wideOnly ? "hidden xl:inline " : ""}text-warm-gray-700 hover:text-medical-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200 ease-gentle`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-medical-blue-600">
              <Phone className="w-4 h-4 mr-2" />
              (561) 223-9959
            </Button>
            {/* <Button size="sm" className="bg-medical-blue-600 hover:bg-medical-blue-700">
              Book Appointment
            </Button> */}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-warm-gray-200 py-4">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-warm-gray-700 hover:text-medical-blue-600 px-3 py-2 text-base font-medium transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-warm-gray-200">
                <Button variant="ghost" size="sm" className="justify-start text-medical-blue-600">
                  <Phone className="w-4 h-4 mr-2" />
                  (561) 223-9959
                </Button>
                <Button size="sm" className="bg-medical-blue-600 hover:bg-medical-blue-700">
                  Book Appointment
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
