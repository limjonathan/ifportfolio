document.addEventListener('DOMContentLoaded', () => {
  // --- VARIABLES ---
  const header = document.querySelector('header');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const menuToggleBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  
  // Timeline Tabs
  const timelineTabs = document.querySelectorAll('.timeline-tab');
  const timelineWrappers = document.querySelectorAll('.timeline-wrapper');
  
  // Skills Search & Filter
  const skillsSearchInput = document.getElementById('skills-search');
  const skillsCatBtns = document.querySelectorAll('.skills-cat-btn');
  const skillPills = document.querySelectorAll('.skill-pill');
  const skillGroupHeaders = document.querySelectorAll('.skills-category-group');

  // Contact Form
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  // --- THEME MANAGEMENT (LIGHT / DARK) ---
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  
  // Set initial theme
  document.documentElement.setAttribute('data-theme', initialTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // --- HEADER SCROLL EFFECTS ---
  const checkScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Run once in case they started scrolled down

  // --- MOBILE NAVIGATION ---
  const toggleMobileNav = () => {
    const isOpen = mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open');
    
    // Accessibility: toggle aria-expanded
    menuToggleBtn.setAttribute('aria-expanded', !isOpen);
    
    // Toggle menu icon state (hamburger vs close)
    if (!isOpen) {
      menuToggleBtn.innerHTML = `
        <svg viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      `;
    } else {
      menuToggleBtn.innerHTML = `
        <svg viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <line x1="4" y1="6" x2="20" y2="6"></line>
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="18" x2="20" y2="18"></line>
        </svg>
      `;
    }
  };

  menuToggleBtn.addEventListener('click', toggleMobileNav);

  // Close mobile nav on click of any link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        toggleMobileNav();
      }
    });
  });

  // --- INTERACTIVE TIMELINE SWITCHER ---
  timelineTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from tabs
      timelineTabs.forEach(t => t.classList.remove('active'));
      // Add active to current tab
      tab.classList.add('active');
      
      const targetTimeline = tab.getAttribute('data-timeline');
      
      // Hide all wrappers and show target
      timelineWrappers.forEach(wrapper => {
        wrapper.classList.remove('active');
        if (wrapper.id === `timeline-${targetTimeline}`) {
          wrapper.classList.add('active');
        }
      });
    });
  });

  // --- SKILLS SEARCH & FILTER LOGIC ---
  let activeCategory = 'all';
  let searchTerm = '';

  const filterSkills = () => {
    skillPills.forEach(pill => {
      const skillName = pill.getAttribute('data-skill').toLowerCase();
      const skillCat = pill.getAttribute('data-category');
      
      const matchesSearch = skillName.includes(searchTerm);
      const matchesCategory = activeCategory === 'all' || skillCat === activeCategory;

      if (matchesSearch && matchesCategory) {
        pill.style.display = 'inline-flex';
        pill.style.opacity = '1';
        pill.style.transform = 'scale(1)';
      } else {
        pill.style.display = 'none';
        pill.style.opacity = '0';
        pill.style.transform = 'scale(0.9)';
      }
    });

    // Check if whole sections have no visible skills and hide them
    skillGroupHeaders.forEach(group => {
      const visiblePills = group.querySelectorAll('.skill-pill[style*="display: inline-flex"]');
      if (visiblePills.length === 0) {
        group.style.display = 'none';
      } else {
        group.style.display = 'block';
      }
    });
  };

  // Handle Search Input
  skillsSearchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value.toLowerCase().trim();
    filterSkills();
  });

  // Handle Category Button Clicks
  skillsCatBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillsCatBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      activeCategory = btn.getAttribute('data-category');
      filterSkills();
    });
  });

  // --- CONTACT FORM SUBMISSION ---
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      // Clear previous feedbacks
      formFeedback.className = 'form-feedback';
      formFeedback.style.display = 'none';

      // Simple validation
      if (!name || !email || !message) {
        formFeedback.classList.add('error');
        formFeedback.textContent = 'Please fill out all required fields (*).';
        formFeedback.style.display = 'block';
        return;
      }

      // Simulate sending state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-pulse" style="width:18px;height:18px;margin-right:8px;stroke:currentColor;fill:none;stroke-width:2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
        </svg> Sending Secure Message...
      `;

      // Simulate API call
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        formFeedback.classList.add('success');
        formFeedback.textContent = `Thank you, ${name}! Your HIPAA-compliant message has been sent successfully. I will get back to you shortly.`;
        formFeedback.style.display = 'block';
        
        // Reset form fields
        contactForm.reset();
      }, 1500);
    });
  }

  // --- SCROLL ANIMATIONS (Subtle Intersection Observer for reveals) ---
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  // Add styles to CSS on the fly for scrolling reveals if not pre-defined
  const style = document.createElement('style');
  style.textContent = `
    .reveal-item {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal-item.revealed {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  // Observe items
  document.querySelectorAll('section, .license-card, .philosophy-card, .skills-category-group').forEach(item => {
    item.classList.add('reveal-item');
    revealObserver.observe(item);
  });
});
