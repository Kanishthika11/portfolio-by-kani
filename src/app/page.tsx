import AboutMe from "./components/home/about-me"
import Contact from "./components/home/contact"
import EducationSkills from "./components/home/education-skills"
import ExperienceSec from "./components/home/experience-sec"
import Achievements from "./components/home/achievements"
import HeroSection from "./components/home/hero-section"
import ContactBar from "./components/home/hero-section/contact-bar"
import LatestWork from "./components/home/latest-work"
import Certifications from "./components/home/certifications"

const page = () => {
  return (
    <>
      <main className="pt-16">
        <HeroSection />
        <ContactBar />
        <AboutMe />
        <ExperienceSec />
        <EducationSkills />
        <LatestWork />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
    </>
  )
}

export default page