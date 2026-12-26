import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/components/desk";
import { projects } from "@/content/projects";
import { about, certifications, site, skills } from "@/content/site";

export const metadata: Metadata = { title: "About", description: about.bio };

const files = [
  { id: "about", name: "about.md" },
  { id: "patrick", name: "patrick.ts" },
  { id: "expertise", name: "what-i-do.md" },
  { id: "certifications", name: "certifications.md" },
  { id: "approach", name: "approach.md" },
  { id: "connect", name: "connect.md" },
];

const profile = {
  name: site.name,
  role: site.role,
  location: site.location,
  currentCompany: site.employer,
  yearsOfExperience: site.yearsOfExperience,
  skills,
};

type ProfileValue = string | number | string[];

const typeOf = (value: ProfileValue) =>
  Array.isArray(value) ? "string[]" : typeof value;

function Literal({ value }: { value: string | number }) {
  return typeof value === "number" ? (
    <span className="tok-number">{value}</span>
  ) : (
    <span className="tok-string">"{value}"</span>
  );
}

function Property({ name, value }: { name: string; value: ProfileValue }) {
  if (!Array.isArray(value)) {
    return (
      <code>
        {"  "}
        {name}: <Literal value={value} />,
      </code>
    );
  }
  return (
    <>
      <code>
        {"  "}
        {name}: [
      </code>
      {value.map((item) => (
        <code key={item}>
          {"    "}
          <Literal value={item} />,
        </code>
      ))}
      <code>{"  ],"}</code>
    </>
  );
}

export default function AboutPage() {
  return (
    <div className="editor">
      <nav className="editor-files" aria-label="Files">
        <h2>patrick</h2>
        <ul>
          {files.map((file) => (
            <li key={file.id}>
              <a href={`#${file.id}`}>{file.name}</a>
            </li>
          ))}
        </ul>
        <h2>projects</h2>
        <ul>
          {projects.map(({ slug }) => (
            <li key={slug}>
              <Link href={`/projects/${slug}`}>{slug}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="editor-doc prose">
        <section id="about">
          <h1>About me</h1>
          <p className="lead">{about.bio}</p>
        </section>
        <section id="expertise">
          <h2>What I do</h2>
          <p>{about.whatIDo}</p>
          <ul>
            {about.expertise.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section id="certifications">
          <h2>Salesforce certifications</h2>
          <ul className="certs">
            {certifications.map((certification) => (
              <li key={certification.name}>
                <Image
                  src={certification.image}
                  alt=""
                  width={355}
                  height={203}
                  sizes="180px"
                />
                {certification.name}
              </li>
            ))}
          </ul>
        </section>
        <section id="approach">
          <h2>My approach</h2>
          <p>{about.approach}</p>
        </section>
        <section id="connect">
          <h2>Let’s connect</h2>
          <p>{about.connect}</p>
          <p>
            <Link href="/contact">Open the contact form</Link>
          </p>
        </section>
      </div>
      <section id="patrick" className="editor-code">
        <h2>patrick.ts</h2>
        <pre>
          <code>
            <span className="tok-key">interface</span>{" "}
            <span className="tok-type">Developer</span> {"{"}
          </code>
          {Object.entries(profile).map(([key, value]) => (
            <code key={key}>
              {"  "}
              {key}: <span className="tok-type">{typeOf(value)}</span>
              {";"}
            </code>
          ))}
          <code>{"}"}</code>
          <code> </code>
          <code>
            <span className="tok-key">const</span> me:{" "}
            <span className="tok-type">Developer</span> = {"{"}
          </code>
          {Object.entries(profile).map(([key, value]) => (
            <Property key={key} name={key} value={value} />
          ))}
          <code>{"};"}</code>
        </pre>
      </section>
    </div>
  );
}
