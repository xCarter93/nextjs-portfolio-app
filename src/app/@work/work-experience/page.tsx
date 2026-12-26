import type { Metadata } from "next";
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
const companies = [...new Set(work.map((job) => job.company))].reverse();

const jobId = (job: Job) => job.role.toLowerCase().replace(/\W+/g, "-");
const percent = (months: number) => `${((months - start) / span) * 100}%`;
const nowMonth = now.getFullYear() * 12 + now.getMonth() + 1;

function clipStyle(job: Job) {
  const from = monthIndex(job.start);
  const to = job.end ? monthIndex(job.end) : nowMonth;
  return { left: percent(from), width: `${((to - from) / span) * 100}%` };
}

export default function WorkPage() {
  return (
    <div className="work">
      <div className="work-head">
        <h1>Work experience</h1>
        <p>{workIntro}</p>
      </div>
      <nav className="timeline" aria-label="Roles on a timeline">
        <div className="timeline-years" aria-hidden="true">
          {years.map((year) => (
            <span key={year} style={{ left: percent(year * 12) }}>
              {year}
            </span>
          ))}
        </div>
        {companies.map((company) => (
          <div className="timeline-track" key={company}>
            <span className="timeline-company">{company}</span>
            <ul>
              {work
                .filter((job) => job.company === company)
                .reverse()
                .map((job) => (
                  <li key={job.role} style={clipStyle(job)}>
                    <a
                      href={`#${jobId(job)}`}
                      title={`${job.role}, ${job.period}`}
                      aria-label={job.role}
                    >
                      <span>{job.role}</span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>
      <ol className="jobs">
        {work.map((job) => (
          <li key={job.role} id={jobId(job)} data-company={job.company}>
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
