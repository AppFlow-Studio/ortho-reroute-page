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
import { OrthoAlert } from "@/components/ui/ortho-alert"
import { Badge } from "@/components/ui/badge"
import { Shield, CheckCircle, Phone, FileText, CreditCard, Calendar, DollarSign, Info } from "lucide-react"

const InsurancePage: React.FC = () => {
  const majorInsurancePlans = [
    {
      category: "Private Insurance Plans",
      plans: [
        "Aetna",
        "Blue Cross Blue Shield",
        "United Healthcare",
        "Cigna Healthcare",
        "Aetna",
        "Meritan Healthcare",
        "Multiplan",
        "Bright Health Group",
        "PPO"
      ],
    },
  ]

  const financingOptions = [
    {
      name: "CareCredit",
      description: "Healthcare financing with promotional periods and low monthly payments",
      features: ["0% APR promotional periods", "Extended payment plans", "Instant approval", "No prepayment penalties"],
      icon: CreditCard,
    },
    {
      name: "Payment Plans",
      description: "Flexible in-house payment arrangements tailored to your budget",
      features: [
        "No interest charges",
        "Customized payment schedules",
        "Automatic payments",
        "No credit check required",
      ],
      icon: Calendar,
    },
    {
      name: "HSA/FSA",
      description: "Use your Health Savings Account or Flexible Spending Account",
      features: ["Tax-advantaged payments", "Direct billing available", "Receipt documentation", "Easy reimbursement"],
      icon: DollarSign,
    },
  ]

  const preAuthServices = [
    "MRI and CT scans",
    "Surgical procedures",
    "Physical therapy (some plans)",
    "Durable medical equipment",
    "Specialty consultations",
    "Injections and procedures",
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
            alt="Insurance and Financial Services"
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
                <Shield className="w-3 h-3 mr-1" />
                Insurance & Financial Services
              </Badge>

              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 text-balance">
                Making Quality Care <span className="text-primary">Accessible & Affordable</span>
              </h1>

              <p className="text-xl text-gray-600 text-pretty max-w-3xl mx-auto">
                We work with most major insurance plans and offer flexible financing options to ensure you can access the
                orthopedic care you need without financial stress.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <OrthoButton size="lg" className="h-10">
                  <Phone className="w-4 h-4 mr-2" />
                  Verify Your Insurance
                </OrthoButton>
                <OrthoButton variant="outline" size="lg">
                  <FileText className="w-4 h-4 mr-2" />
                  Download Forms
                </OrthoButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Alert */}
      <section className="py-6 bg-pure-white border-b border-warm-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <OrthoAlert variant="info" title="Insurance Verification">
            We recommend calling your insurance provider or our office to verify coverage and benefits before your
            appointment. Our staff is happy to help with pre-authorization when required.
          </OrthoAlert>
        </div>
      </section>

      {/* Accepted Insurance Plans */}
      <section className="py-20 bg-pure-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-trust-navy-900">Accepted Insurance Plans</h2>
            <p className="text-lg text-warm-gray-600 max-w-3xl mx-auto">
              We work with most major insurance providers to make your care as affordable as possible.
            </p>
          </div>

          <div className="grid  gap-8">
            {majorInsurancePlans.map((category, index) => (
              <OrthoCard key={index} className="hover:shadow-lg transition-shadow">
                <OrthoCardHeader>
                  <OrthoCardTitle className="text-lg flex items-center gap-2">
                    <Shield className="w-5 h-5 text-medical-blue-600" />
                    {category.category}
                  </OrthoCardTitle>
                </OrthoCardHeader>
                <OrthoCardContent>
                  <ul className="space-y-2">
                    {category.plans.map((plan, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-warm-gray-700">
                        <CheckCircle className="w-4 h-4 text-healing-green-500 flex-shrink-0" />
                        {plan}
                      </li>
                    ))}
                  </ul>
                </OrthoCardContent>
              </OrthoCard>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-warm-gray-600 mb-4">Don't see your insurance plan listed? We may still accept it.</p>
            <OrthoButton>
              <Phone className="w-4 h-4 mr-2" />
              Call to Verify Coverage
            </OrthoButton>
          </div>
        </div>
      </section>

      {/* Financing Options */}
      <section className="py-20 bg-warm-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-trust-navy-900">
              Flexible Financing Options
            </h2>
            <p className="text-lg text-warm-gray-600 max-w-3xl mx-auto">
              Multiple payment options to fit your budget and make quality orthopedic care accessible.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {financingOptions.map((option, index) => (
              <OrthoCard key={index} className="hover:shadow-xl transition-all duration-300">
                <OrthoCardHeader className="text-center">
                  <div className="w-16 h-16 bg-medical-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <option.icon className="w-8 h-8 text-medical-blue-600" />
                  </div>
                  <OrthoCardTitle className="text-xl">{option.name}</OrthoCardTitle>
                  <OrthoCardDescription className="text-center">{option.description}</OrthoCardDescription>
                </OrthoCardHeader>
                <OrthoCardContent>
                  <ul className="space-y-3">
                    {option.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-warm-gray-700">
                        <CheckCircle className="w-4 h-4 text-healing-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <OrthoButton variant="outline" size="sm" className="w-full mt-6">
                    Learn More
                  </OrthoButton>
                </OrthoCardContent>
              </OrthoCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Authorization Process */}
      <section className="py-20 bg-pure-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-trust-navy-900">
                Pre-Authorization Made Simple
              </h2>
              <p className="text-lg text-warm-gray-700 leading-relaxed">
                Our experienced insurance team handles the pre-authorization process for you, ensuring all necessary
                approvals are obtained before your treatment.
              </p>

              <div className="space-y-4">
                <h3 className="font-semibold text-trust-navy-900">Services That May Require Pre-Authorization:</h3>
                <div className="grid grid-cols-2 gap-2">
                  {preAuthServices.map((service, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-warm-gray-700">
                      <FileText className="w-4 h-4 text-medical-blue-600 flex-shrink-0" />
                      {service}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-healing-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-trust-navy-900 mb-3 flex items-center gap-2">
                  <Info className="w-5 h-5 text-healing-green-600" />
                  Our Promise to You
                </h3>
                <ul className="space-y-2 text-sm text-warm-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-healing-green-500" />
                    We handle all insurance paperwork
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-healing-green-500" />
                    Transparent pricing with no hidden fees
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-healing-green-500" />
                    Financial counseling available
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-healing-green-500" />
                    Payment plans for any remaining balance
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <OrthoCard className="bg-gradient-to-br from-medical-blue-50 to-healing-green-50">
                <OrthoCardHeader>
                  <OrthoCardTitle className="text-2xl">Insurance Verification Process</OrthoCardTitle>
                </OrthoCardHeader>
                <OrthoCardContent className="space-y-6">
                  <div className="space-y-4">
                    {[
                      {
                        step: "1",
                        title: "Schedule Your Appointment",
                        description: "Call us or book online with your insurance information ready.",
                      },
                      {
                        step: "2",
                        title: "We Verify Your Benefits",
                        description: "Our team checks your coverage and obtains any required pre-authorizations.",
                      },
                      // {
                      //   step: "3",
                      //   title: "Receive Cost Estimate",
                      //   description: "We provide a clear breakdown of your expected costs before treatment.",
                      // },
                      {
                        step: "3",
                        title: "Focus on Your Recovery",
                        description: "With finances handled, you can concentrate on getting better.",
                      },
                    ].map((step, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="w-8 h-8 bg-medical-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                          {step.step}
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-trust-navy-900">{step.title}</h4>
                          <p className="text-sm text-warm-gray-600">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </OrthoCardContent>
              </OrthoCard>

              <div className="text-center space-y-4">
                <h3 className="text-xl font-semibold text-trust-navy-900">Questions About Your Coverage?</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <OrthoButton className="flex-1">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Insurance Team
                  </OrthoButton>
                  <OrthoButton variant="outline" className="flex-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Consultation
                  </OrthoButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Information */}
      <section className="py-20 bg-warm-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-trust-navy-900 mb-4">
                Important Insurance Information
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <OrthoAlert variant="warning" title="What to Bring to Your Appointment">
                <ul className="space-y-1 text-sm mt-2">
                  <li>• Current insurance card (front and back)</li>
                  <li>• Photo identification</li>
                  <li>• Referral form (if required by your plan)</li>
                  <li>• List of current medications</li>
                  <li>• Previous imaging studies or reports</li>
                </ul>
              </OrthoAlert>

              <OrthoAlert variant="info" title="Understanding Your Benefits">
                <ul className="space-y-1 text-sm mt-2">
                  <li>• Deductible: Amount you pay before insurance kicks in</li>
                  <li>• Copay: Fixed amount you pay for each visit</li>
                  <li>• Coinsurance: Percentage you pay after deductible</li>
                  <li>• Out-of-pocket maximum: Most you'll pay in a year</li>
                </ul>
              </OrthoAlert>
            </div>

            <div className="bg-medical-blue-600 rounded-2xl p-8 text-center text-white">
              <h3 className="text-2xl font-serif font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-medical-blue-100 mb-6 max-w-2xl mx-auto">
                Don't let insurance questions delay your care. Our financial counselors are here to help you understand
                your benefits and explore all available options.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <OrthoButton size="lg" variant="secondary" className="bg-white text-black">
                  <Phone className="w-5 h-5 mr-2" />
                  Verify Insurance Now
                </OrthoButton>
                <OrthoButton
                  size="lg"
                  variant="outline"
                  className="text-black hover:text-medical-blue-600"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Appointment
                </OrthoButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default InsurancePage
