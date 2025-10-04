import type React from "react"
import Image from "next/image"
import { NavBar } from "@/components/ui/navbar"
import { OrthoButton } from "@/components/ui/ortho-button"
import {
  OrthoCard,
  OrthoCardContent,
  OrthoCardDescription,
  OrthoCardHeader,
  OrthoCardTitle,
} from "@/components/ui/ortho-card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Activity,
  Shield,
  Stethoscope,
  Heart,
  Users,
  Award,
  Calendar,
  CheckCircle,
  ArrowRight,
  Clock,
  Star,
  Phone,
} from "lucide-react"
import Link from "next/link"

const ServicesPage = () => {
  const serviceCategories = [
    {
      id: "sports-medicine",
      title: "Sports Medicine",
      icon: Activity,
      description: "Comprehensive care for athletic injuries and performance optimization",
      color: "medical-blue",
      services: [
        {
          name: "ACL Reconstruction",
          description: "Advanced arthroscopic techniques for anterior cruciate ligament repair",
          duration: "2-3 hours",
          recovery: "4-6 months",
          features: ["Minimally invasive", "Same-day surgery", "Accelerated rehab protocols"],
        },
        {
          name: "Rotator Cuff Repair",
          description: "Surgical and non-surgical treatment for shoulder injuries",
          duration: "1-2 hours",
          recovery: "3-4 months",
          features: ["Arthroscopic repair", "Biological augmentation", "Custom rehab plans"],
        },
        {
          name: "Meniscus Surgery",
          description: "Repair and reconstruction of knee cartilage injuries",
          duration: "30-60 minutes",
          recovery: "2-6 weeks",
          features: ["Preservation techniques", "Outpatient procedure", "Quick recovery"],
        },
        {
          name: "Sports Concussion Management",
          description: "Comprehensive evaluation and treatment of head injuries",
          duration: "45 minutes",
          recovery: "Variable",
          features: ["ImPACT testing", "Return-to-play protocols", "Multidisciplinary care"],
        },
      ],
    },
    {
      id: "joint-replacement",
      title: "Joint Replacement",
      icon: Shield,
      description: "State-of-the-art hip, knee, and shoulder replacement procedures",
      color: "healing-green",
      services: [
        {
          name: "Total Knee Replacement",
          description: "Complete knee joint replacement with advanced implant technology",
          duration: "1-2 hours",
          recovery: "6-12 weeks",
          features: ["Robotic-assisted surgery", "Custom implants", "Rapid recovery protocols"],
        },
        {
          name: "Hip Replacement",
          description: "Total and partial hip replacement with minimally invasive techniques",
          duration: "1-2 hours",
          recovery: "6-8 weeks",
          features: ["Anterior approach", "Ceramic bearings", "Same-day discharge options"],
        },
        {
          name: "Shoulder Replacement",
          description: "Total and reverse shoulder replacement procedures",
          duration: "2-3 hours",
          recovery: "3-6 months",
          features: ["3D planning", "Custom guides", "Specialized implants"],
        },
        {
          name: "Revision Surgery",
          description: "Complex revision procedures for failed joint replacements",
          duration: "2-4 hours",
          recovery: "3-6 months",
          features: ["Advanced techniques", "Bone grafting", "Infection management"],
        },
      ],
    },
    {
      id: "spine-care",
      title: "Spine Care",
      icon: Stethoscope,
      description: "Comprehensive spine treatment from conservative care to complex surgery",
      color: "trust-navy",
      services: [
        {
          name: "Disc Replacement",
          description: "Artificial disc replacement to preserve spinal motion",
          duration: "2-3 hours",
          recovery: "6-12 weeks",
          features: ["Motion preservation", "Minimally invasive", "Faster recovery"],
        },
        {
          name: "Spinal Fusion",
          description: "Advanced fusion techniques for spinal instability",
          duration: "2-4 hours",
          recovery: "3-6 months",
          features: ["XLIF/TLIF techniques", "Bone morphogenetic protein", "Navigation guidance"],
        },
        {
          name: "Minimally Invasive Surgery",
          description: "Small incision techniques for various spine conditions",
          duration: "1-2 hours",
          recovery: "2-6 weeks",
          features: ["Reduced scarring", "Less pain", "Quicker recovery"],
        },
        {
          name: "Pain Management",
          description: "Non-surgical treatments for chronic spine pain",
          duration: "30-60 minutes",
          recovery: "Same day",
          features: ["Epidural injections", "Radiofrequency ablation", "Regenerative medicine"],
        },
      ],
    },
    {
      id: "trauma-care",
      title: "Trauma Care",
      icon: Heart,
      description: "Expert treatment for fractures and orthopedic emergencies",
      color: "medical-blue",
      services: [
        {
          name: "Complex Fracture Repair",
          description: "Advanced fixation techniques for complicated fractures",
          duration: "2-4 hours",
          recovery: "6-12 weeks",
          features: ["Internal fixation", "External fixation", "Bone grafting"],
        },
        {
          name: "Polytrauma Management",
          description: "Coordinated care for multiple injury patients",
          duration: "Variable",
          recovery: "Variable",
          features: ["24/7 availability", "Multidisciplinary team", "ICU coordination"],
        },
        {
          name: "Pelvic Reconstruction",
          description: "Complex pelvic fracture repair and reconstruction",
          duration: "3-6 hours",
          recovery: "3-6 months",
          features: ["3D imaging", "Specialized implants", "Rehabilitation focus"],
        },
        {
          name: "Emergency Surgery",
          description: "Urgent orthopedic procedures for acute injuries",
          duration: "1-4 hours",
          recovery: "Variable",
          features: ["24/7 availability", "Rapid response", "Emergency protocols"],
        },
      ],
    },
    {
      id: "pediatric",
      title: "Pediatric Orthopedics",
      icon: Users,
      description: "Specialized care for growing bones and developing bodies",
      color: "healing-green",
      services: [
        {
          name: "Scoliosis Treatment",
          description: "Comprehensive care for spinal curvature in children",
          duration: "Variable",
          recovery: "Variable",
          features: ["Bracing programs", "Minimally invasive surgery", "Growth-friendly implants"],
        },
        {
          name: "Growth Plate Injuries",
          description: "Specialized treatment to preserve growth potential",
          duration: "1-2 hours",
          recovery: "4-8 weeks",
          features: ["Growth preservation", "Specialized techniques", "Long-term monitoring"],
        },
        {
          name: "Congenital Conditions",
          description: "Treatment of birth defects affecting the musculoskeletal system",
          duration: "Variable",
          recovery: "Variable",
          features: ["Multidisciplinary care", "Family support", "Long-term planning"],
        },
        {
          name: "Sports Injuries in Youth",
          description: "Age-appropriate treatment for young athletes",
          duration: "Variable",
          recovery: "Variable",
          features: ["Growth considerations", "Return-to-sport protocols", "Injury prevention"],
        },
      ],
    },
    {
      id: "hand-wrist",
      title: "Hand & Wrist",
      icon: Award,
      description: "Microsurgical expertise for complex hand and wrist conditions",
      color: "trust-navy",
      services: [
        {
          name: "Carpal Tunnel Surgery",
          description: "Endoscopic and open release techniques",
          duration: "30-45 minutes",
          recovery: "2-6 weeks",
          features: ["Minimally invasive", "Same-day surgery", "Quick recovery"],
        },
        {
          name: "Tendon Repair",
          description: "Microsurgical repair of damaged tendons",
          duration: "1-3 hours",
          recovery: "6-12 weeks",
          features: ["Microsurgical techniques", "Early mobilization", "Hand therapy"],
        },
        {
          name: "Nerve Reconstruction",
          description: "Complex nerve repair and reconstruction procedures",
          duration: "2-4 hours",
          recovery: "3-12 months",
          features: ["Microsurgical repair", "Nerve grafting", "Specialized rehabilitation"],
        },
        {
          name: "Wrist Arthroscopy",
          description: "Minimally invasive treatment of wrist conditions",
          duration: "1-2 hours",
          recovery: "4-8 weeks",
          features: ["Small incisions", "Precise treatment", "Faster healing"],
        },
      ],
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
            alt="Comprehensive Orthopedic Services"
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
                <Star className="w-3 h-3 mr-1" />
                Comprehensive Orthopedic Services
              </Badge>
  
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 text-balance">
                Advanced Treatment for Every <span className="text-primary">Orthopedic Need</span>
              </h1>
  
              <p className="text-xl text-gray-600 text-pretty max-w-3xl mx-auto">
                From sports injuries to joint replacement, our board-certified specialists provide world-class care using
                the latest techniques and technology to get you back to your active lifestyle.
              </p>
  
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <OrthoButton size="lg" className="h-10">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Consultation
                </OrthoButton>
                <OrthoButton variant="outline" size="lg">
                  <Phone className="w-4 h-4 mr-2" />
                  Call (561) 223-9959
                </OrthoButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Navigation */}
      <section className="py-12 bg-pure-white border-b border-warm-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="sports-medicine" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-8">
              {serviceCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex items-center gap-2 text-xs lg:text-sm"
                >
                  <category.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{category.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {serviceCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-8">
                {/* Category Header */}
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <div className={`w-12 h-12 bg-${category.color}-100 rounded-lg flex items-center justify-center`}>
                      <category.icon className={`w-6 h-6 text-${category.color}-600`} />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-trust-navy-900">{category.title}</h2>
                  </div>
                  <p className="text-lg text-warm-gray-600 max-w-2xl mx-auto">{category.description}</p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                  {category.services.map((service, index) => (
                    <OrthoCard key={index} className="hover:shadow-xl transition-all duration-300">
                      <OrthoCardHeader>
                        <OrthoCardTitle className="text-xl">{service.name}</OrthoCardTitle>
                        <OrthoCardDescription className="text-base">{service.description}</OrthoCardDescription>
                      </OrthoCardHeader>
                      <OrthoCardContent className="space-y-6">
                        {/* Procedure Details */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-warm-gray-600">
                              <Clock className="w-4 h-4" />
                              Duration
                            </div>
                            <div className="text-sm font-medium text-trust-navy-900">{service.duration}</div>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-warm-gray-600">
                              <Activity className="w-4 h-4" />
                              Recovery
                            </div>
                            <div className="text-sm font-medium text-trust-navy-900">{service.recovery}</div>
                          </div>
                        </div>

                        {/* Features */}
                        <div className="space-y-3">
                          <h4 className="font-medium text-trust-navy-900">Key Features:</h4>
                          <ul className="space-y-2">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center text-sm text-warm-gray-600">
                                <CheckCircle className="w-4 h-4 text-healing-green-500 mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* CTA */}
                        <div className="flex gap-3 pt-4 border-t border-warm-gray-200">
                          <OrthoButton size="sm" className="flex-1">
                            Schedule Consultation
                          </OrthoButton>
                          <OrthoButton variant="outline" size="sm">
                            Learn More
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </OrthoButton>
                        </div>
                      </OrthoCardContent>
                    </OrthoCard>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-20 bg-warm-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-trust-navy-900">
              Your Treatment Journey with Mountain Spine & Orthopedics
            </h2>
            <p className="text-lg text-warm-gray-600 max-w-3xl mx-auto">
              We guide you through every step of your recovery with personalized care and expert support.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Initial Consultation",
                description: "Comprehensive evaluation with our specialists to understand your condition and goals.",
                icon: Stethoscope,
              },
              {
                step: "02",
                title: "Diagnostic Testing",
                description: "Advanced imaging and testing to create a precise diagnosis and treatment plan.",
                icon: Activity,
              },
              {
                step: "03",
                title: "Treatment Plan",
                description: "Personalized treatment approach tailored to your specific needs and lifestyle.",
                icon: Heart,
              },
              {
                step: "04",
                title: "Recovery & Rehab",
                description: "Comprehensive rehabilitation program to ensure optimal healing and return to activity.",
                icon: Award,
              },
            ].map((step, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-medical-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-healing-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-trust-navy-900">{step.title}</h3>
                <p className="text-warm-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance & Financing */}
      <section className="py-20 bg-pure-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-trust-navy-900">
                Insurance & Financing Options
              </h2>
              <p className="text-lg text-warm-gray-700 leading-relaxed">
                We work with most major insurance plans and offer flexible financing options to make your care
                accessible and affordable.
              </p>
              <div className="space-y-4">
                {[
                  "Most major insurance plans accepted",
                  "Pre-authorization assistance provided",
                  "Flexible payment plans available",
                  "CareCredit financing options",
                  "Transparent pricing with no hidden fees",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-healing-green-500 flex-shrink-0" />
                    <span className="text-warm-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/insurance">
                <OrthoButton className="mt-6">
                  View Insurance Information
                  <ArrowRight className="w-4 h-4 ml-2" />
                </OrthoButton>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-medical-blue-50 to-healing-green-50 p-8 rounded-2xl">
              <div className="space-y-6">
                <h3 className="text-2xl font-serif font-bold text-trust-navy-900">Ready to Get Started?</h3>
                <p className="text-warm-gray-700">
                  Schedule your consultation today and take the first step toward recovery.
                </p>
                <div className="space-y-4">
                  <OrthoButton size="lg" className="w-full">
                    <Calendar className="w-5 h-5 mr-2" />
                    Book Your Appointment
                  </OrthoButton>
                  <OrthoButton variant="outline" size="lg" className="w-full">
                    <Phone className="w-5 h-5 mr-2" />
                    Call (561) 223-9959
                  </OrthoButton>
                </div>
                <p className="text-sm text-warm-gray-600 text-center">
                  Same-day appointments available • Telehealth consultations offered
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
