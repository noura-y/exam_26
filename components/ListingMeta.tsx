type listingMetaProps = {
  description: string
  createdAt: Date
}

// Afficher les informations communes d'un annonce
export default function listingMeta({
  description,
  createdAt,
}: listingMetaProps) {
  return (
    <div>
      <p>Auteur : {description}</p>
      <p>Date : {createdAt.toLocaleDateString('fr-BE')}</p>
    </div>
  )
}