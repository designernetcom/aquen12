import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'

import styles from './social-rail.module.css'

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/aquenfluid/',
    icon: FaFacebookF,
    className: styles.facebook,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/aquen-fluid-technologies/',
    icon: FaLinkedinIn,
    className: styles.linkedin,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/aquenfluid/',
    icon: FaInstagram,
    className: styles.instagram,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919096645119',
    icon: FaWhatsapp,
    className: styles.whatsapp,
  },
]

export default function SocialRail() {
  return (
    <nav className={styles.rail} aria-label="AQUEN social media links">
      {socialLinks.map(({ label, href, icon: Icon, className }) => (
        <a
          key={label}
          className={`${styles.link} ${className}`}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`AQUEN on ${label}`}
          title={label}
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </nav>
  )
}
