const projects = [
  {
    title: 'The Cat\'s Witch',
    category: 'Ilustración · Digital Art',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c23480199805279.66579b95878aa.jpg',
    url: 'https://www.behance.net/gallery/199805279/The-Cats-Witch'
  },
  {
    title: 'Make me laugh, or ...',
    category: 'Game Art · Ilustración',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/428c66192026725.65d535e60482b.jpg',
    url: 'https://www.behance.net/gallery/192026725/Make-me-laugh-or-'
  },
  {
    title: 'Akhad, the lost city',
    category: 'Concept Art · Game Art',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b17f0a192023315.66578449e958b.jpg',
    url: 'https://www.behance.net/gallery/192023315/Game-Project-Akhad-the-lost-city'
  },
  {
    title: 'Interactive Book: Healthy Recipes',
    category: 'Diseño editorial · Ilustración',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d986ca192026385.665511c8e89ef.jpg',
    url: 'https://www.behance.net/gallery/192026385/Interactive-Book-Healthy-Recipes'
  },
  {
    title: 'Interactive Book: Horror Stories',
    category: 'Ilustración · Diseño editorial',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f91b66192024227.665500c5c85e7.jpg',
    url: 'https://www.behance.net/gallery/192024227/Interactive-Book-Horror-Stories'
  },
  {
    title: 'Interactive Book: Funny Jokes',
    category: 'Ilustración · Diseño infantil',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4ae9a6192023599.6654d96dcf11e.jpg',
    url: 'https://www.behance.net/gallery/192023599/Interactive-Book-Funny-Jokes'
  },
  {
    title: 'Interactive Book: Dinosaurs',
    category: 'Ilustración · Diseño infantil',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6c6fa1192024157.66549f86407cf.jpg',
    url: 'https://www.behance.net/gallery/192024157/Interactive-Book-Dinosaurs-Type-Names'
  },
  {
    title: 'Animation Project: Bobby',
    category: 'Animación 2D · Concept Art',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4e402e192016851.6657296cd200f.jpg',
    url: 'https://www.behance.net/gallery/192016851/Animation-Project-Bobby'
  },
  {
    title: 'Game Project: Elysium',
    category: 'Concept Art · Fantasía',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8aedd8192023315.66562c9c76b8b.jpg',
    url: 'https://www.behance.net/gallery/192023419/Game-Project-Elysium'
  }
];

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  grid.innerHTML = projects.map((p, i) => `
    <div class="project-card" style="transition-delay: ${i * 80}ms">
      <a href="${p.url}" target="_blank" rel="noopener">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="project-overlay">
          <h3>${p.title}</h3>
          <span>${p.category}</span>
        </div>
      </a>
    </div>
  `).join('');
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .1 });

  document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
  });
}

function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
    });
  });

  window.addEventListener('scroll', () => {
    const cur = window.scrollY;
    if (cur > lastScroll && cur > 100) {
      nav.classList.add('hidden');
    } else {
      nav.classList.remove('hidden');
    }
    lastScroll = cur;
  });
}

function initCursor() {
  const cursor = document.getElementById('cursor');

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}

renderProjects();
revealOnScroll();
initNav();
initCursor();
