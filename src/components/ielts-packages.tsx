import Image from "next/image";
import Link from "next/link";

import card from "@/app/subjects/catalog.module.css";
import { CatalogIcon } from "@/components/catalog-shell";
import { formatCoursePrice } from "@/lib/catalog";
import { ieltsPackages } from "@/lib/plans";

import styles from "./ielts-packages.module.css";
import plan from "./ielts-plan-cards.module.css";

/** The four IELTS packages. They use the course card styles, so both kinds of card stay the same. */
export function IeltsPackages({ variant = "cards" }: { variant?: "cards" | "plans" }) {
  if (variant === "plans") return <IeltsPlanCards />;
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

/** Pricing page version: the same look as the plan cards above it, with the band as the headline instead of a cover image. */
function IeltsPlanCards() {
  return (
    <section id="ielts-packages" className={plan.packages} aria-label="IELTS packages">
      <ul className={plan.grid}>
        {ieltsPackages.map((item) => (
          <li key={item.name} className={plan.card}>
            <span className={plan.tag}>IELTS</span>
            <h3 className={plan.name}>{item.name}</h3>
            <p className={plan.priceRow}>
              <span className={plan.price}>${item.price}</span>
              <span className={plan.unit}>AUD<small>/ package · 90 days</small></span>
            </p>
            <p className={plan.description}>{item.focus}</p>
            <hr className={plan.divider} />
            <ul className={plan.features}>
              {item.perks.map((perk) => (
                <li key={perk}><CatalogIcon name="check" size={14} /><span>{perk}</span></li>
              ))}
            </ul>
            <div className={plan.foot}>
              <p className={plan.bandText}>
                <small>Target band</small>
                <strong>{item.band}</strong>
              </p>
              <Link href="/subjects/ielts" className={plan.cta}>
                View details <span aria-hidden="true">→</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
