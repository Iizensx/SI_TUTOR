import Image from "next/image";

import card from "@/app/subjects/catalog.module.css";
import { CatalogIcon } from "@/components/catalog-shell";
import { formatCoursePrice } from "@/lib/catalog";
import { ieltsPackages } from "@/lib/plans";

import styles from "./ielts-packages.module.css";

/** The four IELTS packages. They use the course card styles, so both kinds of card stay the same. */
export function IeltsPackages() {
  return (
    <section id="ielts-packages" className={styles.packages} aria-label="IELTS packages">
      <ul className={styles.grid}>
        {ieltsPackages.map((item) => (
          <li key={item.name} className={`${card.courseCard} ${styles.package}`}>
            <div className={card.courseMedia}>
              <Image src={item.cover} alt="" fill sizes="(max-width: 580px) 100vw, (max-width: 1080px) 48vw, 28vw" />
              <span className={card.courseCategory}>IELTS</span>
              <Image className={styles.badge} src="/home/ielts-tiles/best-value.webp" alt="Best value" width={520} height={146} sizes="120px" />
            </div>
            <div className={card.courseBody}>
              <h2>{item.name}</h2>
              <p className={card.courseDescription}>{item.focus}</p>
              <p className={styles.band}>Target band <strong>{item.band}</strong></p>
              <ul className={card.courseMeta} aria-label="Package information">
                <li><CatalogIcon name="check" size={14} />90 days access</li>
              </ul>
              <p className={card.courseFooter}>
                <span className={card.footerPrice}>{formatCoursePrice(item.price)}</span>
                {/* Not a link yet: packages have no detail page */}
                <span className={card.details}>View details <CatalogIcon name="arrow" size={14} /></span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
