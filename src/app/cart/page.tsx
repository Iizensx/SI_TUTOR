import type { Metadata } from "next";
import { CartCheckout } from "./cart-checkout";

export const metadata: Metadata = { title: "Cart | SI Tutor" };

export default function CartPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <CartCheckout />
    </main>
  );
}
