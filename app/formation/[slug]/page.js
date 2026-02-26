import styles from "./page.module.css";
import formationData from '@/data/formations.json'
import Image from 'next/image'


export async function generateMetadata({ params }) {
    const { slug } = await params
    const formation = formationData.find(f => f.slug === slug)

    if (!formation) {
        return {
            title: 'Projet non trouvé',
        }
    }

    return {
        title: `${formation.title} | Portfolio`,
        description: formation.longDescription,
        openGraph: {
            title: formation.title,
            description: formation.shortDescription,
            images: [formation.image],
        },
    }
}

export default async function FormationDetail({ params }) {
  const { slug } = await params;
  const formation = formationData.find(f => f.slug === slug);

  // Si la formation n'existe pas, afficher un message
  if (!formation) {
    return (
      <div className={styles.container}>
        <h1>Formation non trouvée</h1>
        <p>Cette formation n&apos;existe pas ou a été supprimée.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>{formation.title}</h1>
        <p className={styles.description}>{formation.description}</p>
      </div>

      <div className={styles.content}>
        <div className={styles.imageWrapper}>
            <Image
                src={formation.image}
                alt={formation.title}
                width={800}
                height={500}
                className={styles.image}
             />
        </div>

        <div className={styles.details}>
          <h2>Détails</h2>
          <div className={styles.technologies}>
            {formation.tags.map((detail, index) => (
              <span key={index} className={styles.tech}>
                {detail}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export function generateStaticParams() {
    return formationData.map((formation) => ({
        slug: formation.slug,
    }))
}