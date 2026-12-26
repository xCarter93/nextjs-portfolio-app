import "server-only";

const USER = "80aca99d-fb3d-4239-8ed6-9f39fbcab253";
const HOUR = 3600;

async function wakatime(url: string) {
  const response = await fetch(url, { next: { revalidate: HOUR } });
  if (!response.ok) {
    throw new Error(`WakaTime ${url} responded with ${response.status}`);
  }
  return response;
}

/** Hours coded on each of the last 30 days, oldest first. */
export async function getCodingActivity() {
  const response = await wakatime(
    `https://wakatime.com/share/@${USER}/50b597e4-fe8a-4c9a-858f-0381143a4fb2.json`,
  );
  const { data }: ActivityResponse = await response.json();
  return data.map((day) => ({
    date: day.range.date,
    hours: Number(day.grand_total.decimal),
    label: day.grand_total.text,
  }));
}

/** Share of coding time per language over the last 30 days, largest first. */
export async function getLanguages() {
  const response = await wakatime(
    `https://wakatime.com/share/@${USER}/4a0984a5-37d4-4081-b703-295ac778663d.json`,
  );
  const { data }: LanguagesResponse = await response.json();
  return data.toSorted((a, b) => b.percent - a.percent);
}

/** All-time total such as "2,077 hrs 51 mins". WakaTime only publishes it as a badge image. */
export async function getTotalCodingTime() {
  const response = await wakatime(
    `https://wakatime.com/badge/user/${USER}.svg`,
  );
  const total = (await response.text()).match(/[\d,]+ hrs?(?: \d+ mins?)?/);
  if (!total) throw new Error("WakaTime badge no longer contains a total");
  return total[0];
}

type ActivityResponse = {
  data: {
    range: { date: string };
    grand_total: { decimal: string; text: string };
  }[];
};

type LanguagesResponse = {
  data: { name: string; percent: number; color: string }[];
};

export type CodingDay = Awaited<ReturnType<typeof getCodingActivity>>[number];
export type Language = Awaited<ReturnType<typeof getLanguages>>[number];
