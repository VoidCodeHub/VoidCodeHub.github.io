// VoidCodeHub - Official Scripts

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initOrgRepos();
  initReleaseData();
  initCopyButtons();
});

// Mobile menu toggle
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

// Fallback repositories if GitHub API rate limit is reached
const FALLBACK_REPOS = [
  {
    name: 'VoidCodeHub.github.io',
    html_url: 'https://github.com/VoidCodeHub/VoidCodeHub.github.io',
    description: 'Official VoidCodeHub organization portal, project showcase, and release hub.',
    language: 'HTML / JS',
    stargazers_count: 0,
    forks_count: 0,
    homepage: 'https://voidcodehub.github.io'
  },
  {
    name: 'smoke-iso',
    html_url: 'https://github.com/VoidCodeHub/smoke-iso',
    description: 'Official archiso profile and build recipes for generating SMOKE OS live media.',
    language: 'Shell',
    stargazers_count: 0,
    forks_count: 0,
    homepage: 'https://voidcodehub.github.io/#smoke-os'
  },
  {
    name: 'smoke-configs',
    html_url: 'https://github.com/VoidCodeHub/smoke-configs',
    description: 'Official dotfiles, desktop configurations, and themes for SMOKE OS (Hyprland, Quickshell, Kitty).',
    language: 'QML / Shell',
    stargazers_count: 0,
    forks_count: 0,
    homepage: 'https://voidcodehub.github.io/#smoke-os'
  },
  {
    name: '.github',
    html_url: 'https://github.com/VoidCodeHub/.github',
    description: 'Organization profile, community health files, and default repository templates for VoidCodeHub.',
    language: 'Markdown',
    stargazers_count: 0,
    forks_count: 0,
    homepage: 'https://voidcodehub.github.io'
  }
];

async function initOrgRepos() {
  const container = document.getElementById('repos-grid');
  if (!container) return;

  let repos = FALLBACK_REPOS;
  try {
    const res = await fetch('https://api.github.com/orgs/VoidCodeHub/repos?sort=updated&per_page=100');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        repos = data;
      }
    }
  } catch (err) {
    console.log('Using fallback repository list:', err);
  }

  const countEls = document.querySelectorAll('.dynamic-repo-count');
  countEls.forEach(el => {
    el.textContent = `${repos.length} Repositories`;
  });

  container.innerHTML = repos.map(repo => {
    const name = escapeHtml(repo.name || '');
    const url = escapeHtml(repo.html_url || `https://github.com/VoidCodeHub/${name}`);
    const desc = escapeHtml(repo.description || 'Open-source project by VoidCodeHub.');
    const lang = escapeHtml(repo.language || 'Open Source');
    const stars = Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0;
    const forks = Number.isFinite(repo.forks_count) ? repo.forks_count : 0;

    return `
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="glass-card p-6 flex flex-col justify-between group">
        <div>
          <div class="flex items-center justify-between gap-3 mb-3">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
              </span>
              <h4 class="font-mono font-bold text-white group-hover:text-cyan-400 transition-colors truncate">${name}</h4>
            </div>
            <svg class="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
          <p class="text-sm text-gray-400 leading-relaxed">${desc}</p>
        </div>
        <div class="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
          <span class="inline-flex items-center gap-1.5 text-cyan-300">
            <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
            ${lang}
          </span>
          <div class="flex items-center gap-3">
            <span>★ ${stars}</span>
            <span>⑂ ${forks}</span>
          </div>
        </div>
      </a>
    `;
  }).join('');
}

// GitHub API live release fetcher for VoidCodeHub/smoke-iso
async function initReleaseData() {
  const defaultVersion = "v0.1BETA";

  try {
    const res = await fetch('https://api.github.com/repos/VoidCodeHub/smoke-iso/releases/latest');
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();

    const tag = data.tag_name || defaultVersion;
    const isoAsset = data.assets && data.assets.find(a => a.name.endsWith('.iso'));
    const shaAsset = data.assets && data.assets.find(a => a.name.endsWith('.sha256'));

    const versionEls = document.querySelectorAll('.dynamic-version');
    versionEls.forEach(el => { el.textContent = tag; });

    if (isoAsset) {
      const downloadBtns = document.querySelectorAll('.dynamic-download-btn');
      downloadBtns.forEach(btn => {
        btn.href = isoAsset.browser_download_url;
      });

      const sizeEls = document.querySelectorAll('.dynamic-iso-size');
      const gibSize = (isoAsset.size / (1024 * 1024 * 1024)).toFixed(2) + ' GiB';
      sizeEls.forEach(el => { el.textContent = gibSize; });

      const filenameEls = document.querySelectorAll('.dynamic-iso-filename');
      filenameEls.forEach(el => { el.textContent = isoAsset.name; });
    }

    if (shaAsset) {
      const shaBtns = document.querySelectorAll('.dynamic-sha-link');
      shaBtns.forEach(btn => { btn.href = shaAsset.browser_download_url; });
    }
  } catch (err) {
    console.log('Using default release info:', err);
  }
}

// Copy to clipboard helper
function initCopyButtons() {
  document.querySelectorAll('.copy-trigger').forEach(button => {
    button.addEventListener('click', () => {
      const targetSelector = button.dataset.target;
      let text = button.dataset.copyText;

      if (!text && targetSelector) {
        const target = document.querySelector(targetSelector);
        if (target) text = target.innerText.trim();
      }

      if (!text) return;

      navigator.clipboard.writeText(text).then(() => {
        const originalHtml = button.innerHTML;
        button.innerHTML = `
          <svg class="w-4 h-4 text-cyan-400 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <span class="text-xs text-cyan-400 ml-1">Copied!</span>
        `;
        setTimeout(() => {
          button.innerHTML = originalHtml;
        }, 2000);
      }).catch(err => {
        console.error('Copy failed: ', err);
      });
    });
  });
}

// Tab switcher for quickstart / test guide
window.switchGuideTab = function(tabId) {
  const tabs = ['qemu-tab', 'usb-tab', 'source-tab'];
  const contents = ['qemu-content', 'usb-content', 'source-content'];

  tabs.forEach((t, i) => {
    const tabEl = document.getElementById(t);
    const contentEl = document.getElementById(contents[i]);
    if (!tabEl || !contentEl) return;

    if (t === tabId) {
      tabEl.className = "px-4 py-2 text-sm font-medium rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all";
      contentEl.classList.remove('hidden');
    } else {
      tabEl.className = "px-4 py-2 text-sm font-medium rounded-lg text-gray-400 hover:text-white bg-transparent transition-all";
      contentEl.classList.add('hidden');
    }
  });
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
