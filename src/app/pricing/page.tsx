import type { Metadata } from "next";

import { connection } from "next/server";

import { subjects } from "@/lib/catalog";
import { getPublicCourses } from "@/lib/server/catalog-store";
import { IeltsPackages } from "@/components/ielts-packages";
import { plans } from "@/lib/plans";
import { CategoryPrices } from "./category-prices";
import { PricingPlans } from "./pricing-plans";
import styles from "./pricing.module.css";

export const metadata: Metadata = { title: "Pricing | SI Tutor" };

export default async function PricingPage() {
  await connection();
  const courses = await getPublicCourses();
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <PricingPlans plans={plans} subjects={subjects} courses={courses} />
        <p className={styles.demoNote}>Example prices · Demo checkout — no money is charged.</p>

        <IeltsPackages variant="plans" />
        <IeltsPackages variant="plans" exam="pte" />

        <section className={styles.courses} aria-labelledby="course-prices">
          <h2 id="course-prices">Single course prices</h2>
          <p>Prefer to buy one course at a time? Pick a category to see every course and its price.</p>
          <CategoryPrices subjects={subjects} courses={courses} />
        </section>
      </div>
    </main>
  );
}
