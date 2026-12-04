import { connection } from "next/server";

import { subjects } from "@/lib/catalog";
import { getPublicCourses } from "@/lib/server/catalog-store";

import { HomeExperience } from "./home-experience";

const featuredCourseSlugs = [
  "cctv-security-camera",
  "ielts-speaking",
  "citizenship-preparation",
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

  return <HomeExperience subjects={subjects} popular={featured} />;
}
