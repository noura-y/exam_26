'use server'

import { db } from '@/db'
import { listingsTable } from '@/db/schema'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { eq } from 'drizzle-orm'

// Fonction appelée lors de la validation du formulaire
export async function addlisting(form: FormData) {

  // Insérer une nouvelle ligne dans PostgreSQL
  await db.insert(listingsTable).values({
    title: String(form.get('title')),
    description: String(form.get('description')),
    price: String(form.get('price')),
  })

  // Actualiser la liste des annonces
  revalidatePath('/')

  // Retourner à la page d'accueil
  redirect('/')
}

// Supprimer un annonce grâce à son identifiant
export async function removelisting(id: number) {

  await db
    .delete(listingsTable)
    .where(eq(listingsTable.id, id))

  // Actualiser la liste et la fiche
  revalidatePath('/')
  revalidatePath(`/listings/${id}`)

  // Retour à l'accueil
  redirect('/')
}

// Modifier un annonce existant
export async function editlisting(id: number, form: FormData) {

  await db
    .update(listingsTable)
    .set({
      title: String(form.get('title')),
      description: String(form.get('description')),
      price: String(form.get('price')),
    })
    .where(eq(listingsTable.id, id))

  // Actualiser la liste et la fiche du annonce
  revalidatePath('/')
  revalidatePath(`/listings/${id}`)

  // Retourner sur la fiche modifiée
  redirect(`/listings/${id}`)
}