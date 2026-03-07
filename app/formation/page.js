import Link from "next/link";
import styles from "./page.module.css";
import formationData from '@/data/formations.json'
import Image from 'next/image'

export const metadata = {
  title: 'Mes Formations | Portfolio',
  description: 'Découvrez mes formations de développement web : applications React, sites Next.js et plus encore.',
}
export default function Formations() {


  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Mes Formations</h1>
      <p className={styles.description}>
        Découvrez les parcours diplômants d&apos;OpenClassrooms
      </p>

      <div className={styles.grid}>
        {formationData.map((formation) => (
          <Link
            href={`/formation/${formation.slug}`}
            key={formation.slug}
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
            <Image
                src={formation.image}
                alt={formation.title}
                width={800}
                height={500}
                className={styles.image}
             />
            </div>
            <div className={styles.content}>
              <h2>{formation.title}</h2>
              <p>{formation.longDescription}</p>
              <div className={styles.tags}>
                {formation.tags.map((tag, index) => (
                  <span key={index}>{tag}</span>
                ))}
              </div>
              <span className={styles.viewMore}>Voir la formation →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function generateStaticParams() {
   return formationData.map((formation) => ({
       slug: formation.slug,
   }))
}


