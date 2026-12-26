export type Job = {
  role: string;
  company: string;
  /** Display range, e.g. "Jun 2021 - Apr 2024". */
  period: string;
  /** ISO year-month. */
  start: string;
  /** ISO year-month, or null for the current role. */
  end: string | null;
  description: string;
};

/** Newest first. */
export const work: Job[] = [
  {
    role: "Senior Sales Systems Analyst",
    company: "Datadog",
    period: "Apr 2024 - Present",
    start: "2024-04",
    end: null,
    description:
      "Lead technical initiatives to optimize sales operations. Develop and implement Salesforce solutions. Drive process automation and system integration projects.",
  },
  {
    role: "Manager, Order Operations",
    company: "Datadog",
    period: "Jun 2021 - Apr 2024",
    start: "2021-06",
    end: "2024-04",
    description:
      "Managed a global team of 8 specialists. Led system integration projects and process automation initiatives. Reduced order processing time by 75% through automation and process improvements.",
  },
  {
    role: "Team Lead, Order Operations",
    company: "Datadog",
    period: "Nov 2020 - Jun 2021",
    start: "2020-11",
    end: "2021-06",
    description:
      "Established and led the Order Operations team. Implemented Salesforce automation that reduced manual processing time by 60%. Collaborated with Sales, Finance, and Legal teams.",
  },
  {
    role: "Senior Offer Management Supervisor",
    company: "Granite Telecommunications LLC",
    period: "Apr 2019 - Nov 2020",
    start: "2019-04",
    end: "2020-11",
    description:
      "Led a team of 12 offer management specialists. Streamlined pricing processes and improved quote turnaround time by 40%. Managed relationships with key vendors and partners.",
  },
  {
    role: "Cost Analysis and Savings Supervisor",
    company: "Granite Telecommunications LLC",
    period: "Jun 2017 - Apr 2019",
    start: "2017-06",
    end: "2019-04",
    description:
      "Managed a team of 8 analysts, overseeing $5M+ in annual cost savings initiatives. Implemented new training programs and quality control measures.",
  },
  {
    role: "Senior Cost Analysis and Savings Analyst",
    company: "Granite Telecommunications LLC",
    period: "Apr 2017 - Jun 2017",
    start: "2017-04",
    end: "2017-06",
    description:
      "Led cost optimization initiatives and mentored junior analysts. Developed process improvements that increased team efficiency by 25%.",
  },
  {
    role: "Cost Analysis and Savings Analyst",
    company: "Granite Telecommunications LLC",
    period: "Feb 2016 - Apr 2017",
    start: "2016-02",
    end: "2017-04",
    description:
      "Analyzed telecom expenses and identified cost-saving opportunities for enterprise clients. Managed a portfolio of accounts worth over $1M in annual revenue.",
  },
];
