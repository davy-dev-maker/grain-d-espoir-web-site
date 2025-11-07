import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Users, BookOpen, Home, Utensils, Shirt, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import ThematicCard from "@/components/thematic-card"
import CarouselAuto from "@/components/carousel-auto"
import Logo from "@/components/Logo"

const ThematicCardComponent = ({
  icon,
  title,
  description,
  color,
}: { icon: string; title: string; description: string; color: string }) => {

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt">
        
      </div>
      <Card className="relative bg-white dark:bg-gray-900 dark:text-white hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="text-2xl">{icon}</div>
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default async function HomePage() {
  const users = async ()=> fetch("http://localhost:3000/api/users")

  const listUsers = await users()
  const  {data} = await listUsers.json()
  return (

    <div className="min-h-screen">
      {/* <Logo mainColor="#56804b" /> */}
      {/* Hero Section */}
      <h1>{data[0].name}</h1>
      <section className="relative bg-gradient-to-br from-sky-200 via-yellow-100 to-green-200 py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">Grain d'Espoir</h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 italic">
              "Apprenez d'hier, Vivez aujourd'hui, espérez pour demain"
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Association bénévole œuvrant dans l'Essonne et les villes voisines pour la santé, la famille, la culture,
              la technologie, la musique et l'environnement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-gray-800">
                <Link href="#services">Découvrir nos actions</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-sky-400 text-sky-700 hover:bg-sky-50 bg-transparent"
              >
                <Link href="/contact">Nous rejoindre</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto">
          <CarouselAuto />
        </div>
      </section>

      {/* Mission Section with 3D Cards */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Nos Domaines d'Action</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Grain d'Espoir intervient dans six domaines essentiels pour créer du lien social et apporter de l'espoir
              dans notre communauté.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ThematicCard
              title="Santé"
              description="Nous accompagnons les personnes dans leur parcours de santé en organisant des visites dans les hôpitaux et maisons de retraite, apportant réconfort et soutien moral aux patients et résidents."
              imageUrl="/health.png"
            />

            <ThematicCard
              title="Famille"
              description="Nous soutenons les familles en difficulté par l'assistance à domicile, les petites commissions et la distribution de vivres et vêtements pour renforcer les liens familiaux."
              imageUrl="/family.png"
            />

            <ThematicCard
              title="Culture"
              description="Nous organisons des rencontres culturelles, expositions et promotion de livres pour favoriser l'accès à la culture et créer des moments de partage enrichissants."
              imageUrl="/culture.png"
            />

            <ThematicCard
              title="Technologie"
              description="Nous proposons des formations et initiations au numérique pour réduire la fracture digitale et accompagner chacun vers l'autonomie technologique."
              imageUrl="/technology.png"
            />

            <ThematicCard
              title="Musique"
              description="Nous organisons des concerts solidaires et ateliers musicaux pour partager la joie de la musique et créer des liens intergénérationnels autour de cet art universel."
              imageUrl="/music.png"
            />

            <ThematicCard
              title="Environnement"
              description="Nous sensibilisons à la protection de l'environnement par des actions concrètes et éducatives pour préserver notre planète pour les générations futures."
              imageUrl="/environment.png"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4 bg-gradient-to-br from-green-50 to-sky-50">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Nos Actions</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="w-8 h-8 text-red-500 mb-2" />
                <CardTitle className="text-sky-700">Visites & Animations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Visites et animations dans les maisons de retraite, les hôpitaux pour apporter joie et réconfort.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="w-8 h-8 text-green-500 mb-2" />
                <CardTitle className="text-sky-700">Rencontres Culturelles</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Rencontres culturelles, jeux et sports ludiques pour créer du lien social.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="w-8 h-8 text-yellow-500 mb-2" />
                <CardTitle className="text-sky-700">Formations & Culture</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Formations, acculturation et initiation. Exposition et promotion de livres.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Home className="w-8 h-8 text-blue-500 mb-2" />
                <CardTitle className="text-sky-700">Accompagnement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Assistance et accompagnement à domicile, petites commissions pour les personnes en difficulté.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Utensils className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle className="text-sky-700">Distribution Alimentaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Distribution de vivres pour lutter contre la précarité alimentaire.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shirt className="w-8 h-8 text-purple-500 mb-2" />
                <CardTitle className="text-sky-700">Aide Vestimentaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Distribution de vêtements pour aider les familles dans le besoin.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Actualités</h2>
            <Button variant="outline" className="border-green-400 text-green-700 hover:bg-green-50 bg-transparent">
              <Link href="/blog" className="flex items-center gap-2">
                Voir tout <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <Image
                src="/placeholder.svg?height=200&width=400"
                alt="Article blog"
                width={400}
                height={200}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <CardHeader>
                <CardTitle className="text-sky-700">Nouvelle action solidaire</CardTitle>
                <CardDescription>15 décembre 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Découvrez notre dernière initiative pour aider les familles en difficulté pendant les fêtes...
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <Image
                src="/placeholder.svg?height=200&width=400"
                alt="Article blog"
                width={400}
                height={200}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <CardHeader>
                <CardTitle className="text-sky-700">Formation numérique</CardTitle>
                <CardDescription>10 décembre 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Nos bénévoles organisent des ateliers d'initiation au numérique pour les seniors...
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <Image
                src="/placeholder.svg?height=200&width=400"
                alt="Article blog"
                width={400}
                height={200}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <CardHeader>
                <CardTitle className="text-sky-700">Concert solidaire</CardTitle>
                <CardDescription>5 décembre 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Un magnifique concert organisé au profit de nos actions dans les maisons de retraite...
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-yellow-200 via-sky-200 to-green-200">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Rejoignez-nous !</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Ensemble, nous pouvons faire la différence. Devenez bénévole et participez à nos actions solidaires.
          </p>
          <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
            <Link href="/contact">Devenir bénévole</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
