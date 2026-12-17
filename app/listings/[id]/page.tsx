/*
Consigne :
Afficher la fiche complète du annonce.
Ajouter un lien Modifier et un bouton Supprimer.
*/

import { db } from '@/db'
import { listingsTable } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { removelisting } from '@/app/listings/actions'
import lisFtingMeta from '@/components/listingMeta'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function listingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {

  // 1. Récupérer l'identifiant depuis l'adresse
  const { id } = await params

  // 2. Rechercher uniquement le annonce sélectionné
  const [listing] = await db
    .select()
    .from(listingsTable)
    .where(eq(listingsTable.id, Number(id)))

  // 3. Afficher une erreur 404 si le annonce n'existe pas
  if (!listing) {
    notFound()
  }

  // 4. Afficher la fiche du annonce
  return (
    <main className="p-8">

      <article>
        <h1 className="text-3xl font-bold">
          {listing.title}
        </h1>

        <listingMeta
          description={listing.description}
          createdAt={listing.createdAt}
        />

        <p className="my-4 whitespace-pre-line">
          {listing.price}
        </p>
      </article>

      {/* Lien vers le formulaire de modification */}
      <Link href={`/listings/${listing.id}/edit`}>
        Modifier
      </Link>

      {/* Formulaire de suppression */}
      <form action={removelisting.bind(null, listing.id)}>
        <button
          type="submit"
          className="rounded bg-red-600 p-2 text-white"
        >
          Supprimer
        </button>
      </form>

      <Link href="/">Retour à la liste</Link>

    </main>
  )
}