import Link from 'next/link'
import { ArrowUpRight, Droplets, Mail, MapPin, Phone } from 'lucide-react'

import styles from './footer.module.css'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/#services' },
  { label: 'Industries', href: '/industries-we-serve' },
  { label: 'Ongoing Projects', href: '/our-projects/ongoing-projects' },
  { label: 'Completed Projects', href: '/our-projects/projects-completed' },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Contact', href: '/contact' },
]

const solutions = [
  {
    label: 'Water Treatment Plants',
    href: '/solutions/pressure-sand-filter-multi-grade-filter-dual-media-filter',
  },
  {
    label: 'Wastewater Treatment Plants',
    href: '/solutions/sewage-treatment-plant',
  },
  { label: 'Water & Wastewater Components', href: '/solutions/frp-vessels' },
  { label: 'Fabrication & Engineering', href: '/infrastructure' },
]

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.container}>
        <section className={styles.cta} aria-labelledby="footer-cta-title">
          <div>
            <span className={styles.eyebrow}>Have a water challenge?</span>
            <h2 style={{color:'white'}}  id="footer-cta-title">Let&apos;s engineer the right treatment solution.</h2>
          </div>
          <Link href="/#contact" className={styles.ctaButton}>
            Start a conversation <ArrowUpRight size={18} />
          </Link>
        </section>

        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.brandName} aria-label="Aquen Fluid Technologies LLP home">
              <span className={styles.brandMark}><Droplets size={24} /></span>
              <span>Aquen Fluid<br /><small>Technologies LLP</small></span>
            </Link>
            <p><strong>About Us</strong><br />Aquen Fluid Technologies LLP delivers reliable water and wastewater engineering for industrial, commercial, institutional and municipal applications.</p>
          </div>

          <nav className={styles.column} aria-label="Footer navigation">
            <h3>Explore</h3>
            {quickLinks.map((link) => <Link key={link.label} href={link.href}>{link.label}</Link>)}
          </nav>

          <div className={styles.column}>
            <h3>Core solutions</h3>
            {solutions.map((solution) => <Link key={solution.label} href={solution.href}>{solution.label}</Link>)}
          </div>

          <div className={`${styles.column} ${styles.contact}`}>
            <h3>Contact</h3>
            <div className={styles.contactItem}><MapPin size={18} /><span>Sr. 165/2/9, Alankapuram Rd, opp. Yashobhumi Society, Adarsha Nagar, Charholi Budruk, Pimpri-Chinchwad, Maharashtra 412105</span></div>
            <a className={styles.contactItem} href="tel:+919096645119"><Phone size={18} /><span>+91 9096645119</span></a>
            <a className={styles.contactItem} href="mailto:info@aquenfluid.com"><Mail size={18} /><span>info@aquenfluid.com</span></a>
            <a className={styles.contactItem} href="mailto:ceo@aquenfluid.com"><Mail size={18} /><span>ceo@aquenfluid.com</span></a>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            All Rights Reserved Designed &amp; Developed By{' '}
            <a href="https://www.netcom-india.com/index.html" target="_blank" rel="noreferrer">
              Netcom Business Solutions Pvt Ltd
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
