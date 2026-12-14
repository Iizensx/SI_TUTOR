import { connection } from "next/server";

import { subjects } from "@/lib/catalog";
import { ieltsPackages } from "@/lib/plans";
import { getPublicCourses } from "@/lib/server/catalog-store";

import { HomeExperience } from "./home-experience";

const featuredCourseSlugs = [
  "citizenship-preparation",
  "ielts-speaking",
  "cctv-security-camera",
  "university-calculus",
] as const;

export default async function Home() {
  await connection();
  const courses = await getPublicCourses();
  const featured = featuredCourseSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter((course): course is (typeof courses)[number] => course !== undefined)
    .map((course) =>
      course.slug === "cctv-security-camera"
        ? { ...course, rating: 4.9, reviews: "18" }
        : course.slug === "ielts-speaking"
          ? // The IELTS card promotes the 4-section package (same offer as the IELTS box
            // further down the page), so it links to Pricing. No rating: the package has none.
            {
              ...course,
              title: ieltsPackages[0].name,
              price: ieltsPackages[0].price,
              rating: 0,
              reviews: "0",
              cover: "/catalog/ielts-preparation-cover.png",
              href: "/pricing#ielts-packages",
            }
          : course,
    );

  const courseCounts = Object.fromEntries(
    subjects.map((subject) => [subject.slug, courses.filter((course) => course.subjectSlug === subject.slug).length]),
  );

  return <HomeExperience subjects={subjects} popular={featured} courseCounts={courseCounts} />;
}
