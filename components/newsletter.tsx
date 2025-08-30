"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubscribed(true)
    setIsLoading(false)
    setEmail("")
  }

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="relative overflow-hidden shadow-2xl">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/20 to-transparent rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-accent/20 to-transparent rounded-full translate-y-24 -translate-x-24" />

            <CardContent className="relative p-12 text-center">
              {!isSubscribed ? (
                <>
                  <div className="mx-auto mb-6 p-4 bg-primary/10 rounded-full w-fit">
                    <Mail className="h-12 w-12 text-primary" />
                  </div>

                  <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-balance">
                    Stay in the Literary Loop
                  </h2>

                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
                    Get exclusive updates on new releases, author interviews, publishing tips, and special offers
                    delivered straight to your inbox.
                  </p>

                  <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 h-12 px-4 text-lg border-2 border-border focus:border-primary transition-colors"
                        required
                      />
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {isLoading ? (
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-t-transparent" />
                        ) : (
                          <>
                            <Send className="h-5 w-5 mr-2" />
                            Subscribe
                          </>
                        )}
                      </Button>
                    </div>
                  </form>

                  <p className="text-sm text-muted-foreground mt-4">
                    We respect your privacy. Unsubscribe at any time.
                  </p>
                </>
              ) : (
                <div className="animate-fade-in-up">
                  <div className="mx-auto mb-6 p-4 bg-green-100 rounded-full w-fit">
                    <CheckCircle className="h-12 w-12 text-green-600" />
                  </div>

                  <h2 className="text-4xl font-serif font-bold mb-4 text-green-700">Welcome to Our Community!</h2>

                  <p className="text-xl text-muted-foreground mb-6">
                    Thank you for subscribing. You'll receive our latest updates and exclusive content soon.
                  </p>

                  <Button
                    onClick={() => setIsSubscribed(false)}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Subscribe Another Email
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
