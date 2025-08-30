"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const books = [
  {
    id: 1,
    title: "Echoes of Lagos",
    author: "Adaora Okafor",
    genre: "Contemporary Fiction",
    cover: "/book-cover-for-echoes-of-lagos--contemporary-niger.png",
  },
  {
    id: 2,
    title: "The Healer's Daughter",
    author: "Emeka Nwankwo",
    genre: "Historical Fiction",
    cover: "/book-cover-for-the-healer-s-daughter--historical-a.png",
  },
  {
    id: 3,
    title: "Digital Dreams",
    author: "Fatima Abdullahi",
    genre: "Science Fiction",
    cover: "/book-cover-for-digital-dreams--african-science-fic.png",
  },
  {
    id: 4,
    title: "Grandmother's Wisdom",
    author: "Chinelo Okwu",
    genre: "Cultural Heritage",
    cover: "/book-cover-for-grandmother-s-wisdom--african-cultu.png",
  },
  {
    id: 5,
    title: "The Entrepreneur's Path",
    author: "Kemi Adebayo",
    genre: "Business & Success",
    cover: "/book-cover-for-the-entrepreneur-s-path--business-s.png",
  },
]

export function BooksShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % books.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + books.length) % books.length)
  }

  const getVisibleBooks = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % books.length
      visible.push(books[index])
    }
    return visible
  }

  return (
    <section id="books" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-balance">Featured Publications</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover the exceptional works from our talented authors. Each book represents a unique voice and compelling
            story.
          </p>
        </div>

        {/* Books Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <div className="flex items-center justify-center space-x-8">
            {/* Previous Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="hidden md:flex h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-transparent"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            {/* Books Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1 max-w-4xl">
              {getVisibleBooks().map((book, index) => (
                <Card
                  key={book.id}
                  className={`group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                    index === 1 ? "md:scale-110 z-10" : "md:scale-95 opacity-80"
                  }`}
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={book.cover || "/placeholder.svg"}
                        alt={book.title}
                        className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Coming Soon Badge */}
                      <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        Coming Soon
                      </Badge>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">
                        {book.title}
                      </h3>
                      <p className="text-muted-foreground mb-2">by {book.author}</p>
                      <Badge variant="secondary" className="text-xs">
                        {book.genre}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Next Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="hidden md:flex h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-transparent"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden justify-center space-x-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevSlide}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextSlide}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {books.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-primary scale-125" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
