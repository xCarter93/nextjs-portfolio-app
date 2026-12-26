import type { GitHubProfile } from "@/lib/github";
import type { CodingDay, Language } from "@/lib/wakatime";

const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});
const formatDay = (date: string) => dayFormat.format(new Date(date));

const CELL = 13;
const LABEL_HEIGHT = 20;

function level(count: number) {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
}

export function ContributionCalendar({
  weeks,
}: {
  weeks: GitHubProfile["weeks"];
}) {
  const months = new Map<string, number>();
  for (const { date, count } of weeks.flat()) {
    const month = date.slice(0, 7);
    months.set(month, (months.get(month) ?? 0) + count);
  }
  const monthName = (month: string) =>
    monthFormat.format(new Date(`${month}-01`));

  return (
    <figure>
      <section
        className="calendar"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: scrolls sideways on phones
        tabIndex={0}
        aria-label="Contribution calendar"
      >
        <svg
          viewBox={`0 0 ${weeks.length * CELL} ${7 * CELL + LABEL_HEIGHT}`}
          role="img"
          aria-label="Contributions per day over the last year. Monthly totals follow in the table."
        >
          {weeks.map((week, x) => {
            const firstOfMonth = week.find((day) => day.date.endsWith("-01"));
            return (
              <g key={week[0].date} transform={`translate(${x * CELL} 0)`}>
                {firstOfMonth && (
                  <text y={12}>{monthName(firstOfMonth.date.slice(0, 7))}</text>
                )}
                {week.map((day) => (
                  <rect
                    key={day.date}
                    y={new Date(day.date).getUTCDay() * CELL + LABEL_HEIGHT}
                    width={CELL - 2}
                    height={CELL - 2}
                    rx={2}
                    className={`level-${level(day.count)}`}
                  >
                    <title>{`${formatDay(day.date)}: ${day.count} contributions`}</title>
                  </rect>
                ))}
              </g>
            );
          })}
        </svg>
      </section>
      <figcaption>
        <span className="calendar-key" aria-hidden="true">
          0
          {[0, 1, 2, 3, 4].map((step) => (
            <i key={step} className={`level-${step}`} />
          ))}
          10+ per day
        </span>
        <details>
          <summary>Monthly totals</summary>
          <table>
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col">Contributions</th>
              </tr>
            </thead>
            <tbody>
              {[...months].map(([month, count]) => (
                <tr key={month}>
                  <th scope="row">
                    {monthName(month)} {month.slice(0, 4)}
                  </th>
                  <td>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </figcaption>
    </figure>
  );
}

const PLOT = { width: 460, height: 200, left: 30, bottom: 26, top: 24 };

export function ActivityChart({ days }: { days: CodingDay[] }) {
  const peak = days.reduce((a, b) => (b.hours > a.hours ? b : a));
  const step = Math.max(1, Math.ceil(peak.hours / 4));
  const max = step * Math.ceil(Math.max(peak.hours, 1) / step);
  const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step);
  const plotHeight = PLOT.height - PLOT.bottom - PLOT.top;
  const y = (hours: number) => PLOT.top + plotHeight * (1 - hours / max);
  const slot = (PLOT.width - PLOT.left) / days.length;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${PLOT.width} ${PLOT.height}`}
        className="activity"
        role="img"
        aria-label={`Hours coded per day. The busiest day was ${formatDay(peak.date)} with ${peak.label}.`}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={PLOT.left} x2={PLOT.width} y1={y(tick)} y2={y(tick)} />
            <text x={PLOT.left - 8} y={y(tick) + 4} textAnchor="end">
              {tick}h
            </text>
          </g>
        ))}
        {days.map((day, i) => (
          <g key={day.date} className="activity-day">
            <rect
              x={PLOT.left + i * slot}
              y={PLOT.top}
              width={slot}
              height={plotHeight}
              className="activity-hit"
            >
              <title>{`${formatDay(day.date)}: ${day.label}`}</title>
            </rect>
            {day.hours > 0 && (
              <path
                d={`M${PLOT.left + i * slot + 2} ${y(0)}V${Math.min(y(day.hours) + 3, y(0))}q0-3 3-3h${slot - 10}q3 0 3 3V${y(0)}z`}
              />
            )}
            {i % 7 === 0 && i < days.length - 3 && (
              <text x={PLOT.left + i * slot} y={PLOT.height - 6}>
                {formatDay(day.date)}
              </text>
            )}
          </g>
        ))}
        {peak.hours > 0 && (
          <text
            x={PLOT.left + (days.indexOf(peak) + 0.5) * slot}
            y={y(peak.hours) - 7}
            textAnchor="middle"
            className="activity-peak"
          >
            {peak.label}
          </text>
        )}
      </svg>
      <figcaption>
        <details>
          <summary>Daily hours</summary>
          <table>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Time</th>
              </tr>
            </thead>
            <tbody>
              {days.map((day) => (
                <tr key={day.date}>
                  <th scope="row">{formatDay(day.date)}</th>
                  <td>{day.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </figcaption>
    </figure>
  );
}

export function LanguageBars({ languages }: { languages: Language[] }) {
  const largest = languages[0].percent;
  return (
    <ul className="languages">
      {languages.map((language) => (
        <li key={language.name}>
          <span>{language.name}</span>
          <span className="languages-track" aria-hidden="true">
            <i style={{ width: `${(language.percent / largest) * 100}%` }} />
          </span>
          <span>{language.percent.toFixed(1)}%</span>
        </li>
      ))}
    </ul>
  );
}
