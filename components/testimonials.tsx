"use client"

import { useState, useEffect } from "react"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Adaora Okafor",
    role: "Published Author",
    book: "Echoes of Lagos",
    content:
      "DreamCrest Books transformed my manuscript into a beautiful, professional publication. Their attention to detail and commitment to quality exceeded my expectations. Mrs. Hassan Julie's guidance was invaluable throughout the entire process.",
    rating: 5,
    image: "/professional-headshot-of-adaora-okafor--nigerian-f.png",
  },
  {
    id: 2,
    name: "Emeka Nwankwo",
    role: "First-time Author",
    book: "The Healer's Daughter",
    content:
      "As a first-time author, I was nervous about the publishing process. The team at DreamCrest Books made everything seamless and stress-free. They believed in my story when I doubted myself, and now I'm a published author!",
    rating: 5,
    image: "/professional-headshot-of-emeka-nwankwo--nigerian-m.png",
  },
  {
    id: 3,
    name: "Fatima Abdullahi",
    role: "Science Fiction Author",
    book: "Digital Dreams",
    content:
      "The editorial support and marketing guidance I received from DreamCrest Books was exceptional. They understood my vision for African science fiction and helped me reach readers who truly appreciate the genre.",
    rating: 5,
    image: "/professional-headshot-of-fatima-abdullahi--nigeria.png",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-balance">What Our Authors Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Don't just take our word for it. Here's what our published authors have to say about their experience with
            DreamCrest Books.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="relative overflow-hidden shadow-2xl">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full -translate-x-16 -translate-y-16" />
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-accent/10 rounded-full translate-x-12 translate-y-12" />

            <CardContent className="p-12 relative">
              {/* Quote Icon */}
              <div className="absolute top-8 left-8 opacity-10">
                <Quote className="h-16 w-16 text-primary" />
              </div>

              <div className="text-center">
                {/* Stars */}
                <div className="flex justify-center mb-6">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed italic font-serif">
                  "{currentTestimonial.content}"
                </blockquote>

                {/* Author Info */}
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <img
                    src={currentTestimonial.image || "/placeholder.svg"}
                    alt={currentTestimonial.name}
                    className="w-16 h-16 rounded-full object-cover shadow-lg"
                  />
                  <div className="text-center sm:text-left">
                    <div className="font-semibold text-lg">{currentTestimonial.name}</div>
                    <div className="text-muted-foreground">{currentTestimonial.role}</div>
                    <div className="text-sm text-primary font-medium">Author of "{currentTestimonial.book}"</div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center mt-8">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={prevTestimonial}
                  className="h-12 w-12 rounded-full hover:bg-primary/10"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                {/* Dots Indicator */}
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentIndex(index)
                        setIsAutoPlaying(false)
                      }}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentIndex ? "bg-primary scale-125" : "bg-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={nextTestimonial}
                  className="h-12 w-12 rounded-full hover:bg-primary/10"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
