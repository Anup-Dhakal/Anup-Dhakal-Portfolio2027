import { JsonLd } from "@/components/seo/json-ld"
import { homeTitle, homeDescription, pageMetadata } from "@/lib/seo"
import { profileSchema } from "@/lib/structured-data"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { AboutExperience } from "@/components/sections/about-experience"
import { Skills } from "@/components/sections/skills"
import { Education } from "@/components/sections/education"
import { Contact } from "@/components/sections/contact"

export const metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
})

export default function Home() {
  return (
    <>
      <JsonLd data={profileSchema()} />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-2 focus:z-[60] focus:bg-background focus:p-3 focus:text-primary">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <AboutExperience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
