import { Calendar, User, ArrowRight, Clock } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const blogPosts = [
  {
    id: 1,
    title: "The Art of Storytelling in Modern African Literature",
    excerpt:
      "Exploring how contemporary African authors are reshaping narrative techniques and bringing fresh perspectives to global literature.",
    author: "Editorial Team",
    date: "Coming Soon",
    category: "Literary Analysis",
    image: "/african-literature--books--storytelling--modern-wr.png",
  },
  {
    id: 2,
    title: "Publishing Your First Book: A Complete Guide",
    excerpt:
      "Everything you need to know about the publishing process, from manuscript preparation to book launch strategies.",
    author: "Mrs. Hassan Julie",
    date: "Coming Soon",
    category: "Publishing Tips",
    image: "/book-publishing--writing-guide--manuscript--author.png",
  },
  {
    id: 3,
    title: "Building Your Author Platform in the Digital Age",
    excerpt:
      "Learn how to establish your online presence, connect with readers, and build a sustainable author career in today's digital landscape.",
    author: "Marketing Team",
    date: "Coming Soon",
    category: "Author Marketing",
    image: "/digital-marketing--author-platform--social-media--.png",
  },
]

export function BlogSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-balance">Literary Insights & Updates</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Stay informed with our latest articles on publishing trends, writing tips, and industry insights from our
            expert team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{post.category}</Badge>

                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                  <Clock className="h-3 w-3 mr-1" />
                  Coming Soon
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <h3 className="text-xl font-serif font-bold group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">{post.excerpt}</p>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 p-0 h-auto"
                  disabled
                >
                  <span className="flex items-center justify-center py-2">
                    Read More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg font-medium bg-transparent"
            disabled
          >
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  )
}
