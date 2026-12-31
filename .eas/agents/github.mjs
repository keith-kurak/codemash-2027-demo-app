import { readFile } from 'node:fs/promises';

// The workflow passes ${{ github.repository }} and ${{ github.repository_owner }}.
const rawRepository = process.env.GITHUB_REPOSITORY ?? '';
const owner = process.env.GITHUB_REPOSITORY_OWNER ?? '';
const repository = rawRepository.includes('/') || !owner ? rawRepository : `${owner}/${rawRepository}`;
const token = process.env.GITHUB_TOKEN;

if (!repository || !token) {
  console.error(
    'GITHUB_TOKEN is not set in the EAS environment, or the run has no GitHub repository (link the project to GitHub).'
  );
  process.exit(1);
}

async function request(method, path, body) {
  const response = await fetch(`https://api.github.com${path}`, {
    method,
    headers: {
      accept: 'application/vnd.github+json',
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
      'x-github-api-version': '2022-11-28',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    throw new Error(
      `GitHub returned ${response.status} for ${method} ${path}: ${await response.text()}\nCheck that GITHUB_TOKEN can read and write contents, issues, and pull requests in ${repository}.`
    );
  }
  return response.json();
}

const repo = `/repos/${repository}`;
const [command, ...args] = process.argv.slice(2);

switch (command) {
  case 'add-label': {
    await request('POST', `${repo}/issues/${args[0]}/labels`, { labels: [args[1]] });
    break;
  }
  case 'comment': {
    await request('POST', `${repo}/issues/${args[0]}/comments`, {
      body: await readFile(args[1], 'utf8'),
    });
    break;
  }
  case 'open-pull-request': {
    const [branch, title, bodyFile] = args;
    const owner = repository.split('/')[0];
    const open = await request('GET', `${repo}/pulls?state=open&head=${owner}:${branch}`);
    if (open.length > 0) {
      console.log(open[0].html_url);
      break;
    }
    const base = process.env.BASE_BRANCH || (await request('GET', repo)).default_branch;
    const pullRequest = await request('POST', `${repo}/pulls`, {
      head: branch,
      base,
      title,
      body: await readFile(bodyFile, 'utf8'),
    });
    console.log(pullRequest.html_url);
    break;
  }
  case 'default-branch': {
    const { default_branch } = await request('GET', repo);
    console.log(default_branch);
    break;
  }
  case 'branch-sha': {
    const ref = await request('GET', `${repo}/git/ref/heads/${args[0]}`);
    console.log(ref.object.sha);
    break;
  }
  case 'author-email': {
    const user = await request('GET', '/user');
    console.log(`${user.id}+${user.login}@users.noreply.github.com`);
    break;
  }
  default:
    console.error(
      `Unknown command "${command}". Use add-label, comment, open-pull-request, default-branch, branch-sha, or author-email.`
    );
    process.exit(1);
}
