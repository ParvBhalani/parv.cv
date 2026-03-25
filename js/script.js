// Data Object
console.log('Script loaded successfully');
const data = {
  name: 'Parv Bhalani',
  title: 'Full Stack Developer',
  location: 'Vadodara, Gujarat',
  email: 'bhalaniparv12@gmail.com',
  about: "I'm a Full Stack Developer passionate about building clean, efficient, and scalable web applications. I love turning ideas into real products using modern technologies.",
  skills: {
    frontend: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js'],
    backend: ['Node.js', 'Express.js', 'Python (APIs - basics)'],
    languages: ['C++', 'Java', 'Data Structures & Algorithms (DSA)'],
    infra: ['MongoDB', 'AWS (EC2, S3)', 'Vercel', 'Git', 'Postman'],
    ai: ['Python (AI/ML)', 'JavaScript (AI APIs)', 'AI API Integration', 'OpenAI API', 'Google Gemini API']
  },
  experiences: [],
  projects: [],
  resume: 'assets/Resume.pdf',
  github: 'https://github.com/ParvBhalani',
  emailLink: 'mailto:bhalaniparv12@gmail.com',
  linkedin: 'https://www.linkedin.com/in/parv-bhalani-487b54278/',
  dob: '7/12/2004',
  leetcode: '',
  codechef: '',
  neetcode: ''
}

console.log('Script loaded, data:', data);

function populateContent() {
  console.log('populateContent called');
  try {
    // Basic Info
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('name', data.name);
    setText('title', data.title);
    setText('location', data.location);
    setText('email', data.email);
    setText('dob', data.dob);
    setText('aboutText', data.about);
    setText('meta', 'Parul University');

    // Skills
    const renderSkills = (id, skills) => {
      console.log(`Rendering skills for ${id}:`, skills);
      const el = document.getElementById(id);
      if (!el) {
        console.log(`Element with id ${id} not found`);
        return;
      }
      el.innerHTML = '';
      skills.forEach(skill => {
        const chip = document.createElement('div');
        chip.className = 'chip';
        chip.textContent = skill;
        el.appendChild(chip);
      });
      console.log(`Rendered ${skills.length} skills for ${id}`);
    };

    renderSkills('skillsFrontend', data.skills.frontend);
    renderSkills('skillsBackend', data.skills.backend);
    renderSkills('skillsLang', data.skills.languages);
    renderSkills('skillsInfra', data.skills.infra);
    renderSkills('skillsAI', data.skills.ai);

    // Experience
    const expList = document.getElementById('experienceList');
    if (expList) {
      expList.innerHTML = '';
      data.experiences.forEach(exp => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <h3>${exp.title}</h3>
          <p class="meta">${exp.period}</p>
          <p>${exp.desc}</p>
        `;
        expList.appendChild(card);
      });
    }

    // Projects
    const projList = document.getElementById('projectsList');
    if (projList) {
      projList.innerHTML = '';
      data.projects.forEach(proj => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <h3>${proj.title}</h3>
          <p class="meta">${proj.tech}</p>
          <p>${proj.desc}</p>
          ${proj.link ? `<a href="${proj.link}" target="_blank" rel="noopener" class="btn ghost">View Code <i class="fab fa-github"></i></a>` : ''}
        `;
        projList.appendChild(card);
      });
    }

    // Links
    const setLink = (id, url) => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    };

    // Hero contact (phone) - from data
    const heroContact = document.getElementById('heroContact');
    if (heroContact) {
      heroContact.href = 'tel:' + data.phone.replace(/\s/g, '');
      const heroPhone = document.getElementById('heroPhone');
      if (heroPhone) heroPhone.textContent = data.phone;
    }

    setLink('githubLink', data.github);
    setLink('leetcodeLink', data.leetcode);
    setLink('codechefLink', data.codechef);
    setLink('neetcodeLink', data.neetcode);
    setLink('linkedinLink', data.linkedin);
    setLink('emailBtn', data.emailLink);

    // Contact Button - show form or open email
    const contactBtn = document.getElementById('contactBtn');
    const helloForm = document.getElementById('helloForm');
    if (contactBtn && helloForm) {
      contactBtn.addEventListener('click', () => {
        const isHidden = helloForm.style.display === 'none';
        helloForm.style.display = isHidden ? 'flex' : 'none';
        if (isHidden) {
          document.getElementById('helloName')?.focus();
        }
      });
    }

  } catch (error) {
    console.error('Error populating content:', error);
  }
}

document.addEventListener('DOMContentLoaded', populateContent);

// Also try to run immediately in case DOM is already loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', populateContent);
} else {
  populateContent();
}

// Background Animation (Constellation Effect)
function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.size = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.fillStyle = 'rgba(0, 243, 255, 0.3)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const initParticles = () => {
    particles = [];
    const count = Math.min(Math.floor(window.innerWidth / 15), 100); // Responsive count
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  };

  const animate = () => {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, index) => {
      p.update();
      p.draw();

      // Draw connections
      for (let j = index + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.strokeStyle = `rgba(0, 243, 255, ${0.1 - dist / 1500})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animate);
  };

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  resize();
  initParticles();
  animate();
}

// Mobile Menu
function initMobileMenu() {
  const menuToggle = document.getElementById('mobile-menu');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuToggle.classList.toggle('active'); // Add animation to bars later if wanted
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
      });
    });
  }
}

// Intersection Observer for Fade-in Animations
function initObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

// Hello Form - sends to API, triggers WhatsApp notification
function initHelloForm() {
  const form = document.getElementById('helloForm');
  const feedback = document.getElementById('helloFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('helloName')?.value?.trim() || 'Anonymous';
    const message = document.getElementById('helloMessage')?.value?.trim() || 'hello';

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    feedback.style.display = 'none';

    try {
      const apiUrl = (window.location.origin || '') + '/api/hello';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message })
      });
      let data;
      try {
        data = await res.json();
      } catch (_) {
        throw new Error('Invalid API response');
      }

      feedback.style.display = 'block';
      feedback.className = 'hello-feedback ' + (data.success ? 'success' : 'error');
      feedback.textContent = data.success ? 'Thanks for saying hello! 👋' : (data.error || 'Failed. Check console.');
      if (data.success) {
        form.reset();
        form.style.display = 'none';
      }
    } catch (err) {
      console.error('Say Hello error:', err);
      feedback.style.display = 'block';
      feedback.className = 'hello-feedback error';
      feedback.textContent = 'Error: ' + (err.message || 'Check Vercel deploy & env vars.');
    }
    btn.disabled = false;
    btn.innerHTML = originalText;
  });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
  populateContent();
  initCanvas();
  initMobileMenu();
  initObserver();
  initHelloForm();
});
