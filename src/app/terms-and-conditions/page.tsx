import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/app/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms and Conditions | SI Tutor",
  description: "Read the terms that apply to SI Tutor accounts, courses and website use.",
};

const sections: LegalSection[] = [
  {
    title: "About these terms",
    paragraphs: ["These Terms and Conditions apply when you visit or use the SI Tutor website, create an account, or access a course. By using the service, you agree to these terms. If you do not agree, please do not use the service."],
  },
  {
    title: "Accounts and eligibility",
    paragraphs: ["Keep your account information accurate and your sign-in details secure. You are responsible for activity through your account and should tell us promptly if you suspect unauthorised access. Accounts are for individual learners and must not be shared or transferred." , "If you are under 18, you may use SI Tutor with permission and guidance from a parent or guardian. A parent or guardian should review these terms with you."],
  },
  {
    title: "Courses, access and purchases",
    paragraphs: ["Course descriptions, included materials, price and access period are shown on the relevant course or plan page. Unless a page states otherwise, course access lasts three months from the date access is granted. Access ends when that period expires." , "You must review the order details and total amount before confirming a purchase. Payment is made using a method offered at checkout. Any applicable recurring charge will be clearly disclosed and require your authorisation before it begins."],
  },
  {
    title: "Permitted use and course materials",
    paragraphs: ["SI Tutor grants you a limited, personal, non-exclusive and non-transferable right to use course materials for your own learning during your access period. Course text, videos, downloads, graphics and software are owned by SI Tutor or its licensors."],
    bullets: [
      "Do not copy, publish, sell, redistribute or publicly share course materials without written permission.",
      "Do not use the service to break the law, interfere with the website, bypass access controls or infringe another person's rights.",
      "You may download materials only where a course expressly makes them available for download, and only for personal study.",
    ],
  },
  {
    title: "Availability and learning outcomes",
    paragraphs: ["We work to keep SI Tutor available and course information accurate, but online services may be interrupted for maintenance, security or events outside our reasonable control. We may update or improve features and course materials." , "Courses are educational resources. Individual results depend on many factors, and we do not guarantee a particular score, qualification, admission or outcome."],
  },
  {
    title: "Suspension or closure",
    paragraphs: ["We may suspend or restrict an account where reasonably necessary to protect the service, learners or other people, investigate suspected misuse, or comply with law. Where practical, we will explain the reason and provide an opportunity to resolve the issue. Any suspension or closure does not remove rights you have under applicable consumer law."],
  },
  {
    title: "Australian Consumer Law and liability",
    paragraphs: ["Our services come with guarantees that cannot be excluded under the Australian Consumer Law. For major failures with the service, you are entitled to cancel your service contract with us and to a refund for the unused portion, or to compensation for its reduced value. You are also entitled to be compensated for any other reasonably foreseeable loss or damage." , "Nothing in these terms excludes, restricts or modifies a right or remedy that cannot lawfully be excluded, restricted or modified. To the extent permitted by law, SI Tutor is not liable for indirect or unforeseeable loss arising from use of the website."],
  },
  {
    title: "Changes and governing law",
    paragraphs: ["We may update these terms to reflect changes to the service or legal requirements. The current version and its effective date are published on this page. These terms are governed by the laws applicable in New South Wales, Australia, subject to any mandatory consumer protections that apply where you live."],
  },
];

export default function TermsAndConditionsPage() {
  return <LegalPage title="Terms and Conditions" updated="4 December 2026" introduction="These terms explain the rules for SI Tutor accounts, course access and use of the website. Please read them before using the service." sections={sections} />;
}
