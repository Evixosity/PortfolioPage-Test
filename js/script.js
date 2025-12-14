const submissions = JSON.parse(localStorage.getItem('submissions')) || [];

const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    
    // save theme preference
    const theme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
  });
}

// load saved theme
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
  }
});

// mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLink = document.getElementById('nav-link');

if (menuToggle && navLink) {
  menuToggle.addEventListener('click', () => {
    navLink.classList.toggle('active');

    const spans = menuToggle.querySelectorAll('span');
    if (navLink.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translateY(10px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
}

// smooths scroll
const links = document.querySelectorAll('a[href^="#"]');

for (let i = 0; i < links.length; i++) {
  links[i].addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    
    if (targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      // close mobile menu if open
      if (navLink) {
        navLink.classList.remove('active');
      }
      
      // reset hamburger menu animation
      if (menuToggle) {
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }

      const navbar = document.getElementById('navbar');
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetPosition = target.offsetTop - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
}

// back to top
const backToTop = document.getElementById('backToTop');

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('active');
    } else {
      backToTop.classList.remove('active');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// proj filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterBtns.length > 0) {
  for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener('click', function() {
      // remove active class from all buttons
      for (let j = 0; j < filterBtns.length; j++) {
        filterBtns[j].classList.remove('active');
      }
      
      // active class to clicked button
      this.classList.add('active');
      
      const filter = this.getAttribute('data-filter');
      
      // filter projects
      for (let k = 0; k < projectCards.length; k++) {
        const category = projectCards[k].getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          projectCards[k].classList.remove('hide');
          projectCards[k].style.animation = 'none';
          projectCards[k].offsetHeight;
          projectCards[k].style.animation = 'fadeInUp 0.5s ease';
        } else {
          projectCards[k].classList.add('hide');
        }
      }
    });
  }
}

// contact form
const contactForm = document.getElementById('contactForm');
const submissionsSection = document.getElementById('submissions');
const submissionsList = document.getElementById('submissionsList');

if (contactForm && submissionsSection && submissionsList) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value,
      timestamp: new Date().toLocaleString()
    };
    
    // add to beginning of submissions array
    submissions.unshift(formData);
    localStorage.setItem('submissions', JSON.stringify(submissions));

    displaySubmissions();
    
    contactForm.reset();
    
    showSuccessMessage();
    
    setTimeout(() => {
      submissionsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 500);
  });

  function displaySubmissions() {
    if (submissions.length > 0) {
      submissionsSection.classList.add('active');
      
      
      submissionsList.innerHTML = '';
      
      // loop through submissions and show
      for (let i = 0; i < submissions.length; i++) {
        const sub = submissions[i];
        
        // create submission item
        const submissionItem = document.createElement('div');
        submissionItem.className = 'submission-item';
        submissionItem.style.animation = 'fadeInUp 0.5s ease ' + (i * 0.1) + 's both';
        
        // create content
        submissionItem.innerHTML = 
          '<p><strong>Name:</strong> ' + sub.name + '</p>' +
          '<p><strong>Email:</strong> ' + sub.email + '</p>' +
          '<p><strong>Subject:</strong> ' + sub.subject + '</p>' +
          '<p><strong>Message:</strong> ' + sub.message + '</p>' +
          '<p><strong>Sent:</strong> ' + sub.timestamp + '</p>';
        
        submissionsList.appendChild(submissionItem);
      }
    }
  }

  function showSuccessMessage() {
    const successMsg = document.createElement('div');
    successMsg.className = 'success-message';
    successMsg.textContent = '✓ Message sent successfully! Thank you for reaching out.';
    successMsg.style.cssText = 
      'position: fixed;' +
      'top: 120px;' +
      'right: 30px;' +
      'background: var(--accent-color);' +
      'color: var(--background-color);' +
      'padding: 20px 30px;' +
      'border-radius: 10px;' +
      'font-weight: 600;' +
      'box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);' +
      'z-index: 9999;' +
      'animation: slideInRight 0.5s ease;';
    
    document.body.appendChild(successMsg);
    
    // remove after 3 seconds
    setTimeout(() => {
      successMsg.style.animation = 'slideOutRight 0.5s ease';
      setTimeout(() => {
        document.body.removeChild(successMsg);
      }, 500);
    }, 3000);
  }
}

// navbar scroll effect 
const navbar = document.getElementById('navbar');

if (navbar) {
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
      navbar.style.boxShadow = 'none';
    } else {
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    }
  });
}

// active navigation link on scroll 
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#nav-link a');

if (sections.length > 0 && navLinks.length > 0) {
  function updateActiveNavLink() {
    const scrollPosition = window.pageYOffset + 150;
    
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        for (let j = 0; j < navLinks.length; j++) {
          navLinks[j].style.color = '';
          if (navLinks[j].getAttribute('href') === '#' + sectionId) {
            navLinks[j].style.color = 'var(--accent-color)';
          }
        }
      }
    }
  }

  window.addEventListener('scroll', updateActiveNavLink);
}

// Mouse tracking Glow effect
// For Project cards
const projectsGrid = document.querySelector('.projects-grid');
if (projectsGrid) {
  projectsGrid.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.project-card');
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    }
  });
}

// For Skill Cards
const skillsGrid = document.querySelector('.skills-grid');
if (skillsGrid) {
  skillsGrid.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.skill-card');
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    }
  });
}

// CSS animations 
const style = document.createElement('style');
style.textContent = 
  '@keyframes fadeInUp {' +
    'from { opacity: 0; transform: translateY(30px); }' +
    'to { opacity: 1; transform: translateY(0); }' +
  '}' +
  '@keyframes slideInRight {' +
    'from { opacity: 0; transform: translateX(100px); }' +
    'to { opacity: 1; transform: translateX(0); }' +
  '}' +
  '@keyframes slideOutRight {' +
    'from { opacity: 1; transform: translateX(0); }' +
    'to { opacity: 0; transform: translateX(100px); }' +
  '}';
document.head.appendChild(style);

// Console Message 
console.log('%c Welcome to Ellie\'s Portfolio! ', 'background: #ffd5af; color: #14071a; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Built with HTML, CSS, and JavaScript ❤️', 'color: #ffd5af; font-size: 14px;');