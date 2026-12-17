/*
Consigne :
Afficher un formulaire prérempli avec les données actuelles.
Modifier le annonce et rediriger l'utilisateur.
*/

import { db } from '@/db'
import { listingsTable } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { editlisting } from '@/app/listings/actions'
import listingForm from '@/components/listingForm'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function EditlistingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {

  // Récupérer l'identifiant dans l'URL
  const { id } = await params

  // Chercher le annonce correspondant
  const [listing] = await db
    .select()
    .from(listingsTable)
    .where(eq(listingsTable.id, Number(id)))

  // Vérifier que le annonce existe
  if (!listing) {
    notFound()
  }

  return (
    <main className="p-8">

      <h1 className="text-3xl font-bold">
        Modifier le annonce
      </h1>

      {/* Réutiliser le formulaire avec les anciennes données */}
      <listingForm
        action={editlisting.bind(null, listing.id)}
        listing={listing}
      />

      <Link href={`/listings/${listing.id}`}>
        Annuler
      </Link>

    </main>
  )
}