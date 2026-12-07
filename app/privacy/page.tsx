import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How 4UNI collects, uses and protects your personal data.",
};

// The GDPR requires the policy to say who is responsible for the data.
const CONTROLLERS = "Lorenzo Distefano and Nicolo Malvezzi";
const CONTROLLER_LOCATION = "Luxembourg";
const CONTACT_EMAIL = "admin1@4uni.online";

const sectionTitle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 700,
  color: "var(--text-1)",
  marginTop: 36,
  marginBottom: 10,
};

const body: React.CSSProperties = {
  fontSize: 14,
  lineHeight: 1.7,
  color: "var(--text-2)",
};

const list: React.CSSProperties = { ...body, paddingLeft: 20, margin: "8px 0 0" };

function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--text-1)", textDecoration: "underline" }}>
      {CONTACT_EMAIL}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px 96px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: "var(--text-1)", marginBottom: 6 }}>
        Privacy Policy
      </h1>
      <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 32 }}>
        Last updated: 7 December 2026
      </p>

      <p style={body}>
        4UNI (&quot;we&quot;, &quot;us&quot;) helps students find universities and housing
        abroad. This policy explains what personal data we collect, why, who we share it with, and
        the rights you have under the EU General Data Protection Regulation (GDPR).
      </p>

      <h2 style={sectionTitle}>1. Who is responsible for your data</h2>
      <p style={body}>
        4UNI is run by {CONTROLLERS}, private individuals based in {CONTROLLER_LOCATION}, who act
        jointly as the data controllers for 4UNI. You can contact us about anything in this policy
        at <Email />.
      </p>

      <h2 style={sectionTitle}>2. Data we collect</h2>
      <p style={body}>
        <strong>Account data.</strong>{" "}Your email address and, if you sign in with Google, the
        basic profile information Google shares with us (your name and email address). If you
        sign up with a password, we never see or store it in readable form.
        <br />
        <strong>Apartment listings.</strong>{" "}If you email us a place to list, your email and the
        details and photos you send. We publish the listing details, the photos and the contact you
        ask students to use; your email to us stays private. Listing photos are stored publicly so
        anyone browsing 4UNI can see them.
        <br />
        <strong>AI chat.</strong>{" "}Messages you send to the 4UNI assistant, which are sent to
        Anthropic (our AI provider) to generate a reply. If you are signed in, your chats are saved
        so you can come back to them: you can reopen, rename or delete each one from the chat page.
        Please don&apos;t share sensitive personal data in the chat.
        <br />
        <strong>Technical data.</strong>{" "}Your IP address and basic account events (signing in,
        signing up, asking for a password reset), used to prevent abuse and to apply the daily AI
        message limit. We do not keep a history of the pages or universities you look at.
        <br />
        <strong>Anonymous visit statistics.</strong>{" "}To know how many people use 4UNI and which
        pages they find useful, we count visits with Vercel Web Analytics. For each page view it
        records the page address, the site you came from, your country and city, and your type of
        device, operating system and browser. It uses no cookies and does not link these figures
        to you, your account or your IP address: visits are counted with a code computed from the
        request, which Vercel deletes after 24 hours. We only ever see totals.
        <br />
        <strong>Clicks to our housing partners.</strong>{" "}When you open a partner&apos;s website
        or WhatsApp from 4UNI, we count the click so we can tell the partner how many students we
        send them. We record only the partner, the listing, the city and the time: nothing about
        you, your account or your IP address.
        <br />
        <strong>Stored on your device only.</strong>{" "}Your quiz answers and some layout preferences
        are saved in your browser&apos;s local storage. They never leave your device.
      </p>

      <h2 style={sectionTitle}>3. Minimum age</h2>
      <p style={body}>
        4UNI is available to students aged 16 and over.
      </p>

      <h2 style={sectionTitle}>4. Why we use your data</h2>
      <p style={body}>
        We use your data to provide the service you signed up for (performance of a contract,
        art. 6(1)(b) GDPR), to keep the platform safe and prevent fraud and abuse
        (our legitimate interest, art. 6(1)(f)), to count visits anonymously so we can improve the
        site (also our legitimate interest, art. 6(1)(f)), and to meet legal obligations (art. 6(1)(c)). We do
        not sell your data and we do not use it for advertising.
      </p>

      <h2 style={sectionTitle}>5. Who we share it with</h2>
      <p style={body}>
        We use the following service providers, who process data on our behalf:
      </p>
      <ul style={list}>
        <li><strong>Supabase</strong>{" "}— database, sign-in and file storage (accounts, listings and photos).</li>
        <li><strong>Vercel</strong>{" "}— hosting of the website and the anonymous visit statistics.</li>
        <li><strong>Google</strong>{" "}— only if you choose &quot;Continue with Google&quot; to sign in.</li>
        <li><strong>Anthropic</strong>{" "}— generates the AI assistant&apos;s replies.</li>
        <li><strong>Esri, OpenStreetMap and unpkg</strong>{" "}— the maps on 4UNI load map images and the map library from these providers, which means your browser shares your IP address with them.</li>
        <li><strong>Unsplash</strong>{" "}— the photos on the home page and in the news are loaded from Unsplash, which means your browser shares your IP address with it.</li>
        <li><strong>Our housing partners</strong>{" "}— the photos of partner apartments are loaded from the partners&apos; own servers or the image services they use (see &quot;Partner listings&quot; below).</li>
      </ul>
      <p style={{ ...body, marginTop: 12 }}>
        Some of these providers are based in, or may process data in, countries outside the
        European Economic Area (such as the United States). In those cases the transfer is
        covered by the safeguards in their data processing terms, such as the EU Standard
        Contractual Clauses.
      </p>
      <p style={{ ...body, marginTop: 12 }}>
        <strong>Partner listings.</strong>{" "}Some apartments on 4UNI come from housing partners (for
        example ClubHouse, helpHousing and Place to Stay). The photos of these apartments are not
        copied to 4UNI: when you browse the housing page your browser loads them directly from the
        partner&apos;s servers, so the partner receives your IP address, as any website you visit
        does. Nothing else about you is sent. When you open &quot;View full listing&quot; or
        &quot;Chat on WhatsApp&quot;, you leave 4UNI and the partner&apos;s (or WhatsApp&apos;s) own
        privacy policy applies to anything you share with them.
      </p>

      <h2 style={sectionTitle}>6. Cookies</h2>
      <p style={body}>
        4UNI only uses cookies that are strictly necessary to keep you signed in. We do not use
        tracking or advertising cookies, which is why there is no cookie banner.
      </p>

      <h2 style={sectionTitle}>7. How long we keep it</h2>
      <p style={body}>
        We keep your data for as long as your account exists. You can delete your listings or your
        whole account at any time from your account page. Deleting your account permanently
        removes your listings, photos and AI chats.
        <br />
        <strong>Listings sent by email</strong>{" "}stay on 4UNI until you ask us to take them down.
        We then remove the listing and its photos.
        <br />
        <strong>Technical logs</strong>{" "}(account events with the IP address) are deleted
        automatically after 90 days. The counter behind the daily AI message limit is deleted
        after 30 days without use.
      </p>

      <h2 style={sectionTitle}>8. Your rights</h2>
      <p style={body}>
        Under the GDPR you can ask to access, correct or delete your personal data, receive a copy
        of it in a portable format, and restrict or object to how we use it. You can delete your
        chats, your listings and your whole account yourself, from the chat page and your account
        page; for a copy of your data or anything else, email us at <Email />. We reply
        within one month. You also have the right to complain to a data protection authority: in
        Luxembourg, the Commission nationale pour la protection des données (CNPD, cnpd.public.lu),
        or the data protection authority of the EU country where you live.
      </p>

      <h2 style={sectionTitle}>9. Changes to this policy</h2>
      <p style={body}>
        If we change how we use your data, we will update this page and change the date at the top.
        Important changes will also be announced on the site.
      </p>
    </div>
  );
}
