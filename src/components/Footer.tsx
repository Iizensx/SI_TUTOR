import Image from "next/image";
import Link from "next/link";
import { Camera, Code2, Mail, MapPin, Music2, Phone } from "lucide-react";
import styles from "./footer.module.css";

const footerLinks = [
  { href: "/subjects", label: "Courses" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About Us" },
  { href: "/my-courses", label: "My Learning" },
];

const legalLinks = [
  { href: "/copyright-and-intellectual-property", label: "Copyright & Intellectual Property" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.mainRow}>
          <div className={styles.brandBlock}>
            <Link className={styles.brand} href="/" aria-label="SI Tutor home">
              <Image src="/brand/si-logo-emerald.png" alt="" width={64} height={64} className={styles.brandLogo} />
              <span className={styles.brandCopy}>
                <span className={styles.brandName}>Si <span className={styles.brandTutor}>TUTOR</span></span>
                <span className={styles.brandTagline}>SUPER INTELLIGENCE TUTOR</span>
              </span>
            </Link>
            <p className={styles.description}>
              Learn smarter, explore courses, and track your progress at your own pace.
            </p>
          </div>

          <nav aria-label="Footer navigation" className={styles.navigation}>
            <span className={styles.navLabel}>Explore</span>
            <div className={styles.footerLinks}>
              {footerLinks.map(({ href, label }) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Legal information" className={styles.navigation}>
            <span className={styles.navLabel}>Legal &amp; Policies</span>
            <div className={styles.footerLinks}>
              {legalLinks.map(({ href, label }) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
          </nav>

          <section className={styles.contact} aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className={styles.navLabel}>Contact</h2>
            <address className={styles.contactDetails}>
              <a href="mailto:info@situtor.com.au"><Mail aria-hidden="true" size={16} /> <span>info@situtor.com.au</span></a>
              <a href="https://sandora.com.au/contact-us/" target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" size={16} /> <span>Sydney, Australia</span></a>
              <a href="tel:+61433798689"><Phone aria-hidden="true" size={16} /> <span>0433 798 689</span></a>
            </address>
          </section>

        </div>

        <p className={styles.legalNotice}>
          Original Academic Content. Independently Developed. Legally Protected
        </p>

        <div className={styles.bottomRow}>
          <p className={styles.copyright}>© 2027 SI Tutor. All Rights Reserved.</p>
          <div className={styles.paymentRow}>
            <span className={styles.paymentLabel}>We accept</span>
            <div className={styles.paymentMarks} role="list" aria-label="Accepted payment methods">
              <span className={`${styles.paymentCard} ${styles.visaCard}`} role="listitem" aria-label="Visa">VISA</span>
              <span className={`${styles.paymentCard} ${styles.applePayCard}`} role="listitem" aria-label="Apple Pay">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.7 12.8c0-2 1.6-3 1.7-3.1a3.8 3.8 0 0 0-3-1.6c-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.8-.8a4.2 4.2 0 0 0-3.5 2.2c-1.5 2.6-.4 6.4 1 8.5.7 1 1.4 2.1 2.5 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.7 1.1 0 1.8-1 2.4-2.1.8-1.1 1.1-2.2 1.1-2.2s-1.7-.7-1.7-3.8ZM14.7 6.8a3.7 3.7 0 0 0 .9-2.6 3.8 3.8 0 0 0-2.4 1.2 3.5 3.5 0 0 0-.9 2.5 3.1 3.1 0 0 0 2.4-1.1Z" /></svg>
                <span>Pay</span>
              </span>
              <span className={`${styles.paymentCard} ${styles.unionPayCard}`} role="listitem" aria-label="UnionPay"><span>UnionPay</span></span>
              <span className={`${styles.paymentCard} ${styles.amexCard}`} role="listitem" aria-label="American Express"><span>AMERICAN<br />EXPRESS</span></span>
              <span className={styles.paymentCard} role="listitem" aria-label="Mastercard"><Image src="/payment-logos/mastercard.png" alt="" width={88} height={50} className={styles.mastercardLogo} /></span>
              <span className={`${styles.paymentCard} ${styles.googlePayCard}`} role="listitem" aria-label="Google Pay"><b>G</b><span>Pay</span></span>
              <span className={styles.paymentCard} role="listitem" aria-label="PayPal"><Image src="/payment-logos/paypal.png" alt="" width={64} height={60} className={styles.paypalLogo} /></span>
              <span className={`${styles.paymentCard} ${styles.afterpayCard}`} role="listitem" aria-label="Afterpay"><Image src="/payment-logos/afterpay.png" alt="" width={80} height={28} className={styles.afterpayLogo} /></span>
            </div>
          </div>
          <section className={styles.follow} aria-labelledby="footer-follow-title">
            <h2 id="footer-follow-title" className={styles.navLabel}>Follow us</h2>
            <div className={styles.socialLinks}>
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook (example link)"><span className={styles.facebookGlyph} aria-hidden="true">f</span></a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" aria-label="TikTok (example link)"><Music2 aria-hidden="true" size={18} /></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram (example link)"><Camera aria-hidden="true" size={18} /></a>
              <a href="mailto:info@situtor.com.au" aria-label="Email SI Tutor"><Mail aria-hidden="true" size={18} /></a>
              <a href="https://github.com/Iizensx/SI_TUTOR" target="_blank" rel="noopener noreferrer" aria-label="SI Tutor on GitHub"><Code2 aria-hidden="true" size={18} /></a>
            </div>
          </section>
        </div>
      </div>
    </footer>
  );
}
