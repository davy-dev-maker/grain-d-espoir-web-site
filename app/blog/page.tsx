import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const blogPosts = [
  {
    id: 1,
    title: "Nouvelle action solidaire pour les fêtes",
    excerpt:
      "Découvrez notre dernière initiative pour aider les familles en difficulté pendant les fêtes de fin d'année.",
    date: "15 décembre 2024",
    author: "Marie Dubois",
    category: "Solidarité",
    image: "/placeholder.svg?height=300&width=500",
  },
  {
    id: 2,
    title: "Formation numérique pour les seniors",
    excerpt: "Nos bénévoles organisent des ateliers d'initiation au numérique pour accompagner les personnes âgées.",
    date: "10 décembre 2024",
    author: "Pierre Martin",
    category: "Formation",
    image: "/placeholder.svg?height=300&width=500",
  },
  {
    id: 3,
    title: "Concert solidaire : un succès !",
    excerpt: "Un magnifique concert organisé au profit de nos actions dans les maisons de retraite de l'Essonne.",
    date: "5 décembre 2024",
    author: "Sophie Leroy",
    category: "Culture",
    image: "/placeholder.svg?height=300&width=500",
  },
  {
    id: 4,
    title: "Distribution de vêtements d'hiver",
    excerpt: "Grande opération de distribution de vêtements chauds pour affronter l'hiver en toute sérénité.",
    date: "1er décembre 2024",
    author: "Jean Dupont",
    category: "Aide vestimentaire",
    image: "/placeholder.svg?height=300&width=500",
  },
  {
    id: 5,
    title: "Atelier cuisine intergénérationnel",
    excerpt: "Un moment de partage unique entre jeunes et seniors autour de la gastronomie française.",
    date: "25 novembre 2024",
    author: "Claire Moreau",
    category: "Culture",
    image: "/placeholder.svg?height=300&width=500",
  },
  {
    id: 6,
    title: "Collecte de jouets pour Noël",
    excerpt: "Mobilisation générale pour offrir un Noël magique aux enfants des familles en difficulté.",
    date: "20 novembre 2024",
    author: "Antoine Rousseau",
    category: "Solidarité",
    image: "/placeholder.svg?height=300&width=500",
  },
]

const categories = ["Tous", "Solidarité", "Formation", "Culture", "Aide vestimentaire", "Santé"]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-green-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Blog & Actualités</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Suivez toutes nos actions, événements et initiatives au service de la solidarité dans l'Essonne.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={category === "Tous" ? "default" : "secondary"}
              className={`cursor-pointer px-4 py-2 ${
                category === "Tous" ? "bg-sky-500 hover:bg-sky-600" : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow bg-white">
              <div className="relative">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  width={500}
                  height={300}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <Badge className="absolute top-4 left-4 bg-yellow-500 text-gray-800">{post.category}</Badge>
              </div>

              <CardHeader>
                <CardTitle className="text-sky-700 hover:text-sky-800 transition-colors">
                  <Link href={`/blog/${post.id}`}>{post.title}</Link>
                </CardTitle>
                <CardDescription className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </span>
                </CardDescription>
              </CardHeader>

              <CardContent>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.id}`}
                  className="text-green-600 hover:text-green-700 font-medium inline-flex items-center gap-1"
                >
                  Lire la suite →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-yellow-200 via-sky-200 to-green-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Restez informé de nos actions</h3>
          <p className="text-gray-700 mb-6">
            Inscrivez-vous à notre newsletter pour recevoir nos dernières actualités.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              S'inscrire
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
