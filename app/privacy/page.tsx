import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy — SaaS Starter demo",
  description: "What the SaaS Starter demo collects and who receives it.",
  alternates: { canonical: "/privacy" },
};

const heading = "mt-10 text-xl font-semibold";
const text = "mt-3 leading-7 text-muted-foreground";
const list = "mt-3 list-disc space-y-1 pl-6 leading-7 text-muted-foreground";
const link = "underline underline-offset-2 hover:text-foreground";

export default function PrivacyPage() {
  const email = (
    <a href="mailto:contact@shlykoff.com" className={link}>
      contact@shlykoff.com
    </a>
  );

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Effective December 30, 2026</p>
      <p className={text}>
        SaaS Starter is a demo of a subscription service. Payments run in Stripe test mode and no money is charged: use
        the test card 4242 4242 4242 4242, not a real one.
      </p>

      <h2 className={heading}>Account</h2>
      <p className={text}>
        You sign up with an email and password (the password is stored only as a hash) or with Google, which gives us
        your email address, name and profile picture.
      </p>

      <h2 className={heading}>What you create</h2>
      <p className={text}>
        Organizations, members and their roles, invitations (including the invited person&apos;s email), notes and
        attached files. Members of your organization can see your email address and role, and the organization&apos;s
        notes and files.
      </p>

      <h2 className={heading}>Payments</h2>
      <p className={text}>
        Payment details are entered on Stripe&apos;s pages; we do not receive card numbers. We store Stripe customer and
        subscription IDs, the subscription status and dates, and the event records Stripe sends us, which can include
        your email address.
      </p>

      <h2 className={heading}>Who receives data</h2>
      <ul className={list}>
        <li>Supabase: sign-in, database and files.</li>
        <li>Stripe: subscriptions.</li>
        <li>Resend: confirmation emails, invitations and notices about membership and roles.</li>
        <li>Google: sign-in, if you choose it.</li>
      </ul>

      <h2 className={heading}>Cookies</h2>
      <p className={text}>Cookies keep you signed in. One more remembers your active organization for a year.</p>

      <h2 className={heading}>Deletion</h2>
      <p className={text}>
        You can delete notes and attachments in the app. To delete your account and everything linked to it, write to{" "}
        {email}.
      </p>

      <h2 className={heading}>Who we are</h2>
      <p className={text}>
        Shlykoff Coding LLC, 1209 Mountain Road PL NE, STE N, Albuquerque, NM 87110, USA. Contact: {email}.
      </p>

      <h2 className={heading}>Analytics</h2>
      <p className={text}>
        We use Google Analytics to count visits. Google receives the address of the page, the page you came from,
        details of your browser and device, and your IP address, from which it derives an approximate location. Google
        Analytics sets cookies to tell visits apart. For visitors from the EU, EEA, United Kingdom and Switzerland it
        works without cookies. We do not use it for advertising. Pages whose address contains a one-time token are not
        counted.
      </p>
      <p className={text}>
        <a href="https://policies.google.com/technologies/partner-sites" className={link}>
          How Google uses this data
        </a>
        . You can block it in your browser or with{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" className={link}>
          Google&apos;s opt-out add-on
        </a>
        .
      </p>

      <h2 className={heading}>Hosting</h2>
      <p className={text}>
        The site is hosted by Vercel, which receives your IP address and request details and keeps technical logs.{" "}
        <a href="https://vercel.com/legal/privacy-policy" className={link}>
          Vercel privacy policy
        </a>
        .
      </p>

      <h2 className={heading}>Your rights</h2>
      <p className={text}>
        We do not sell your data. Our service providers may process it in the United States and other countries. You can
        ask what we hold about you and ask us to correct or delete it: write to {email}. You can also complain to your
        local data protection authority.
      </p>

      <h2 className={heading}>Changes</h2>
      <p className={text}>If this policy changes, we update this page and its date.</p>
    </main>
  );
}
