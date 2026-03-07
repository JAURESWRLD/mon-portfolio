'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import styles from './Navigation.module.css'
import { useState } from 'react'

export default function Navigation() {
    const pathname = usePathname()
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }

    const closeMenu = () => {
        setIsOpen(false)
    }

 return (
   <nav className={styles.nav}>
     <div className={styles.container}>
       <Link href="/" className={styles.logo}>
         Mon Portfolio
       </Link>

        
        <button 
          className={styles.burger}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span className={isOpen ? styles.burgerOpen : ''}></span>
          <span className={isOpen ? styles.burgerOpen : ''}></span>
          <span className={isOpen ? styles.burgerOpen : ''}></span>
        </button>
          

       <ul className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`}>
         <li>
           <Link href="/" 
            className={pathname === '/' ? `${styles.link} ${styles.active}` : styles.link}          
           >
             Accueil
           </Link>
         </li>
         <li>
           <Link href="/projects" 
            className={pathname === '/projects' ? `${styles.link} ${styles.active}` : styles.link}          
           >
             Projets
           </Link>
         </li>
         <li>
           <Link href="/formation" 
            className={pathname === '/formation' ? `${styles.link} ${styles.active}` : styles.link}          
           >
             Formations
           </Link>
         </li>
         <li>
           <Link href="/a-propos" 
            className={pathname === '/a-propos' ? `${styles.link} ${styles.active}` : styles.link}          
           >
             À propos
           </Link>
         </li>
         <li>
           <Link href="/contact" 
            className={pathname === '/contact' ? `${styles.link} ${styles.active}` : styles.link}          
           >
             Contact
           </Link>
         </li>
       </ul>
     </div>
   </nav>
 )
}