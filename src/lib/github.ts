import "server-only";

const LOGIN = "xCarter93";
const REPO = "nextjs-portfolio-app";
const HOUR = 3600;

async function github<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.GITHUB_PAT}` },
    next: { revalidate: HOUR },
  });
  if (!response.ok) {
    throw new Error(`GitHub ${path} responded with ${response.status}`);
  }
  return response.json();
}

type ProfileResponse = {
  errors?: { message: string }[];
  data: {
    user: {
      avatarUrl: string;
      name: string;
      login: string;
      repositories: { totalCount: number };
      followers: { totalCount: number };
      following: { totalCount: number };
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: { contributionCount: number; date: string }[];
          }[];
        };
      };
    };
  };
};

export async function getGitHubProfile() {
  const { data, errors } = await github<ProfileResponse>("/graphql", {
    method: "POST",
    body: JSON.stringify({
      query: `query ($login: String!) {
        user(login: $login) {
          avatarUrl
          name
          login
          repositories { totalCount }
          followers { totalCount }
          following { totalCount }
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks { contributionDays { contributionCount date } }
            }
          }
        }
      }`,
      variables: { login: LOGIN },
    }),
  });
  // GraphQL reports failures with a 200 status.
  if (errors) throw new Error(`GitHub: ${errors[0].message}`);
  const { user } = data;
  const calendar = user.contributionsCollection.contributionCalendar;
  return {
    avatarUrl: user.avatarUrl,
    name: user.name,
    login: user.login,
    repositories: user.repositories.totalCount,
    followers: user.followers.totalCount,
    following: user.following.totalCount,
    totalContributions: calendar.totalContributions,
    /** Weeks of days, oldest first. The first and last weeks can be partial. */
    weeks: calendar.weeks.map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
      })),
    ),
  };
}

type CommitResponse = {
  sha: string;
  html_url: string;
  commit: { message: string; author: { name: string; date: string } };
}[];

/** The 100 most recent commits to this site's repository, newest first. */
export async function getCommits() {
  const commits = await github<CommitResponse>(
    `/repos/${LOGIN}/${REPO}/commits?per_page=100`,
  );
  return commits.map(({ sha, html_url, commit }) => ({
    sha,
    url: html_url,
    subject: commit.message.split("\n")[0],
    author: commit.author.name,
    date: commit.author.date,
  }));
}

export type GitHubProfile = Awaited<ReturnType<typeof getGitHubProfile>>;
export type Commit = Awaited<ReturnType<typeof getCommits>>[number];
