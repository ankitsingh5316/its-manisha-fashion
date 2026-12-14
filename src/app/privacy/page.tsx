import type { Metadata } from "next";
import { LegalDocument } from "@/components/layout/LegalDocument";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Sample privacy note for the ITS MANISHA FASHION demo store.",
};

export default function PrivacyPage() {
  return (
    <LegalDocument title="Privacy policy">
      <p>
        This demo store keeps a shopping bag and a wishlist in your browser&apos;s local storage. That information stays on your device. It is not sent to a server by this website.
      </p>
      <h2>Messages</h2>
      <ul>
        <li>The contact form sends your name, email, phone and message to the studio. The studio address is not shown on this website.</li>
        <li>The newsletter field sends the email address you type to the same inbox.</li>
        <li>These details are delivered as email. This website does not keep its own database of messages.</li>
        <li>No payment details are requested, because checkout is not connected.</li>
        <li>Product enquiries can also open WhatsApp, which is operated by a third party under its own terms.</li>
      </ul>
      <h2>Links</h2>
      <p>
        Instagram ({brand.handle}) is an external site. Once you leave this website, that service handles anything you share there.
      </p>
      <h2>Contact</h2>
      <p>
        Privacy requests can be sent through the contact form.
      </p>
    </LegalDocument>
  );
}
