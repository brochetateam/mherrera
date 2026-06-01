const projectRows = [
  { type: 'full', title: 'The Cat\'s Witch', image: 'images/cats-witch.jpg', url: 'https://www.behance.net/gallery/199805279/The-Cats-Witch' },
  { type: 'triple', items: [
    { title: 'Make me laugh, or ...', image: 'images/make-me-laugh.jpg', url: 'https://www.behance.net/gallery/192026725/Make-me-laugh-or-' },
    { title: 'Akhad, the lost city', image: 'images/akhad.jpg', url: 'https://www.behance.net/gallery/192023315/Game-Project-Akhad-the-lost-city' },
    { title: 'Healthy Recipes', image: 'images/healthy-recipes.jpg', url: 'https://www.behance.net/gallery/192026385/Interactive-Book-Healthy-Recipes' }
  ]},
  { type: 'full', title: 'Interactive Book: Horror Stories', image: 'images/horror-stories.jpg', url: 'https://www.behance.net/gallery/192024227/Interactive-Book-Horror-Stories' },
  { type: 'triple', items: [
    { title: 'Funny Jokes', image: 'images/funny-jokes.jpg', url: 'https://www.behance.net/gallery/192023599/Interactive-Book-Funny-Jokes' },
    { title: 'Dinosaurs', image: 'images/dinosaurs.jpg', url: 'https://www.behance.net/gallery/192024157/Interactive-Book-Dinosaurs-Type-Names' },
    { title: 'Animation: Bobby', image: 'images/bobby.jpg', url: 'https://www.behance.net/gallery/192016851/Animation-Project-Bobby' }
  ]},
  { type: 'full', title: 'Game Project: Elysium', image: 'images/elysium.jpg', url: 'https://www.behance.net/gallery/192023419/Game-Project-Elysium' }
];

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  let html = '';
  let delay = 0;

  projectRows.forEach(row => {
    if (row.type === 'full') {
      html += `
        <div class="project-card" style="transition-delay: ${delay}ms">
          <a href="${row.url}" target="_blank" rel="noopener">
            <img src="${row.image}" alt="${row.title}" loading="lazy">
          </a>
        </div>
      `;
      delay += 120;
    } else if (row.type === 'triple') {
      html += `<div class="project-row">`;
      row.items.forEach(item => {
        html += `
          <div class="project-card" style="transition-delay: ${delay}ms">
            <a href="${item.url}" target="_blank" rel="noopener">
              <img src="${item.image}" alt="${item.title}" loading="lazy">
            </a>
          </div>
        `;
        delay += 80;
      });
      html += `</div>`;
    }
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

  document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
  });
}

renderProjects();
revealOnScroll();
