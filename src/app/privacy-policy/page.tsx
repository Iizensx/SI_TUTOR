import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/app/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | SI Tutor",
  description: "Learn how SI Tutor collects, uses, stores and protects personal information.",
};

const sections: LegalSection[] = [
  {
    title: "Information we collect",
    paragraphs: ["The information we handle depends on how you use SI Tutor. It may include account details such as your name, email address, learning stage, optional profile icon, country, learning goals and interests; sign-in information such as a protected password or Google account identifier; course enrolments and expiry dates; learning progress saved in your browser; and information you choose to include in a support request."],
    bullets: [
      "When you sign in with Google, we receive basic profile details made available through Google sign-in, such as your name and verified email address.",
      "For a paid order, we may handle order details such as the courses selected, amount, currency, payment method, payment status and provider reference.",
      "Payment card and bank details are handled by the payment provider selected at checkout. SI Tutor does not need to store your full card number or security code.",
      "Essential cookies and browser storage are used for sign-in sessions, learning progress and course access.",
    ],
  },
  {
    title: "How we collect and use information",
    paragraphs: ["We collect information directly when you create or update an account, sign in, use course features, or contact us. We use it to provide and secure accounts, deliver course access, save progress, respond to questions, administer the service and meet legal obligations."],
  },
  {
    title: "Storage, security and retention",
    paragraphs: ["Account and enrolment details are held in SI Tutor account records. Some learning progress and course-access details are held in your browser storage. Sign-in sessions use an HTTP-only cookie. Passwords are stored as a cryptographic hash rather than as readable text." , "We take reasonable steps to protect information from misuse, loss and unauthorised access. No online service can guarantee absolute security. We keep information only for as long as it is reasonably needed for the purposes described here, subject to legal record-keeping requirements."],
  },
  {
    title: "When information is shared",
    paragraphs: ["We do not sell personal information. We may share the minimum information needed with service providers that help operate the website, sign-in, hosting or support; where you ask us to; or where disclosure is required or authorised by law. Google sign-in is subject to Google's own privacy practices." , "Some service providers may process information outside Australia. The countries involved depend on the provider and the service configuration. We will identify relevant countries where they are known and it is practicable to do so."],
  },
  {
    title: "Your choices and requests",
    paragraphs: ["You may ask to access or correct personal information held about you, or ask a privacy question or make a privacy complaint, by emailing info@situtor.com.au. Please include enough detail for us to locate your account. We will review and respond to complaints and access or correction requests within a reasonable time." , "You can manage or delete browser-stored learning progress through your browser settings. Deleting browser data may remove progress saved on that device."],
  },
  {
    title: "Children and learning accounts",
    paragraphs: ["SI Tutor includes learning material for school-age students. If you are under 18, you should use the service with permission and guidance from a parent or guardian. A parent or guardian may contact us about a learner's account or personal information."],
  },
  {
    title: "Automated decisions, changes and complaints",
    paragraphs: ["The current website does not use personal information in automated decisions that significantly affect your rights or interests. We will update this policy if that changes." , "We may also update this policy when our practices or legal requirements change. The updated date at the top of this page shows when the latest version took effect. Please contact us first if you have a privacy concern. If you are not satisfied with our response, you may be able to complain to the Office of the Australian Information Commissioner (OAIC)."],
    links: [{ label: "OAIC — Lodge a privacy complaint", href: "https://www.oaic.gov.au/privacy/privacy-complaints/lodge-a-privacy-complaint-with-us" }],
  },
];

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" updated="4 December 2026" introduction="This policy explains how SI Tutor handles personal information when you visit the website, create an account, use learning features or contact us." sections={sections} />;
}
