import { connection } from "next/server";

import { subjects } from "@/lib/catalog";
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
        : course,
    );

  const courseCounts = Object.fromEntries(
    subjects.map((subject) => [subject.slug, courses.filter((course) => course.subjectSlug === subject.slug).length]),
  );

  return <HomeExperience subjects={subjects} popular={featured} courseCounts={courseCounts} />;
}
