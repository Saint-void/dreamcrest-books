import { NotificationBar } from "@/components/notification-bar"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutAuthor } from "@/components/about-author"
import { BooksShowcase } from "@/components/books-showcase"
import { MissionVision } from "@/components/mission-vision"
import { Newsletter } from "@/components/newsletter"
import { BlogSection } from "@/components/blog-section"
import { Testimonials } from "@/components/testimonials"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <NotificationBar />
      <Header />
      <HeroSection />
      <AboutAuthor />
      <BooksShowcase />
      <MissionVision />
      <Newsletter />
      <BlogSection />
      <Testimonials />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
