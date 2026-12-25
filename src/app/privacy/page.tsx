import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Little Ganeshz Books handles contact form enquiries, local browser preferences, and external Amazon store links.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "website",
    title: "Privacy Policy | Little Ganeshz Books",
    description:
      "How Little Ganeshz Books handles contact form enquiries, local browser preferences, and external Amazon store links.",
    url: "/privacy",
    images: [
      {
        url: "/images/og/default.jpg",
        width: 1200,
        height: 630,
        alt: "Little Ganeshz Books Pencil Quest series",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Little Ganeshz Books",
    description:
      "How Little Ganeshz Books handles contact form enquiries, local browser preferences, and external Amazon store links.",
    images: ["/images/og/default.jpg"],
  },
};

export default function PrivacyPage() {
  return (
    <article className="section-shell py-16 md:py-24">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">Privacy</p>
      <h1 className="display-font mt-3 text-4xl text-navy md:text-5xl">Privacy Policy</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
        This policy explains what information the Little Ganeshz Books website collects, how it
        is used, and how you can request removal of an enquiry.
      </p>

      <div className="mt-10 space-y-8 text-base leading-8 text-muted">
        <section>
          <h2 className="display-font text-2xl text-navy">Contact form enquiries</h2>
          <p className="mt-3">
            When you send the contact form, the website stores the fields you submit:
            <strong className="text-navy"> name</strong>,
            <strong className="text-navy"> email</strong>,
            <strong className="text-navy"> inquiry_type</strong>, and
            <strong className="text-navy"> message</strong>. These details are saved securely
            in Supabase solely so the enquiry can be reviewed and answered.
          </p>
        </section>

        <section>
          <h2 className="display-font text-2xl text-navy">Browser preferences</h2>
          <p className="mt-3">
            The site uses local browser <code>localStorage</code> only for two preferences:
            your light or dark theme choice, and your selected Amazon country store. The
            website does not use third-party advertising trackers.
          </p>
        </section>

        <section>
          <h2 className="display-font text-2xl text-navy">Amazon store links</h2>
          <p className="mt-3">
            Buy links open the selected Amazon country store. Those external pages are
            governed by Amazon&apos;s own policies, not by this website.
          </p>
        </section>

        <section>
          <h2 className="display-font text-2xl text-navy">Deleting an enquiry</h2>
          <p className="mt-3">
            To request deletion of a contact enquiry, send a new message through the{" "}
            <Link href="/#contact" className="font-semibold text-navy underline">
              contact form
            </Link>{" "}
            and ask for that enquiry to be removed. Include the email address used on the
            original note so it can be identified.
          </p>
        </section>
      </div>
    </article>
  );
}
