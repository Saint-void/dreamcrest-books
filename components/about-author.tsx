import { Award, Users, BookOpen, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AboutAuthor() {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/professional-portrait-of-mrs--hassan-julie--elegan.png"
                alt="Mrs. Hassan Julie - Founder of DreamCrest Books"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>

            {/* Floating Stats */}
            <Card className="absolute -bottom-6 -right-6 bg-card/95 backdrop-blur shadow-xl">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Authors Supported</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-balance">Meet Mrs. Hassan Julie</h2>
              <p className="text-xl text-accent font-medium mb-6">Founder & Literary Visionary</p>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                With over a decade of experience in the publishing industry, Mrs. Hassan Julie founded DreamCrest Books
                with a singular vision: to elevate African literature on the global stage while nurturing emerging
                voices.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                Her passion for storytelling and commitment to literary excellence has helped hundreds of authors
                transform their manuscripts into published works that resonate with readers worldwide.
              </p>
            </div>

            {/* Achievement Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Award className="h-8 w-8 text-primary" />
                    <div>
                      <div className="font-semibold">Literary Excellence</div>
                      <div className="text-sm text-muted-foreground">Award-winning publications</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Users className="h-8 w-8 text-accent" />
                    <div>
                      <div className="font-semibold">Community Builder</div>
                      <div className="text-sm text-muted-foreground">Connecting authors & readers</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <BookOpen className="h-8 w-8 text-primary" />
                    <div>
                      <div className="font-semibold">Publishing Expert</div>
                      <div className="text-sm text-muted-foreground">10+ years experience</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Heart className="h-8 w-8 text-accent" />
                    <div>
                      <div className="font-semibold">Passionate Mentor</div>
                      <div className="text-sm text-muted-foreground">Nurturing new voices</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
