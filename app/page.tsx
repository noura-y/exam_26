/*
Liste de tous les annonces, triée du plus récent au plus ancien.
Afficher : titre, auteur, date d'ajout et extrait du résumé.
Ajouter un lien vers la fiche du annonce et le formulaire d'ajout.
*/

// Connexion à PostgreSQL
import { db } from '@/db'

// Table dans laquelle on récupère les données
import { listingsTable } from '@/db/schema'

// desc = ordre décroissant
import { desc } from 'drizzle-orm'

// Navigation entre les pages
import Link from 'next/link'
import listingMeta from '@/components/listingMeta'

// Force la lecture des données côté serveur à chaque requête
export const dynamic = 'force-dynamic'

export default async function Home() {

  // ==========================================
  // 1. RÉCUPÉRATION DES DONNÉES
  // ==========================================

  // Récupérer tous les annonces du plus récent au plus ancien
  const listings = await db
    .select()
    .from(listingsTable)
    .orderBy(desc(listingsTable.createdAt))

  /*
  AUTRES POSSIBILITÉS POUR L'EXAMEN

  Toutes les données sans tri :
  await db.select().from(listingsTable)

  Trier par ordre alphabétique :
  .orderBy(asc(listingsTable.title))
  Ajouter asc aux imports Drizzle.

  Trier du plus ancien au plus récent :
  .orderBy(asc(listingsTable.createdAt))

  Limiter à 10 résultats :
  .limit(10)

  Filtrer selon une valeur exacte :
  .where(eq(listingsTable.description, 'Victor Hugo'))
  Ajouter eq aux imports Drizzle.

  Récupérer un annonce par son identifiant :
  .where(eq(listingsTable.id, 1))
  */

  // ==========================================
  // 2. AFFICHAGE DE LA PAGE
  // ==========================================

  return (
    <main className="p-8">

      {/* Titre principal de la page */}
      <h1 className="text-3xl font-bold">
        Les annonces
      </h1>

      {/* Lien vers le formulaire d'ajout */}
      <Link
        href="/listings/new"
        className="text-blue-600 underline"
      >
        Ajouter une annonce
      </Link>

      {/* Message si la liste est vide */}
      {listings.length === 0 && (
        <p>Aucunes annonces enregistrées.</p>
      )}

      {/* Liste des annonces */}
      <ul className="mt-4 space-y-4">

        {/* map répète le HTML pour chaque annonce */}
        {listings.map((listing) => (

          // key identifie chaque élément de la liste
          <li
            key={listing.id}
            className="rounded border p-4"
          >

            {/* Lien dynamique vers la fiche du annonce */}
            {/* Exemple : /listings/3 si id = 3 */}
            <Link
              href={`/listings/${listing.id}`}
              className="text-xl font-bold"
            >
              {listing.title}
            </Link>

            <listingMeta
              description={listing.description}
              createdAt={listing.createdAt}
            />

            {/* Garder uniquement les 100 premiers caractères */}
            <p>{listing.price.slice(0, 100)}</p>

          </li>
        ))}
      </ul>
    </main>
  )
}