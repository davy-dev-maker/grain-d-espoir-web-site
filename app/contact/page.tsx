import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-green-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Nous Contacter</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Vous souhaitez nous rejoindre, nous soutenir ou en savoir plus sur nos actions ? N'hésitez pas à nous
            contacter !
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-sky-700">Envoyez-nous un message</CardTitle>
              <CardDescription>
                Remplissez ce formulaire et nous vous répondrons dans les plus brefs délais.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input id="firstName" placeholder="Votre prénom" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
                  <Input id="lastName" placeholder="Votre nom" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="votre.email@exemple.com" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone (optionnel)</Label>
                <Input id="phone" type="tel" placeholder="01 23 45 67 89" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Sujet</Label>
                <select
                  id="subject"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="">Choisissez un sujet</option>
                  <option value="benevole">Devenir bénévole</option>
                  <option value="don">Faire un don</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="information">Demande d'information</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Décrivez votre demande ou votre message..." rows={5} />
              </div>

              <Button className="w-full bg-green-500 hover:bg-green-600 text-white">Envoyer le message</Button>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-sky-700">Informations de contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Adresse</h3>
                    <p className="text-gray-600">
                      Association Grain d'Espoir
                      <br />
                      123 Avenue de la Solidarité
                      <br />
                      91000 Évry-Courcouronnes
                      <br />
                      Essonne, France
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-yellow-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Téléphone</h3>
                    <p className="text-gray-600">01 60 77 88 99</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-sky-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Email</h3>
                    <p className="text-gray-600">contact@graindespoir.fr</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-purple-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">Horaires d'accueil</h3>
                    <p className="text-gray-600">
                      Lundi - Vendredi : 9h00 - 17h00
                      <br />
                      Samedi : 9h00 - 12h00
                      <br />
                      Dimanche : Fermé
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Volunteer CTA */}
            <Card className="bg-gradient-to-r from-yellow-200 via-sky-200 to-green-200">
              <CardHeader>
                <CardTitle className="text-gray-800">Devenez bénévole !</CardTitle>
                <CardDescription className="text-gray-700">
                  Rejoignez notre équipe de bénévoles passionnés et engagés.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Que vous ayez 2 heures par semaine ou plus à consacrer, votre aide est précieuse pour nos actions
                  solidaires.
                </p>
                <Button className="bg-green-500 hover:bg-green-600 text-white">En savoir plus sur le bénévolat</Button>
              </CardContent>
            </Card>

            {/* Map placeholder */}
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-sky-700">Nous trouver</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Carte interactive - Essonne et villes voisines</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
