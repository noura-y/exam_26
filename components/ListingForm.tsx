// Propriétés du formulaire
type listingFormProps = {
  action: (form: FormData) => Promise<void>
  listing?: {
    title: string
    description: string
    price: string
  }
}

// Composant réutilisable pour l'ajout et la modification
export default function listingForm({
  action,
  listing,
}: listingFormProps) {

  return (
    <form action={action} className="space-y-4">

      {/* Champ titre */}
      <div>
        <label htmlFor="title">Titre</label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={listing?.title}
          required
          className="block border p-2"
        />
      </div>

      {/* Champ auteur */}
      <div>
        <label htmlFor="description">Auteur</label>
        <input
          id="description"
          name="description"
          type="text"
          defaultValue={listing?.description}
          required
          className="block border p-2"
        />
      </div>

      {/* Champ résumé (texte sur plusieurs lignes) */}
      <div>
        <label htmlFor="price">Résumé</label>
        <textarea
          id="price"
          name="price"
          defaultValue={listing?.price}
          required
          className="block border p-2"
        />
      </div>

      <button
        type="submit"
        className="rounded bg-blue-600 p-2 text-white"
      >
        Enregistrer
      </button>

    </form>
  )
}