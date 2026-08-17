const repoList = document.getElementById('repo-list');

function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

function renderRepos(repos) {
  repoList.innerHTML = repos
    .map((repo) => {
      const languageColor = {
        HTML: '#e34c26',
        TypeScript: '#3178c6',
        JavaScript: '#f1e05a',
        CSS: '#563d7c'
      }[repo.language] || '#6e7781';

      return `
        <li class="repo-item">
          <div class="repo-main">
            <h2 class="repo-name">
              <a class="repo-link" href="https://github.com/${repo.name}" target="_blank" rel="noreferrer">
                ${repo.name}
              </a>
            </h2>
            <p class="repo-description">${repo.description}</p>
            <div class="repo-meta">
              <span class="repo-language">
                <span class="language-dot" style="color: ${languageColor}; background: ${languageColor};"></span>
                ${repo.language}
              </span>
              <span class="repo-stars">★ ${repo.stargazers_count.toLocaleString()}</span>
              <span class="repo-forks">⎇ ${repo.forks_count.toLocaleString()}</span>
              <span class="repo-updated">Updated ${formatDate(repo.updated_at)}</span>
            </div>
          </div>
        </li>
      `;
    })
    .join('');
}

async function fetchStarredRepos() {
  try {
    const response = await fetch('events.json');

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repos = await response.json();
    renderRepos(repos);
  } catch (error) {
    repoList.innerHTML = '<li class="error">Unable to load starred repositories right now.</li>';
    console.error('Error loading repository data:', error);
  }
}

fetchStarredRepos();
