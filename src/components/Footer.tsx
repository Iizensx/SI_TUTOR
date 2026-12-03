import Image from "next/image";
import Link from "next/link";
import { Camera, Code2, Mail, MapPin, Music2, Phone } from "lucide-react";
import styles from "./footer.module.css";

const footerLinks = [
  { href: "/subjects", label: "Subjects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/my-courses", label: "My Courses" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.mainRow}>
          <div className={styles.brandBlock}>
            <Link className={styles.brand} href="/" aria-label="SI Tutor home">
              <Image src="/brand/si-navbar-logo-silver.png" alt="" width={54} height={54} className={styles.brandLogo} />
              <span className={styles.brandCopy}>
                <span className={styles.brandName}>SI TUTOR</span>
                <span className={styles.brandTagline}>SUPER INTELLIGENCE TUTOR</span>
              </span>
            </Link>
            <p className={styles.description}>
              Explore courses, learn at your own pace, and keep track of your progress.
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

          <section className={styles.contact} aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className={styles.navLabel}>Contact</h2>
            <address className={styles.contactDetails}>
              <a href="mailto:Situtor@gmail.com"><Mail aria-hidden="true" size={16} /> <span>Situtor@gmail.com</span></a>
              <a href="https://sandora.com.au/contact-us/" target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" size={16} /> <span>Sydney, Australia</span></a>
              <a href="tel:+61123456789"><Phone aria-hidden="true" size={16} /> <span>+61 123 456 789</span></a>
            </address>
          </section>

          <section className={styles.follow} aria-labelledby="footer-follow-title">
            <h2 id="footer-follow-title" className={styles.navLabel}>Follow us</h2>
            <div className={styles.socialLinks}>
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook (example link)"><span className={styles.facebookGlyph} aria-hidden="true">f</span><span>Facebook</span></a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" aria-label="TikTok (example link)"><Music2 aria-hidden="true" size={16} /><span>TikTok</span></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram (example link)"><Camera aria-hidden="true" size={16} /><span>Instagram</span></a>
              <a href="mailto:Situtor@gmail.com" aria-label="Email SI Tutor"><Mail aria-hidden="true" size={16} /><span>Email</span></a>
              <a href="https://github.com/Iizensx/SI_TUTOR" target="_blank" rel="noopener noreferrer" aria-label="SI Tutor on GitHub"><Code2 aria-hidden="true" size={16} /><span>GitHub</span></a>
            </div>
          </section>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.paymentRow}>
            <span className={styles.paymentLabel}>We accept</span>
            <div className={styles.paymentMarks} aria-label="Payment methods">
              <span className={styles.paymentCard}><Image src="/payment-logos/mastercard.png" alt="Mastercard" width={88} height={50} className={styles.mastercardLogo} /></span>
              <span className={styles.paymentCard}><Image src="/payment-logos/paypal.png" alt="PayPal" width={64} height={60} className={styles.paypalLogo} /></span>
              <span className={styles.paymentCard}><Image src="/payment-logos/afterpay.png" alt="Afterpay" width={80} height={28} className={styles.afterpayLogo} /></span>
              <span className={styles.paymentCard}><Image src="/payment-logos/stripe.png" alt="Stripe" width={80} height={38} className={styles.stripeLogo} /></span>
            </div>
          </div>
          <p className={styles.copyright}>© 2026 SI TUTOR</p>
        </div>
      </div>
    </footer>
  );
}
