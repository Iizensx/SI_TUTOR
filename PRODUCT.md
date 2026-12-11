# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- High-school students in Australia preparing for the HSC.
- People preparing for IELTS or the Australian Citizenship test, often migrants.
- University STEM students and learners taking short engineering / robotics (SI & Robotics) courses.
- Parents who choose and pay for courses for their children.

## Product Purpose

SI Tutor (Super Intelligence Tutor) is an online learning site where people pick a subject, buy a course and study with short lessons, study files and an AI tutor, then track their progress. Success means learners finish courses and come back for their next lesson.

## Positioning

The combination of three things: an AI tutor that explains every step in each course, low-priced single courses (about $29 AUD for 3 months of access, with package deals such as the IELTS Complete Package), and content built for Australian needs (HSC, IELTS, Australian Citizenship).

## Operating Context

Browsed on desktop and phone. Learners move from the home page to subject categories, course pages, pricing, sign-up, then My Courses and My Account. An admin area manages courses.

## Capabilities and Constraints

- Next.js app (see AGENTS.md: this Next.js version differs from older docs).
- Categories: HSC, IELTS, SI & Robotics, University STEM, Engineering Short Courses, Australian Citizenship.
- Prices are in AUD; access is time-limited (3 months).
- A navbar test switch compares "Before Edit" (approved) against "After Edit" (experiments).

## Brand Commitments

- Keep the SI Tutor logo and the name "SI Tutor / Super Intelligence Tutor".
- Keep the dark navy base with glowing neon accents; it is the approved look.

## Evidence on Hand

Course covers and artwork live in `public/catalog` and `public/home`. Course data lives in `src/lib/catalog.ts`; plans in `src/lib/plans.ts`.

## Product Principles

1. Make it easy to find the right subject and course quickly.
2. Show clear, honest value: price, access length and what is included.
3. Put the AI tutor and step-by-step learning at the centre of the story.
4. Keep the whole site feeling like one consistent navy-and-neon brand.
