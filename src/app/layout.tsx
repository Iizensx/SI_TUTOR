import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { AuthProvider } from "@/components/auth-provider";
import "@/components/test-color-theme.css";
import "./globals.css";
import Footer from "@/components/Footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CartDrawer } from "@/components/cart-drawer";

export const metadata: Metadata = {
  title: "SI Tutor | Super Intelligence Tutor",
  description: "Explore HSC, IELTS, SI & Robotics, University STEM, Australian Citizenship and Engineering Short Courses with SI Tutor.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-test-color="3" data-pattern="paper">
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <AuthProvider>
          <SiteHeader />
          <CartDrawer />
          {children} <Footer />
          <ScrollReveal />
        </AuthProvider>
      </body>
    </html>
  );
}
