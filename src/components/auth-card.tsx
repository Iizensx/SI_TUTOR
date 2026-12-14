"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LayoutGroup, MotionConfig, motion } from "framer-motion";
import styles from "./auth.module.css";

const ease = [0.22, 1, 0.36, 1] as const;
const swap = { type: "spring", stiffness: 140, damping: 22, mass: 0.9 } as const;

/** Persistent layout for /login and /signup. Login: image left, form right. Sign up: form left, image right. */
export function AuthShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const mode = pathname.startsWith("/signup") ? "signup" : "login";
  const imageFirst = mode === "signup";

  return (
    <MotionConfig reducedMotion="user">
      <main id="main-content" tabIndex={-1} className={styles.page} data-mode={mode}>
        {/* Sky background: soft clouds, slow drifting layers and faint orbit lines */}
        <div className={styles.sky} aria-hidden="true">
          <span className={styles.orbit} />
          <span className={`${styles.orbit} ${styles.orbitWide}`} />
          <span className={styles.drift} />
          <span className={`${styles.drift} ${styles.driftSlow}`} />
        </div>

        <motion.div
          className={styles.card}
          data-image-first={imageFirst || undefined}
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease }}
        >
          <LayoutGroup>
            <motion.section layout="position" transition={swap} className={styles.formSide}>
              <motion.div
                key={mode}
                className={styles.formSlot}
                initial={{ opacity: 0, x: imageFirst ? 40 : -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.12 }}
              >
                {children}
              </motion.div>
            </motion.section>

            <motion.aside
              layout="position"
              transition={swap}
              className={styles.visual}
              data-notch={imageFirst ? "right" : "left"}
            >
              <Link href="/" className={styles.backNotch} aria-label="Go back to Page">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
                <span>Go back to Page</span>
              </Link>
              <div className={styles.photo}>
                <svg className={styles.welcomeArc} viewBox="0 0 520 320" aria-hidden="true">
                  <defs>
                    <path id="auth-welcome-arc" d="M 20 275 A 240 260 0 0 1 500 275" />
                  </defs>
                  <text>
                    <textPath href="#auth-welcome-arc" startOffset="50%" textAnchor="middle">WELCOME!</textPath>
                  </text>
                </svg>
                <motion.div
                  className={styles.photoInner}
                  initial={{ opacity: 0, scale: 0.93, y: 14 }}
                  animate={{ opacity: 1, scale: [1, 1.012, 1], y: [0, -6, 0] }}
                  transition={{
                    opacity: { duration: 0.75, delay: 0.12 },
                    scale: { duration: 6.5, ease: "easeInOut", repeat: Infinity, delay: 0.9 },
                    y: { duration: 6.5, ease: "easeInOut", repeat: Infinity, delay: 0.9 },
                  }}
                >
                  <Image
                    src="/catalog/SITutorWelcome-cutout.png"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 520px) 90vw, (max-width: 1023px) 480px, 520px"
                    className={styles.photoImage}
                  />
                </motion.div>
              </div>
            </motion.aside>
          </LayoutGroup>
        </motion.div>

      </main>
    </MotionConfig>
  );
}
