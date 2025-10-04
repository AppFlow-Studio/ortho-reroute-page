import type React from "react"
import Image from "next/image"
import { NavBar } from "@/components/ui/navbar"
import { OrthoButton } from "@/components/ui/ortho-button"
import { OrthoCard, OrthoCardContent, OrthoCardHeader, OrthoCardTitle } from "@/components/ui/ortho-card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Clock, Calendar, Car, Bus, Plane, Star, Navigation, Building, Stethoscope, Hospital } from "lucide-react"

const LocationsPage: React.FC = () => {
  const locations = [
    {
      id: "hollywood-fl",
      name: "Mountain Spine & Orthopedics Hollywood, FL",
      address: "3500 Tyler St",
      city: "Hollywood",
      state: "FL",
      zip: "33021",
      phone: "(754) 212-8736",
      fax: "(754) 212-8737",
      email: "hollywood@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Emergency Only",
      },
      image: "/placeholder.svg",
      description:
        "South Florida's most trusted spine and musculoskeletal care center. Our Hollywood location brings world-class orthopedic care to the heart of this vibrant South Florida community.",
      specialties: ["Spine Care", "Sports Medicine", "Joint Replacement", "Pain Management"],
      doctors: ["Dr. Scott Katzman", "Dr. David Cowin", "Dr. Christopher McCarthy"],
      amenities: [
        "Advanced diagnostic imaging",
        "Minimally invasive surgery",
        "Physical therapy center",
        "Free parking",
        "Wheelchair accessible",
        "Same-day appointments",
        "Bilingual staff",
      ],
      transportation: {
        parking: "Free parking available",
        public: "Broward County Transit - Tyler Street stop",
        airport: "25 minutes from Fort Lauderdale Airport",
      },
      coordinates: { lat: 26.011352, lng: -80.178874 },
    },
    {
      id: "palm-springs-fl",
      name: "Mountain Spine & Orthopedics Palm Springs, FL",
      address: "652 Palm Springs Dr",
      city: "Altamonte Springs",
      state: "FL",
      zip: "32701",
      phone: "(407) 565-7598",
      fax: "(407) 565-7599",
      email: "palmsprings@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Closed",
      },
      image: "/placeholder.svg",
      description:
        "Dedicated center for world-class spine and orthopedic care serving Palm Springs and surrounding Palm Beach County communities with advanced, compassionate treatment.",
      specialties: ["Spine Care", "Orthopedic Surgery", "Pain Management", "Sports Medicine"],
      doctors: ["Dr. Scott Katzman", "Dr. Douglas Slaughter", "Dr. Monica McPhail-Pruitt"],
      amenities: [
        "State-of-the-art surgical suites",
        "Pain management clinic",
        "Physical therapy services",
        "Free parking",
        "Wheelchair accessible",
        "Same-day appointments",
        "Multilingual staff",
      ],
      transportation: {
        parking: "Free parking available",
        public: "Altamonte Mall - 5 minutes away",
        airport: "30 minutes from Orlando International Airport",
      },
      coordinates: { lat: 28.674217, lng: -81.374192 },
    },
    {
      id: "orlando-fl",
      name: "Mountain Spine & Orthopedics Orlando",
      address: "6150 Metrowest Blvd Suite 102",
      city: "Orlando",
      state: "FL",
      zip: "32835",
      phone: "(407) 960-1717",
      fax: "(407) 960-1718",
      email: "orlando@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Closed",
      },
      image: "/placeholder.svg",
      description:
        "Central Florida's premier orthopedic center bringing renowned services to The City Beautiful with state-of-the-art facilities and expert care.",
      specialties: ["Spine Care", "Joint Replacement", "Sports Medicine", "Trauma Care"],
      doctors: ["Dr. Scott Katzman", "Dr. Christopher McCarthy", "Dr. Douglas Slaughter"],
      amenities: [
        "Robotic surgery capabilities",
        "Advanced imaging center",
        "Outpatient surgery center",
        "Free parking",
        "Wheelchair accessible",
        "Same-day appointments",
        "Family-friendly environment",
      ],
      transportation: {
        parking: "Free parking available",
        public: "Lynx Bus - Metrowest stop",
        airport: "25 minutes from Orlando International Airport",
      },
      coordinates: { lat: 28.5144368, lng: -81.4658519 },
    },
    {
      id: "fort-pierce-fl",
      name: "Mountain Spine & Orthopedics Fort Pierce",
      address: "2215 Nebraska Ave Suite 1C",
      city: "Fort Pierce",
      state: "FL",
      zip: "34950",
      phone: "(561) 223-9959",
      fax: "(561) 223-9960",
      email: "fortpierce@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Closed",
      },
      image: "/placeholder.svg",
      description:
        "Top-tier orthopedic care for the Treasure Coast with advanced treatment options including Band-Aid back surgery and minimally invasive techniques.",
      specialties: ["Spine Care", "Minimally Invasive Surgery", "Pain Management", "Sports Medicine"],
      doctors: ["Dr. Scott Katzman", "Dr. David Cowin", "Dr. Monica McPhail-Pruitt"],
      amenities: [
        "Band-Aid back surgery",
        "Laser spine procedures",
        "Physical therapy services",
        "Free parking",
        "Wheelchair accessible",
        "Walk-in clinic",
        "Bilingual staff",
      ],
      transportation: {
        parking: "Free parking available",
        public: "St. Lucie County Transit",
        airport: "45 minutes from Fort Lauderdale Airport",
      },
      coordinates: { lat: 27.432531, lng: -80.344623 },
    },
    {
      id: "palm-beach-gardens-fl",
      name: "Mountain Spine & Orthopedics Palm Beach Gardens",
      address: "3355 Burns Road Suite 304",
      city: "Palm Beach Gardens",
      state: "FL",
      zip: "33410",
      phone: "(561) 556-1802",
      fax: "(561) 556-1803",
      email: "palmbeachgardens@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Closed",
      },
      image: "/placeholder.svg",
      description:
        "South Florida's most trusted spine and musculoskeletal care center serving families throughout Palm Beach County with expert orthopedic care and compassionate clinical service.",
      specialties: ["Spine Care", "Joint Replacement", "Pediatric Orthopedics", "Sports Medicine"],
      doctors: ["Dr. Scott Katzman", "Dr. Douglas Slaughter", "Dr. Monica McPhail-Pruitt"],
      amenities: [
        "Advanced surgical suites",
        "Pediatric orthopedic services",
        "Physical therapy center",
        "Free parking",
        "Wheelchair accessible",
        "Same-day appointments",
        "Multilingual staff",
      ],
      transportation: {
        parking: "Free parking available",
        public: "Palm Tran - Burns Road stop",
        airport: "45 minutes from Palm Beach International",
      },
      coordinates: { lat: 26.8307353, lng: -80.0878284 },
    },
    {
      id: "miami-beach-fl",
      name: "Mountain Spine & Orthopedics Miami Beach",
      address: "8000 SW 67TH Ave, 2nd Floor",
      city: "Miami",
      state: "FL",
      zip: "33143",
      phone: "(954) 987-2047",
      fax: "(954) 987-2048",
      email: "miamibeach@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Closed",
      },
      image: "/placeholder.svg",
      description:
        "South Florida's most trusted spine and joint care center bringing world-class orthopedic services to the heart of this vibrant Miami community.",
      specialties: ["Spine Care", "Sports Medicine", "Joint Replacement", "Pain Management"],
      doctors: ["Dr. Scott Katzman", "Dr. Christopher McCarthy", "Dr. Monica McPhail-Pruitt"],
      amenities: [
        "Advanced diagnostic imaging",
        "Minimally invasive surgery",
        "Sports medicine center",
        "Free parking",
        "Wheelchair accessible",
        "Same-day appointments",
        "Bilingual staff",
      ],
      transportation: {
        parking: "Free parking available",
        public: "Miami-Dade Transit - SW 67th Ave stop",
        airport: "20 minutes from Miami International Airport",
      },
      coordinates: { lat: 25.696306, lng: -80.30121 },
    },
    {
      id: "boca-raton-fl",
      name: "Mountain Spine & Orthopedics Boca Raton",
      address: "1905 Clint Moore Rd #300",
      city: "Boca Raton",
      state: "FL",
      zip: "33496",
      phone: "(561) 544-5501",
      fax: "(561) 544-5502",
      email: "bocaraton@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Closed",
      },
      image: "/placeholder.svg",
      description:
        "The definitive choice for Boca Raton residents seeking sophisticated and effective solutions from a leading orthopedic group with fellowship-trained, board-certified specialists.",
      specialties: ["Spine Care", "Joint Replacement", "Sports Medicine", "Pediatric Orthopedics"],
      doctors: ["Dr. Scott Katzman", "Dr. David Cowin", "Dr. Douglas Slaughter"],
      amenities: [
        "State-of-the-art surgical suites",
        "Pediatric orthopedic services",
        "Physical therapy center",
        "Free parking",
        "Wheelchair accessible",
        "Same-day appointments",
        "Multilingual staff",
      ],
      transportation: {
        parking: "Free parking available",
        public: "Palm Tran - Clint Moore Road stop",
        airport: "45 minutes from Fort Lauderdale Airport",
      },
      coordinates: { lat: 26.408449, lng: -80.125801 },
    },
    {
      id: "altamonte-springs-fl",
      name: "Mountain Spine & Orthopedics Altamonte Springs",
      address: "499 E Central Pkwy #130",
      city: "Altamonte Springs",
      state: "FL",
      zip: "32701",
      phone: "(407) 960-1717",
      fax: "(407) 960-1718",
      email: "altamontesprings@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Closed",
      },
      image: "/placeholder.svg",
      description:
        "Central Florida's trusted orthopedic center bringing renowned services to this vibrant community with state-of-the-art facilities and expert care.",
      specialties: ["Spine Care", "Sports Medicine", "Joint Replacement", "Trauma Care"],
      doctors: ["Dr. Scott Katzman", "Dr. Christopher McCarthy", "Dr. Douglas Slaughter"],
      amenities: [
        "Advanced surgical suites",
        "Sports medicine center",
        "Physical therapy services",
        "Free parking",
        "Wheelchair accessible",
        "Same-day appointments",
        "Bilingual staff",
      ],
      transportation: {
        parking: "Free parking available",
        public: "Lynx Bus - Central Parkway stop",
        airport: "40 minutes from Orlando International Airport",
      },
      coordinates: { lat: 28.670213, lng: -81.374701 },
    },
    {
      id: "davenport-fl",
      name: "Mountain Spine & Orthopedics Davenport",
      address: "2400 North Blvd W Suite C",
      city: "Davenport",
      state: "FL",
      zip: "33837",
      phone: "(863) 777-5805",
      fax: "(863) 777-5806",
      email: "davenport@mountainspineorthopedics.com",
      hours: {
        weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
        saturday: "Saturday: 9:00 AM - 2:00 PM",
        sunday: "Sunday: Closed",
      },
      image: "/placeholder.svg",
      description:
        "Central Florida's trusted orthopedic center delivering accessible, top-tier care with fellowship-trained, board-certified specialists and state-of-the-art facilities.",
      specialties: ["Spine Care", "Orthopedic Surgery", "Sports Medicine", "Trauma Care"],
      doctors: ["Dr. Scott Katzman", "Dr. Christopher McCarthy", "Dr. Douglas Slaughter"],
      amenities: [
        "Advanced surgical suites",
        "Sports medicine center",
        "Physical therapy services",
        "Free parking",
        "Wheelchair accessible",
        "Same-day appointments",
        "Bilingual staff",
      ],
      transportation: {
        parking: "Free parking available",
        public: "Polk County Transit",
        airport: "40 minutes from Orlando International Airport",
      },
      coordinates: { lat: 28.167513, lng: -81.638889 },
    },
  ]

  return (
    <div className="min-h-screen bg-off-white">
      {/* Hero Section */}
      <section className="w-full h-full flex flex-col relative overflow-hidden [mask-composite:intersect] [mask-image:linear-gradient(to_top,transparent,black_6rem)]">
        <NavBar />

        <div className="sm:py-26 py-10">
          <div
            style={{
              filter: 'blur(30px)'
            }}
            className="w-full h-[120px] absolute top-0 z-[1]"
          />
          <Image
            src={'/herosectionimg.jpg'}
            priority={true}
            fetchPriority="high"
            layout='fill'
            className="h-full absolute top-0 object-cover object-center md:object-center w-full"
            alt="Orthopedic Care Locations"
          />
          <div
            className="lg:w-[100%] z-[1] h-full absolute left-0 top-0 md:w-[100%] w-full"
            style={{
              background: 'linear-gradient(180deg, rgba(10, 80, 236, 0.20) 0%, rgba(255, 255, 255, 0.20) 100%)',
            }}
          />
          <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-[60px] z-10 relative">
            <div className="text-center space-y-6">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                <MapPin className="w-3 h-3 mr-1" />
                9 Convenient Locations
              </Badge>

              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 text-balance">
                Find <span className="text-primary">Expert Care</span> Close to Home
              </h1>

              <p className="text-xl text-gray-600 text-pretty max-w-3xl mx-auto">
                With nine state-of-the-art facilities throughout Florida, quality orthopedic care is always within
                reach. Each location offers specialized services and expert physicians.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <OrthoButton size="lg" className="h-10">
                  <Calendar className="w-4 h-4 mr-2" />
                  Find Nearest Location
                </OrthoButton>
                <OrthoButton variant="outline" size="lg">
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </OrthoButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {locations.map((location, index) => (
              <div
                key={location.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-serif font-bold text-trust-navy-900">{location.name}</h2>
                    <p className="text-lg text-warm-gray-700 leading-relaxed">{location.description}</p>
                  </div>

                  {/* Contact Info */}
                  <OrthoCard>
                    <OrthoCardHeader>
                      <OrthoCardTitle className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-medical-blue-600" />
                        Contact Information
                      </OrthoCardTitle>
                    </OrthoCardHeader>
                    <OrthoCardContent className="space-y-3">
                      <div className="space-y-1">
                        <div className="font-medium text-trust-navy-900">{location.address}</div>
                        <div className="text-warm-gray-600">
                          {location.city}, {location.state} {location.zip}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-medical-blue-600" />
                        <span className="text-warm-gray-700">{location.phone}</span>
                      </div>
                      <div className="space-y-1 text-sm text-warm-gray-700">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-medical-blue-600" />
                          <span>{location.hours.weekdays}</span>
                        </div>
                        <div className="ml-6">{location.hours.saturday}</div>
                        <div className="ml-6">{location.hours.sunday}</div>
                      </div>
                    </OrthoCardContent>
                  </OrthoCard>

                  {/* Specialties */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-trust-navy-900">Available Specialties:</h3>
                    <div className="flex flex-wrap gap-2">
                      {location.specialties.map((specialty, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-healing-green-100 text-healing-green-700">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Doctors */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-trust-navy-900">Featured Doctors:</h3>
                    <div className="space-y-2">
                      {location.doctors.map((doctor, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-warm-gray-700">
                          <Stethoscope className="w-4 h-4 text-medical-blue-600" />
                          {doctor}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <OrthoButton>
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Appointment
                    </OrthoButton>
                    <OrthoButton variant="outline">
                      <Navigation className="w-4 h-4 mr-2" />
                      Get Directions
                    </OrthoButton>
                  </div>
                </div>

                <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                  <div className="relative">
                    <div className="rounded-2xl shadow-xl w-full h-80 bg-gray-200 object-cover"
                    >
                      <Hospital className="w-full h-full object-cover text-gray-400" />
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-medical-blue-600 text-white">
                        <Star className="w-4 h-4 mr-1" />
                        Featured Location
                      </Badge>
                    </div>
                  </div>

                  {/* Amenities & Transportation */}
                  <div className="mt-8 space-y-6">
                    <div className="space-y-3">
                      <h3 className="font-semibold text-trust-navy-900 flex items-center gap-2">
                        <Building className="w-5 h-5 text-medical-blue-600" />
                        Amenities & Services
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {location.amenities.map((amenity, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-warm-gray-700">
                            <div className="w-2 h-2 bg-healing-green-500 rounded-full"></div>
                            {amenity}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-semibold text-trust-navy-900 flex items-center gap-2">
                        <Car className="w-5 h-5 text-medical-blue-600" />
                        Transportation & Parking
                      </h3>
                      <div className="space-y-2 text-sm text-warm-gray-700">
                        <div className="flex items-center gap-2">
                          <Car className="w-4 h-4 text-warm-gray-500" />
                          {location.transportation.parking}
                        </div>
                        <div className="flex items-center gap-2">
                          <Bus className="w-4 h-4 text-warm-gray-500" />
                          {location.transportation.public}
                        </div>
                        <div className="flex items-center gap-2">
                          <Plane className="w-4 h-4 text-warm-gray-500" />
                          {location.transportation.airport}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Care */}
      <section className="py-20 bg-medical-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white">24/7 Emergency Orthopedic Care</h2>
            <p className="text-lg text-medical-blue-100 max-w-3xl mx-auto leading-relaxed">
              For urgent orthopedic injuries, our specialists are available around the clock through our emergency
              partners at major hospitals throughout Florida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <OrthoButton size="lg" variant="secondary" className="bg-white text-medical-blue-600">
                <Phone className="w-5 h-5 mr-2" />
                Emergency Line: (561) 223-9959
              </OrthoButton>
              <OrthoButton
                size="lg"
                variant="outline"
                className="hover:text-medical-blue-600"
              >
                Find Emergency Room
              </OrthoButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LocationsPage
