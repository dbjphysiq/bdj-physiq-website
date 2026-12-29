import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy and client data",
  description: "What personal data this website handles, how we treat client data, and how to reach us about it.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const s = await getSiteSettings();
  const form = Boolean(process.env.DATABASE_URL);
  const assistant = Boolean(process.env.ANTHROPIC_API_KEY);
  const mail = <a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a>;
  return (
    <TextPage title="Privacy and client data" intro="What happens to your information when you visit this site, write to us, or work with us.">
      <h2>When you visit this site</h2>
      <p>We do not use advertising cookies or visitor tracking. The site is hosted by Vercel, which processes technical data such as your IP address in order to deliver the pages and protect them from abuse. Images are served by Sanity, our content system.</p>
      <h2>When you write to us</h2>
      <p>We use your name, your contact details, and your message to reply to you and to follow up on your request. We do not sell them or add you to a mailing list.</p>
      {form && <p>Messages sent through the contact form are stored in our database, together with a coded form of your IP address that we use only to limit abuse.</p>}
      {assistant && <p>Questions you type into the site assistant are processed by Anthropic, which provides the AI model. Please do not enter personal or confidential information there.</p>}
      <h2>When we work with your data</h2>
      <p>Before a project starts, we agree in writing:</p>
      <ul>
        <li>which data we need, and whether it can be anonymized first</li>
        <li>where it will be stored, and who will have access</li>
        <li>whether any outside service, including an AI service, may process it</li>
        <li>when we will return or delete it at the end of the work</li>
      </ul>
      <p>We are ready to sign your confidentiality or data-processing agreement. We will not name you as a client or describe your project in public without your permission.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct, or delete the personal data we hold about you. Write to {mail}. Personal data in Cameroon is governed by Law No. 2024/017 of December 23, 2024. Other laws, such as the European General Data Protection Regulation, may also apply depending on where you are.</p>
      <h2>Changes</h2>
      <p>This page was last updated on December 29, 2026.</p>
    </TextPage>
  );
}
