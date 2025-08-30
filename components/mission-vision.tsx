import { Target, Eye, Lightbulb, Globe } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function MissionVision() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-balance">Our Purpose & Vision</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Driven by passion, guided by excellence, and committed to transforming the literary landscape.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Mission Card */}
          <Card className="group hover:shadow-2xl transition-all duration-500 border-l-4 border-l-primary">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors duration-300">
                <Target className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-3xl font-serif">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground leading-relaxed text-lg">
                To empower African authors by providing world-class publishing services, fostering literary excellence,
                and creating bridges between local stories and global audiences. We believe every story deserves to be
                told with dignity and reach its intended readers.
              </p>
            </CardContent>
          </Card>

          {/* Vision Card */}
          <Card className="group hover:shadow-2xl transition-all duration-500 border-l-4 border-l-accent">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-4 bg-accent/10 rounded-full w-fit group-hover:bg-accent/20 transition-colors duration-300">
                <Eye className="h-12 w-12 text-accent" />
              </div>
              <CardTitle className="text-3xl font-serif">Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground leading-relaxed text-lg">
                To become Africa's leading publishing platform, recognized globally for nurturing exceptional literary
                talent and producing works that inspire, educate, and entertain. We envision a future where African
                literature takes its rightful place on the world stage.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <div className="mt-16">
          <h3 className="text-3xl font-serif font-bold text-center mb-12">Our Core Values</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors duration-300">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-semibold text-lg mb-2">Excellence</h4>
                <p className="text-sm text-muted-foreground">
                  Committed to the highest standards in every aspect of publishing
                </p>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit group-hover:bg-accent/20 transition-colors duration-300">
                  <Globe className="h-8 w-8 text-accent" />
                </div>
                <h4 className="font-semibold text-lg mb-2">Global Reach</h4>
                <p className="text-sm text-muted-foreground">Connecting local stories with international audiences</p>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors duration-300">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-semibold text-lg mb-2">Integrity</h4>
                <p className="text-sm text-muted-foreground">Honest, transparent relationships with all our authors</p>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit group-hover:bg-accent/20 transition-colors duration-300">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h4 className="font-semibold text-lg mb-2">Innovation</h4>
                <p className="text-sm text-muted-foreground">Embracing new technologies and creative approaches</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
