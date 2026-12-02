import { Nav } from "@/components/sites/esparragoza/Nav";
import { Hero } from "@/components/sites/esparragoza/Hero";
import { Conditions } from "@/components/sites/esparragoza/Conditions";
import { About } from "@/components/sites/esparragoza/About";
import { Process } from "@/components/sites/esparragoza/Process";
import { Testimonials } from "@/components/sites/esparragoza/Testimonials";
import { Faq } from "@/components/sites/esparragoza/Faq";
import { Location } from "@/components/sites/esparragoza/Location";
import { Footer } from "@/components/sites/esparragoza/Footer";
import { WhatsAppFloat } from "@/components/sites/esparragoza/WhatsAppFloat";
import { Reveal } from "@/components/sites/esparragoza/Reveal";
import { coords, doctor, siteUrl } from "@/components/sites/esparragoza/content";
import { ParticleScroll } from "@/components/canvasui/ParticleScroll";

// Datos estructurados para Google (SEO local). El horario se agrega solo cuando exista en content.ts.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: doctor.fullName ?? doctor.name,
  description: `${doctor.specialty} en ${doctor.neighborhood}, ${doctor.city}.`,
  url: siteUrl,
  telephone: doctor.phoneE164,
  image: `${siteUrl}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${doctor.address}, ${doctor.building}`,
    addressLocality: doctor.city,
    addressRegion: "Bogotá D.C.",
    addressCountry: "CO",
  },
  geo: { "@type": "GeoCoordinates", latitude: coords.lat, longitude: coords.lng },
  areaServed: doctor.city,
  knowsAbout: ["Acupuntura", "Medicina tradicional china"],
  availableService: [
    { "@type": "MedicalTherapy", name: "Acupuntura" },
    { "@type": "MedicalTherapy", name: "Medicina tradicional china" },
  ],
  sameAs: [doctor.instagram],
  ...(doctor.schedule.length ? { openingHours: doctor.schedule.map((s) => `${s.days} ${s.hours}`) } : {}),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Efecto Particle Scroll (Canvas UI) sobre todo el contenido. El menú, el botón de WhatsApp y la
          textura quedan fuera del efecto para que siempre se vean nítidos y fijos. */}
      <ParticleScroll className="h-dvh" settle={0.45} smoothing={0.2} band={260} point={0.85}>
        <div id="top" className="flex flex-col min-h-screen">
          <main className="flex-grow pt-16 md:pt-20">
            <Hero />
            <Conditions />
            <About />
            <Process />
            <Testimonials />
            <Faq />
            <Location />
          </main>
          <Footer />
          <Reveal />
        </div>
      </ParticleScroll>
      <Nav />
      <WhatsAppFloat />
      <div className="paper-noise" aria-hidden="true" />
    </>
  );
}
