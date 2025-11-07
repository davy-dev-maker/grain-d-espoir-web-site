import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function DashboardPage() {
  const { data: session } = await auth.api.getSession({ headers: headers() });

//   if (!session) {
//     redirect("/sign-in");
//   }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Tableau de bord</h1>
      <p className="text-muted-foreground">Bienvenue, {session?.user.email}</p>
      {/* Ajoutez ici vos widgets / cartes / graphiques */}
    </div>
  );
}


