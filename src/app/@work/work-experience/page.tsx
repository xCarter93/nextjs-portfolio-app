import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { workIntro } from "@/content/site";
import { type Job, work } from "@/content/work";

export const metadata: Metadata = {
  title: "Work Experience",
  description: workIntro,
};

const monthIndex = (yearMonth: string) => {
  const [year, month] = yearMonth.split("-").map(Number);
  return year * 12 + month - 1;
};

const now = new Date();
const firstYear = Number(work[work.length - 1].start.slice(0, 4));
const lastYear = now.getFullYear() + 1;
const start = firstYear * 12;
const span = lastYear * 12 - start;
const years = Array.from(
  { length: lastYear - firstYear },
  (_, i) => firstYear + i,
);
const companies = [...new Set(work.map((job) => job.company))];

const jobId = (job: Job) => job.role.toLowerCase().replace(/\W+/g, "-");
const nowMonth = now.getFullYear() * 12 + now.getMonth() + 1;

function barPosition(job: Job) {
  const from = monthIndex(job.start) - start;
  const to = (job.end ? monthIndex(job.end) : nowMonth) - start;
  return {
    "--from": `${(from / span) * 100}%`,
    "--to": `${(to / span) * 100}%`,
  } as CSSProperties;
}

export default function WorkPage() {
  return (
    <div className="work">
      <div className="work-head">
        <h1>Work experience</h1>
        <p>{workIntro}</p>
      </div>
      <nav className="timeline" aria-label="Roles on a timeline">
        <p className="timeline-key">
          {companies.map((company) => (
            <span key={company} data-company={company}>
              {company}
            </span>
          ))}
        </p>
        <div className="timeline-chart">
          <div className="timeline-years" aria-hidden="true">
            {years.map((year) => (
              <span
                key={year}
                style={{ left: `${((year * 12 - start) / span) * 100}%` }}
              >
                {year}
              </span>
            ))}
          </div>
          <ul>
            {work.map((job) => (
              <li key={job.role}>
                <a
                  href={`#${jobId(job)}`}
                  title={job.period}
                  style={barPosition(job)}
                  data-company={job.company}
                  // Later roles have more room for a label on their left.
                  data-label={
                    monthIndex(job.start) - start > span / 3
                      ? "before"
                      : "after"
                  }
                >
                  <i aria-hidden="true" />
                  <span>{job.role}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <ol className="jobs">
        {work.map((job) => (
          <li key={job.role} id={jobId(job)}>
            <p className="job-when">{job.period}</p>
            <div>
              <h2>{job.role}</h2>
              <p className="job-company">{job.company}</p>
              <p>{job.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
