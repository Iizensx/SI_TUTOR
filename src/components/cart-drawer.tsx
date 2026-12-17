"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { formatCoursePrice } from "@/lib/catalog";
import { CartIcon } from "./cart-icon";
import { closeCart, openCart, useCart, useCartOpen } from "./cart-store";
import styles from "./cart.module.css";

/** Cart button for the site header. */
export function CartButton() {
  const { count } = useCart();
  return (
    <button type="button" className={styles.cartButton} aria-label={count ? `Open cart, ${count} ${count === 1 ? "course" : "courses"}` : "Open cart"} onClick={openCart}>
      <CartIcon />
      {count > 0 && <span className={styles.badge} key={count}>{count}</span>}
    </button>
  );
}

/** Slide-in cart panel. Mounted once in the layout. */
export function CartDrawer() {
  const open = useCartOpen();
  const cart = useCart();
  const pathname = usePathname();

  useEffect(() => { closeCart(); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") closeCart(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={styles.layer} data-open={open || undefined} aria-hidden={!open}>
      <button type="button" className={styles.scrim} tabIndex={-1} aria-label="Close cart" onClick={closeCart} />
      <aside className={styles.drawer} role="dialog" aria-modal="true" aria-label="Shopping cart">
        <header className={styles.drawerHead}>
          <h2><CartIcon size={22} /> Your cart <span>{cart.count}</span></h2>
          <button type="button" className={styles.close} aria-label="Close cart" onClick={closeCart}>×</button>
        </header>

        {cart.count === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}><CartIcon size={34} /></span>
            <p>Your cart is empty</p>
            <small>Add a course and it will wait for you here.</small>
            <Link href="/subjects" className={styles.ghost}>Browse courses</Link>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              {cart.items.map((course) => (
                <li key={course.slug}>
                  <Link href={`/courses/${course.slug}`} className={styles.thumb}><Image src={course.cover} alt="" width={96} height={72} /></Link>
                  <div>
                    <Link href={`/courses/${course.slug}`} className={styles.itemTitle}>{course.title}</Link>
                    <small>90 days access</small>
                    <strong>{formatCoursePrice(course.price)}</strong>
                  </div>
                  <button type="button" className={styles.remove} aria-label={`Remove ${course.title}`} onClick={() => cart.remove(course.slug)}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3" /></svg>
                  </button>
                </li>
              ))}
            </ul>
            <footer className={styles.drawerFoot}>
              <p className={styles.subtotal}><span>Subtotal</span><strong>{formatCoursePrice(cart.total)}</strong></p>
              <Link href="/cart" className={styles.checkout}>Checkout <span aria-hidden="true">→</span></Link>
              <button type="button" className={styles.clear} onClick={cart.clear}>Clear cart</button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
