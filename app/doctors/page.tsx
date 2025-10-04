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
  GraduationCap,
  Award,
  MapPin,
  Calendar,
  Star,
  Phone,
  Clock,
  Users,
  Heart,
  Activity,
  Shield,
  Stethoscope,
  CheckCircle,
} from "lucide-react"

const DoctorsPage: React.FC = () => {
  const doctors = [
    {
      id: "dr-katzman",
      name: "Dr. Scott Katzman, MD",
      title: "Spine Orthopedic Surgeon",
      specialty: "Comprehensive Spine Care",
      image: "/ScottKatzman.png",
      education: ["MD - Jefferson Medical College (1989)", "Residency - University of Arizona"],
      fellowships: ["Board Certified Orthopedic Surgeon (1996)"],
      certifications: ["American Board of Orthopedic Surgery", "International Recognition"],
      experience: "25+ years",
      languages: ["English"],
      locations: ["Central Florida"],
      specialties: [
        "Advanced Spinal Care",
        "Outpatient Spine Procedures",
        "Minimally Invasive Techniques",
        "Patient Recovery Focus",
        "International Education",
      ],
      bio: "Dr. Scott Katzman is an internationally recognized, board-certified orthopedic surgeon who specializes in comprehensive spine care with a focus on patient outcomes and recovery. A leader in the field since 1996, he provides expert orthopedic care and actively educates fellow surgeons on advanced techniques worldwide.",
      achievements: [
        "Top Orthopedic Spine Surgeon 2023 award by FindATopDoc",
        "Named Top New Jersey Doctor by Inside New Jersey (2015)",
        "Clinical instructor for Biomet, Johnson & Johnson, Orthocore, Kyphon, and Clarus",
        "One of the most sought after spinal surgeons in the U.S.",
        "International lecturer and educator",
      ],
      category: "spine-care",
    },
    {
      id: "dr-cowin",
      name: "Dr. David Cowin, MD",
      title: "Orthopedic Surgeon",
      specialty: "General Orthopedics & Spine Care",
      image: "/David.png",
      education: ["MD - University of Florida Medical School (1998)", "Residency - University of Florida Department of Orthopedics"],
      fellowships: ["Bone and Joint Institute - Total Joint Reconstruction"],
      certifications: ["Board-Certified Orthopedic Surgeon", "Research Honors"],
      experience: "20+ years",
      languages: ["English"],
      locations: ["Central Florida"],
      specialties: [
        "Joint Reconstruction",
        "Comprehensive Spine Care",
        "Upper & Lower Extremity Care",
        "Advanced Orthopedic Procedures",
        "Patient-First Approach",
      ],
      bio: "Dr. David Cowin is a highly skilled orthopedic surgeon who provides personalized, patient-first care for a wide range of conditions affecting the spine and extremities. He specializes in comprehensive orthopedic treatments and advanced techniques to restore function and relieve pain.",
      achievements: [
        "Doctor of Medicine from University of Florida with research honors",
        "Advanced training at Bone and Joint Institute in Arizona",
        "Undergraduate research in orthopedic surgery at Dartmouth College",
        "Specializes in comprehensive spine care and advanced orthopedic procedures",
        "Experience treating both upper and lower extremities and spine conditions",
      ],
      category: "general-orthopedics",
    },
    {
      id: "dr-mccarthy",
      name: "Dr. Christopher McCarthy, MD",
      title: "Spine Orthopedic Surgeon",
      specialty: "Dual-Trained Orthopedic & Emergency Medicine",
      image: "/ChristopherMcarthy.png",
      education: ["MD - Rutgers New Jersey Medical School", "Princeton University (Magna Cum Laude)"],
      fellowships: ["Emergency Medicine - Harvard", "Spine Surgery - Brown University"],
      certifications: ["Dual Board Certification", "Orthopedic Surgery & Emergency Medicine"],
      experience: "15+ years",
      languages: ["English"],
      locations: ["Central Florida"],
      specialties: [
        "Complex Spinal Conditions",
        "Spinal Trauma",
        "Comprehensive Spine Care",
        "Reconstructive Surgery",
        "Sports-Related Injuries",
      ],
      bio: "With elite training from Princeton, Harvard, and Brown University, Dr. Christopher McCarthy is an orthopedic spine surgeon whose expertise is uniquely enhanced by a second residency in emergency medicine. This powerful combination of skills enables him to treat complex spinal conditions with unmatched precision and compassionate care.",
      achievements: [
        "Dual-trained in Orthopedic Surgery and Emergency Medicine",
        "Graduated magna cum laude from Princeton University",
        "Completed Emergency Medicine training at Harvard",
        "Spine Surgery fellowship at Brown University",
        "Former EMS Director at St. Vincent's Hospital, NYC",
        "Treated championship-level athletes, including the Boston Red Sox",
        "Performed hundreds of major spine trauma surgeries at a top trauma center",
      ],
      category: "spine-care",
    },
    {
      id: "dr-mcphail-pruitt",
      name: "Dr. Monica McPhail-Pruitt, MD",
      title: "Pain Management Specialist",
      specialty: "Anesthesiology & Pain Medicine",
      image: "/Monica.png",
      education: ["MD - Northwestern University Feinberg School of Medicine (1996)", "BA - University of Michigan (1991)"],
      fellowships: ["Multidisciplinary Pain Management - University of Michigan"],
      certifications: ["Double Board-Certified", "Anesthesiology & Pain Medicine"],
      experience: "25+ years",
      languages: ["English"],
      locations: ["Central Florida"],
      specialties: [
        "Perioperative Pain Strategies",
        "Anesthesia Services",
        "Pain Medicine Application",
        "Comprehensive Perioperative Care",
        "Patient Comfort & Safety",
      ],
      bio: "Dr. Monica McPhail-Pruitt is a highly respected anesthesiologist, dually board-certified in both anesthesiology and pain medicine, who specializes in developing expert perioperative pain strategies. Her compassionate, patient-centered approach ensures individuals are fully supported through the healing process, helping them achieve smoother recoveries and an improved quality of life.",
      achievements: [
        "Double board-certified in anesthesiology and pain medicine",
        "Fellowship-trained in multidisciplinary pain management",
        "Certified ACLS and BLS provider with the American Heart Association",
        "Over two decades of experience in medical anesthesia and pain relief",
        "Member of the American Society of Anesthesiologists",
        "Expert in comprehensive consultations and perioperative care",
      ],
      category: "pain-management",
    },
    {
      id: "dr-slaughter",
      name: "Dr. Douglas Slaughter, MD",
      title: "Orthopedic Spine Surgeon",
      specialty: "Comprehensive & Reconstructive Spine Surgery",
      image: "/DouglasSlaughter.png",
      education: ["MD - University of Cincinnati College of Medicine", "BS - The Ohio State University (Mechanical Engineering & Biochemistry)"],
      fellowships: ["Spinal Reconstructive Surgery - Beth Israel Spine Institute, NYC"],
      certifications: ["Board-Certified Orthopedic Surgeon", "Top Orthopedic Spine Surgeon 2023"],
      experience: "21+ years",
      languages: ["English"],
      locations: ["Central Florida"],
      specialties: [
        "Comprehensive Spine Surgery",
        "Reconstructive Techniques",
        "Spinal Trauma",
        "Advanced Surgical Methods",
        "Patient-Centered Care",
      ],
      bio: "Dr. Douglas Slaughter is a board-certified orthopedic spine surgeon with over two decades of experience, whose unique background in mechanical engineering informs his expertise in comprehensive and reconstructive techniques. Recognized as a 2023 Top Orthopedic Spine Surgeon, he provides highly personalized, patient-centered care designed to restore mobility and relieve pain.",
      achievements: [
        "Over 21 years of experience in orthopedic spine surgery",
        "Named Top Orthopedic Spine Surgeon in 2023 by Findatopdoc",
        "Advanced spinal reconstructive training at Beth Israel Spine Institute in New York City",
        "Background in mechanical engineering and biochemistry",
        "Served in the United States Army Reserves during undergraduate studies",
        "Pioneered comprehensive techniques now taught to surgeons across the western U.S.",
        "Currently practicing at Mountain Spine & Orthopedics",
      ],
      category: "spine-care",
    },
  ]

  const specialtyCategories = [
    { id: "all", label: "All Doctors", icon: Users },
    { id: "spine-care", label: "Spine Care", icon: Stethoscope },
    { id: "general-orthopedics", label: "General Orthopedics", icon: Shield },
    { id: "pain-management", label: "Pain Management", icon: Heart },
  ]

  const filteredDoctors = (category: string) => {
    if (category === "all") return doctors
    return doctors.filter((doctor) => doctor.category === category)
  }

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
            alt="Expert Orthopedic Team"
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
                <Award className="w-3 h-3 mr-1" />
                Board-Certified Specialists
              </Badge>

              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 text-balance">
                Meet Our <span className="text-primary">Expert Team</span> of Orthopedic Specialists
              </h1>

              <p className="text-xl text-gray-600 text-pretty max-w-3xl mx-auto">
                Our fellowship-trained surgeons bring decades of combined experience and cutting-edge expertise to provide
                you with the highest quality orthopedic care in Central Florida.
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

      {/* Team Stats */}
      <section className="py-12 bg-pure-white border-b border-warm-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-medical-blue-600">15+</div>
              <div className="text-sm text-warm-gray-600">Specialist Doctors</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-healing-green-600">100+</div>
              <div className="text-sm text-warm-gray-600">Years Combined Experience</div>
            </div>
            {/* <div className="space-y-2">
              <div className="text-3xl font-bold text-medical-blue-600">6</div>
              <div className="text-sm text-warm-gray-600">Medical Specialties</div>
            </div> */}
            <div className="space-y-2">
              <div className="text-3xl font-bold text-healing-green-600">10,000+</div>
              <div className="text-sm text-warm-gray-600">Successful Procedures</div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Directory */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="all" className="w-fit">
            <div className="flex justify-center mb-12 items-center">
              <TabsList className="w-fit ">
                {specialtyCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex items-center gap-2 text-xs lg:text-sm"
                  >
                    <category.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{category.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {specialtyCategories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredDoctors(category.id).map((doctor) => (
                    <OrthoCard key={doctor.id} className="hover:shadow-xl transition-all duration-300">
                      <OrthoCardHeader className="text-center">
                        <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-warm-gray-100">
                          <img
                            src={doctor.image || "/placeholder.svg"}
                            alt={doctor.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <OrthoCardTitle className="text-xl">{doctor.name}</OrthoCardTitle>
                        <div className="text-medical-blue-600 font-medium">{doctor.title}</div>
                        <OrthoCardDescription className="text-center">{doctor.specialty}</OrthoCardDescription>
                      </OrthoCardHeader>
                      <OrthoCardContent className="space-y-4">
                        {/* Experience & Languages */}
                        <div className="flex justify-between text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-warm-gray-500" />
                            <span className="text-warm-gray-600">{doctor.experience}</span>
                          </div>
                          <div className="text-warm-gray-600">{doctor.languages.join(", ")}</div>
                        </div>

                        {/* Locations */}
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-warm-gray-500" />
                          <span className="text-warm-gray-600">{doctor.locations.join(", ")}</span>
                        </div>

                        {/* Top Specialties */}
                        <div className="space-y-2">
                          <h4 className="font-medium text-trust-navy-900 text-sm">Specialties:</h4>
                          <div className="flex flex-wrap gap-1">
                            {doctor.specialties.slice(0, 3).map((specialty, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                            {doctor.specialties.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{doctor.specialties.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex gap-2 pt-4 border-t border-warm-gray-200">
                          <OrthoButton size="sm" className="flex-1">
                            <Calendar className="w-4 h-4 mr-1" />
                            Book Appointment
                          </OrthoButton>
                          <OrthoButton variant="outline" size="sm">
                            View Profile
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

      {/* Featured Doctor Spotlight */}
      <section className="py-20 bg-warm-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="bg-healing-green-100 text-healing-green-700">
                <Star className="w-4 h-4 mr-2" />
                Featured Doctor
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-trust-navy-900">Dr. Scott Katzman, MD</h2>
              <p className="text-lg text-medical-blue-600 font-medium">
                Spine Orthopedic Surgeon • Comprehensive Spine Care
              </p>
              <p className="text-warm-gray-700 leading-relaxed">
                Dr. Katzman is an internationally recognized, board-certified orthopedic surgeon who specializes in comprehensive spine care with a focus on patient outcomes and recovery. A leader in the field since 1996, he provides expert orthopedic care and actively educates fellow surgeons on advanced techniques worldwide.
              </p>

              <div className="space-y-4">
                <h3 className="font-semibold text-trust-navy-900">Notable Achievements:</h3>
                <ul className="space-y-2">
                  {[
                    "Top Orthopedic Spine Surgeon 2023 award by FindATopDoc",
                    "Named Top New Jersey Doctor by Inside New Jersey (2015)",
                    "Clinical instructor for Biomet, Johnson & Johnson, Orthocore, Kyphon, and Clarus",
                    "One of the most sought after spinal surgeons in the U.S.",
                  ].map((achievement, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-healing-green-500 flex-shrink-0" />
                      <span className="text-warm-gray-700 text-sm">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 pt-4">
                <OrthoButton>
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule with Dr. Katzman
                </OrthoButton>
                <OrthoButton variant="outline">View Full Profile</OrthoButton>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <Image width={500} height={500} src="/ScottKatzman.png" alt="Dr. Scott Katzman" className="rounded-2xl shadow-2xl" />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-medical-blue-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-healing-green-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Doctors */}
      <section className="py-20 bg-pure-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-trust-navy-900">
              Why Choose Mountain Spine & Orthopedics Doctors?
            </h2>
            <p className="text-lg text-warm-gray-600 max-w-3xl mx-auto">
              Our physicians are not just experts in their fields—they're dedicated to providing compassionate,
              personalized care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: GraduationCap,
                title: "Fellowship Trained",
                description: "All our specialists have completed advanced fellowship training in their subspecialties.",
              },
              {
                icon: Award,
                title: "Board Certified",
                description: "Every doctor is board-certified by the American Board of Orthopedic Surgery.",
              },
              {
                icon: Star,
                title: "Recognized Excellence",
                description: "Our physicians are consistently recognized as top doctors by their peers and patients.",
              },
              {
                icon: Heart,
                title: "Patient-Centered Care",
                description: "We prioritize your comfort, understanding, and involvement in your treatment decisions.",
              },
            ].map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-medical-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <feature.icon className="w-8 h-8 text-medical-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-trust-navy-900">{feature.title}</h3>
                <p className="text-warm-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-medical-blue-600 to-medical-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white text-balance">
                Ready to Meet Your Orthopedic Specialist?
              </h2>
              <p className="text-lg text-medical-blue-100 leading-relaxed text-pretty">
                Schedule a consultation with one of our expert physicians and take the first step toward recovery.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <OrthoButton
                size="lg"
                variant="secondary"
                className="bg-white text-medical-blue-600 hover:bg-warm-gray-50"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Consultation
              </OrthoButton>
              <OrthoButton
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-medical-blue-600"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call (561) 223-9959
              </OrthoButton>
            </div>

            <p className="text-sm text-medical-blue-200">
              Same-day appointments available • Most insurance plans accepted • Telehealth consultations offered
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DoctorsPage
