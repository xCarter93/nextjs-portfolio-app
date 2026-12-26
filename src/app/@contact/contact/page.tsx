import type { Metadata } from "next";
import { about, site, socials } from "@/content/site";
import { MessageForm } from "./message-form";

export const metadata: Metadata = {
  title: "Contact",
  description: about.connect,
};

export default function ContactPage() {
  return (
    <div className="mail">
      <section className="mail-card">
        <h1>Contact</h1>
        <dl>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:+1${site.phone.replace(/\D/g, "")}`}>
                {site.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{site.location}</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>{site.availability}</dd>
          </div>
          <div>
            <dt>Elsewhere</dt>
            {socials.map((social) => (
              <dd key={social.name}>
                <a href={social.url}>{social.name}</a>
              </dd>
            ))}
          </div>
        </dl>
        <a href={site.resume} download className="button button-quiet">
          Download résumé
        </a>
      </section>
      <MessageForm />
    </div>
  );
}
