import type { Metadata } from "next"
import Link from "next/link"
import { NavBar } from "@/components/ui/navbar"
import { Award, GraduationCap, ShieldCheck, Phone, Calendar } from "lucide-react"

/**
 * Awards, board certifications and training of the Mountain Spine & Orthopedics doctors.
 *
 * Source: the practice's main site, mountainspineorthopedics.com/about/awards (its
 * components/data/recognitions.ts, read 2026-12-18). Same facts, written for this site.
 * Rules carried over from there: every entry names who gave it, and the date where there is one;
 * no "award-winning", "top" or "best" in our own voice; a directory award names the directory.
 * Only doctors the main site currently shows are listed here.
 */

const MAIN = "https://mountainspineorthopedics.com"
const PATH = "/about/awards"
const title = "Awards, Board Certifications and Training | Mountain Spine & Orthopedics"
const description =
  "Who recognized the doctors at Mountain Spine & Orthopedics, which boards certified them and where they trained, with the source and year of each."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://mountainspineortho.com${PATH}` },
  openGraph: { title, description, url: `https://mountainspineortho.com${PATH}`, type: "website" },
  robots: { index: true, follow: true },
}

type Recognition = { title: string; by: string; date?: string }

type Doctor = {
  slug: string
  name: string
  role: string
  photo: string
  plaque?: { src: string; alt: string }
  awards?: Recognition[]
  certifications?: Recognition[]
  training?: Recognition[]
}

const doctors: Doctor[] = [
  {
    slug: "dr-douglas-slaughter",
    name: "Dr. Douglas Slaughter",
    role: "Orthopedic Spine Surgeon",
    photo: "/DouglasSlaughter.png",
    plaque: { src: "/toporthoslaughter.webp", alt: "Top Orthopedic Spine Surgeon 2023 award from Findatopdoc, Dr. Douglas Slaughter" },
    awards: [{ title: "Top Orthopedic Spine Surgeon", by: "Findatopdoc", date: "2023" }],
    certifications: [{ title: "Orthopaedic Surgery", by: "American Board of Orthopaedic Surgery" }],
    training: [{ title: "Fellowship in spinal reconstructive surgery", by: "Beth Israel Spine Institute, New York", date: "2000 to 2001" }],
  },
  {
    slug: "dr-johnson-ho",
    name: "Dr. Johnson Ho",
    role: "Orthopedic Physician",
    photo: "https://www.orthopedicandlaserspinesurgery.com/wp-content/uploads/Johnson-Ho.jpg",
    awards: [
      { title: "Resident Physician of the Year", by: "Kings County" },
      { title: "Barry M. Goldwater Scholarship", by: "Barry Goldwater Scholarship and Excellence in Education Foundation" },
    ],
  },
  {
    slug: "dr-david-cowin",
    name: "Dr. David Cowin",
    role: "Orthopedic Surgeon",
    photo: "/David.png",
    certifications: [{ title: "Orthopaedic Surgery", by: "American Board of Orthopaedic Surgery" }],
    training: [{ title: "Residency in orthopaedic surgery", by: "University of Florida" }],
  },
  {
    slug: "dr-dean-sorrento",
    name: "Dr. Dean Sorrento",
    role: "Foot & Ankle Podiatric Surgeon",
    photo: "https://www.orthopedicandlaserspinesurgery.com/wp-content/uploads/dr-dean-sorrento-bio.png.webp",
    certifications: [{ title: "Foot and Ankle Surgery", by: "American Board of Foot and Ankle Surgery" }],
  },
  {
    slug: "dr-christopher-mccarthy",
    name: "Dr. Christopher McCarthy",
    role: "Orthopedic Spine Surgeon",
    photo: "/ChristopherMcarthy.png",
    training: [{ title: "Fellowship in spine surgery", by: "Brown University", date: "2016 to 2017" }],
  },
  {
    slug: "dr-steven-schiebert",
    name: "Dr. Steven Schiebert",
    role: "Orthopedic Spine Surgeon",
    photo: "https://www.orthopedicandlaserspinesurgery.com/wp-content/uploads/Steven-Schiebert.webp",
    training: [{ title: "Fellowship in spine surgery", by: "Brown University", date: "2012 to 2013" }],
  },
  {
    slug: "dr-howard-sharf",
    name: "Dr. Howard Sharf",
    role: "Orthopedic Spine Surgeon",
    photo: "https://www.orthopedicandlaserspinesurgery.com/wp-content/uploads/howard-sharf.webp",
    training: [{ title: "Published surgical research", by: "American Journal of Surgery", date: "1984" }],
  },
]

type Key = "awards" | "certifications" | "training"

const sections: { key: Key; heading: string; intro: string; Icon: typeof Award }[] = [
  { key: "awards", heading: "Honors and recognition", intro: "Each honor below names the organization that gave it.", Icon: Award },
  { key: "certifications", heading: "Specialty board certification", intro: "The board that certified each doctor in their specialty.", Icon: ShieldCheck },
  { key: "training", heading: "Fellowships, residency and research", intro: "Where each doctor trained after medical school, and published work.", Icon: GraduationCap },
]

const given = (r: Recognition) => `${r.by}${r.date ? `, ${r.date}` : ""}`
const profile = (d: Doctor) => `${MAIN}/about/meetourdoctors/${d.slug}`

/** Structured data: each doctor as a Physician of the practice, with the honors and boards named on this page. */
const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "Mountain Spine & Orthopedics",
  url: MAIN,
  sameAs: ["https://mountainspineortho.com"],
  employee: doctors.map((d) => ({
    "@type": "Physician",
    name: d.name,
    url: profile(d),
    ...(d.awards?.length ? { award: d.awards.map((a) => `${a.title} (${given(a)})`) } : {}),
    ...(d.certifications?.length
      ? { hasCredential: d.certifications.map((c) => ({ "@type": "EducationalOccupationalCredential", name: `Board certification: ${c.title}`, recognizedBy: { "@type": "Organization", name: c.by } })) }
      : {}),
  })),
}

function Photo({ d, className }: { d: Doctor; className: string }) {
  // Plain img, as on this site's other pages (next.config has images.unoptimized).
  return <img src={d.photo} alt={d.name} className={`h-full w-full object-cover object-top ${className}`} loading="lazy" />
}

function Entry({ r, light = false }: { r: Recognition; light?: boolean }) {
  return (
    <li className={`border-l-4 pl-4 ${light ? "border-white" : "border-[#0A50EC]"}`}>
      <p className={`font-semibold leading-snug ${light ? "text-white" : "text-[#252932]"}`}>{r.title}</p>
      <p className={light ? "text-white/90" : "text-[#424959]"}>{given(r)}</p>
    </li>
  )
}

export default function AwardsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* The shared NavBar has no background of its own, so page text would show through it while scrolling. */}
      <div className="sticky top-0 z-50 bg-white">
        <NavBar />
      </div>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <p className="text-sm font-medium text-[#0A50EC]">Mountain Spine &amp; Orthopedics</p>
        <h1 className="mt-2 text-4xl lg:text-5xl font-bold text-[#252932] text-balance">
          Awards, board certifications and training of our doctors
        </h1>
        <p className="mt-6 text-lg text-[#424959] max-w-3xl">
          Before you choose a surgeon, it helps to know who has vouched for them. Here is each recognition our doctors hold,
          the organization behind it and the year where one applies. Mountain Spine &amp; Orthopedics treats spine and joint
          conditions at offices in Florida, New Jersey, New York, Pennsylvania and Georgia.
        </p>

        {sections.map(({ key, heading, intro, Icon }) => {
          const rows = doctors.filter((d) => d[key]?.length)
          if (!rows.length) return null
          return (
            <section key={key} className="mt-16" aria-labelledby={key}>
              <div className="flex items-center gap-3">
                <Icon className="h-6 w-6 text-[#0A50EC]" aria-hidden="true" />
                <h2 id={key} className="text-2xl md:text-3xl font-semibold text-[#252932]">{heading}</h2>
              </div>
              <p className="mt-2 text-[#424959]">{intro}</p>

              {key === "awards" && (
                <ul className="mt-8 space-y-6">
                  {rows.map((d) => (
                    <li key={d.slug} className="flex flex-col overflow-hidden rounded-3xl bg-[#0A50EC] text-white sm:flex-row">
                      <div className="h-72 w-full shrink-0 bg-[#DCE8FF] sm:h-auto sm:min-h-[280px] sm:w-[240px]">
                        <Photo d={d} className="" />
                      </div>
                      <div className="flex flex-1 flex-col gap-8 p-7 md:p-10 lg:flex-row lg:items-center">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-2xl font-semibold">
                            <a href={profile(d)} className="underline-offset-4 hover:underline">{d.name}</a>
                          </h3>
                          <p className="mt-1 text-white/90">{d.role}</p>
                          <ul className="mt-6 space-y-4">
                            {d.awards!.map((r) => <Entry key={r.title} r={r} light />)}
                          </ul>
                        </div>
                        {d.plaque && (
                          <img src={d.plaque.src} alt={d.plaque.alt} className="h-auto w-[170px] shrink-0 rounded-md shadow-xl md:w-[190px]" loading="lazy" />
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {key === "certifications" && (
                <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rows.map((d) => (
                    <li key={d.slug} className="rounded-3xl bg-[#F2F8FF] p-6">
                      <div className="h-32 w-32 overflow-hidden rounded-full bg-white ring-4 ring-white">
                        <Photo d={d} className="" />
                      </div>
                      <h3 className="mt-5 text-xl font-semibold">
                        <a href={profile(d)} className="text-[#0A50EC] hover:underline">{d.name}</a>
                      </h3>
                      <p className="text-[#424959]">{d.role}</p>
                      <ul className="mt-4 space-y-3">
                        {d.certifications!.map((r) => <Entry key={r.title} r={r} />)}
                      </ul>
                    </li>
                  ))}
                </ul>
              )}

              {key === "training" && (
                <ul className="mt-6 divide-y divide-[#DCDEE1] border-y border-[#DCDEE1]">
                  {rows.map((d) => (
                    <li key={d.slug} className="grid grid-cols-[64px_1fr] items-center gap-x-4 gap-y-3 py-5 md:grid-cols-[88px_1fr_1.4fr] md:gap-x-7">
                      <div className="h-16 w-16 overflow-hidden rounded-full bg-[#F2F8FF] md:h-[88px] md:w-[88px]">
                        <Photo d={d} className="" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">
                          <a href={profile(d)} className="text-[#0A50EC] hover:underline">{d.name}</a>
                        </h3>
                        <p className="text-[#424959]">{d.role}</p>
                      </div>
                      <ul className="col-span-2 space-y-3 md:col-span-1">
                        {d.training!.map((r) => <Entry key={r.title} r={r} />)}
                      </ul>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )
        })}

        <p className="mt-12 text-sm text-[#424959]">
          The same list is kept on our main website, with each doctor&apos;s full profile:{" "}
          <a href={`${MAIN}/about/awards`} className="text-[#0A50EC] hover:underline">mountainspineorthopedics.com/about/awards</a>.
        </p>

        <section className="mt-12 rounded-2xl bg-[#F2F8FF] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-[#252932]">Book a visit with one of our doctors</h2>
          <p className="mt-2 text-[#424959]">Tell us where it hurts and which office suits you.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href={`${MAIN}/find-care/book-an-appointment`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0A50EC] px-6 py-3 font-semibold text-white">
              <Calendar className="h-4 w-4" aria-hidden="true" /> Book an appointment
            </a>
            <a href="tel:+15612239959" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#0A50EC] px-6 py-3 font-semibold text-[#0A50EC]">
              <Phone className="h-4 w-4" aria-hidden="true" /> (561) 223-9959
            </a>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  )
}
