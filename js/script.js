const projects = [
  { title: "The Cat's Witch", image: 'images/cats-witch.jpg', url: 'https://www.behance.net/gallery/199805279/The-Cats-Witch', height: '640px' },
  { title: 'Make me laugh, or ...', image: 'images/make-me-laugh.jpg', url: 'https://www.behance.net/gallery/192026725/Make-me-laugh-or-', height: '480px' },
  { title: 'Akhad, the lost city', image: 'images/akhad.jpg', url: 'https://www.behance.net/gallery/192023315/Game-Project-Akhad-the-lost-city', height: '560px' },
  { title: 'Healthy Recipes', image: 'images/healthy-recipes.jpg', url: 'https://www.behance.net/gallery/192026385/Interactive-Book-Healthy-Recipes', height: '440px' },
  { title: 'Interactive Book: Horror Stories', image: 'images/horror-stories.jpg', url: 'https://www.behance.net/gallery/192024227/Interactive-Book-Horror-Stories', height: '620px' },
  { title: 'Funny Jokes', image: 'images/funny-jokes.jpg', url: 'https://www.behance.net/gallery/192023599/Interactive-Book-Funny-Jokes', height: '460px' },
  { title: 'Dinosaurs', image: 'images/dinosaurs.jpg', url: 'https://www.behance.net/gallery/192024157/Interactive-Book-Dinosaurs-Type-Names', height: '420px' },
  { title: 'Animation: Bobby', image: 'images/bobby.jpg', url: 'https://www.behance.net/gallery/192016851/Animation-Project-Bobby', height: '520px' },
  { title: 'Game Project: Elysium', image: 'images/elysium.jpg', url: 'https://www.behance.net/gallery/192023419/Game-Project-Elysium', height: '580px' }
];

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  if (!grid) return;
  let html = '';

  projects.forEach((p, i) => {
    html += `
      <div class="project-card" style="--card-height: ${p.height}; transition-delay: ${i * 100}ms">
        <a href="${p.url}" target="_blank" rel="noopener">
          <img src="${p.image}" alt="${p.title}" loading="${i === 0 ? 'eager' : 'lazy'}">
        </a>
      </div>
    `;
  });

  grid.innerHTML = html;
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });

  document.querySelectorAll('.project-card, .fade-up, .fade-left, .fade-right').forEach(el => {
    observer.observe(el);
  });
}

function setupThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  const html = document.documentElement;
  const stored = localStorage.getItem('theme');

  if (stored) {
    html.setAttribute('data-theme', stored);
  } else {
    html.setAttribute('data-theme', 'light');
  }

  updateToggleText();

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateToggleText();
  });

  function updateToggleText() {
    const current = html.getAttribute('data-theme');
    toggle.textContent = current === 'dark' ? 'LIGHT' : 'DARK';
  }
}

renderProjects();
revealOnScroll();
setupThemeToggle();
