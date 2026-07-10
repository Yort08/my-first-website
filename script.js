/* ==========================================================================
   TAURUS BIKE WEB - INTERACTIVE SCRIPT
   Logic: Theme Toggle, Custom Timeline Data, Interactive Filters & Modal
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  /* --- 1. Theme Toggle System --- */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  // Retrieve saved theme preference, default to dark
  const savedTheme = localStorage.getItem('taurus-theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Smooth transition toggle
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('taurus-theme', newTheme);
  });
  /* --- 2. Mobile Navigation Menu --- */
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
  // Close mobile menu when clicking a link
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
  /* --- 3. Interactive Timeline Data & Logic --- */
  const timelineData = {
    "1908": {
      year: "1908",
      title: "The Foundation & Forge",
      text: "The first Taurus workshop is opened in Milan, Italy, handcrafting custom steel bicycles for daily riders and long-distance tourers. Frame joints are carefully shaped by hand to ensure structural stress is distributed evenly across tubes.",
      location: "Milan, Italy"
    },
    "1935": {
      year: "1935",
      title: "The Racing Era",
      text: "Taurus enters the competitive professional racing circuit. Master framers design lighter tubing with shorter, race-ready geometry. The brand secures multiple podium finishes, establishing steel frame performance credibility.",
      location: "Varese, Italy"
    },
    "1972": {
      year: "1972",
      title: "Chromoly Breakthrough",
      text: "Introduction of high-tensile double-butted chromoly steel tubes. Joint-lug brazing techniques are refined using silver alloys at lower temperatures, preserving metal memory and reducing frame weight significantly.",
      location: "Turin, Italy"
    },
    "2005": {
      year: "2005",
      title: "Modern Classic Fusion",
      text: "Taurus merges classic vintage frame profiles with high-tech component groupings. Celebrating the timelessness of steel while answering the demand for high-end modern performance wheels and drivetrains.",
      location: "Milan Atelier"
    },
    "2026": {
      year: "Present",
      title: "The E-Heritage Electrified",
      text: "The Atelier unveils the E-Heritage series, seamlessly concealing lithium battery cells and lightweight hub motors inside classically proportioned, lugged chromoly steel frames.",
      location: "Global Digital Exhibition"
    }
  };
  const timelineNodes = document.querySelectorAll('.timeline-node');
  const progressFill = document.querySelector('.timeline-progress-fill');
  const detailYear = document.getElementById('timeline-detail-year');
  const detailTitle = document.getElementById('timeline-detail-title');
  const detailText = document.getElementById('timeline-detail-text');
  const detailLocation = document.getElementById('timeline-detail-location');
  function updateTimelineProgress() {
    const activeIndex = Array.from(timelineNodes).findIndex(node => node.classList.contains('active'));
    const totalNodes = timelineNodes.length;
    const progressPercent = (activeIndex / (totalNodes - 1)) * 100;
    progressFill.style.height = `${progressPercent}%`;
  }
  function updateTimelineContent(era) {
    const data = timelineData[era];
    if (!data) return;
    // Fade out transition animation
    const contentWrapper = document.querySelector('.timeline-content-wrapper');
    contentWrapper.style.opacity = 0;
    contentWrapper.style.transform = 'translateY(10px)';
    contentWrapper.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      detailYear.textContent = data.year;
      detailTitle.textContent = data.title;
      detailText.textContent = data.text;
      detailLocation.textContent = `Location: ${data.location}`;
      
      // Fade back in
      contentWrapper.style.opacity = 1;
      contentWrapper.style.transform = 'translateY(0)';
    }, 300);
  }
  timelineNodes.forEach(node => {
    node.addEventListener('click', () => {
      // Set active state
      timelineNodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      const era = node.getAttribute('data-era');
      updateTimelineContent(era);
      updateTimelineProgress();
    });
  });
  // Initial Progress Bar setup
  updateTimelineProgress();
  /* --- 4. Interactive Gallery Filtering --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active filter styling
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
  /* --- 5. Interactive Museum Modal System --- */
  const museumModal = document.getElementById('museum-modal');
  const modalCloseBtn = document.querySelector('.modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalExhibitNo = document.getElementById('modal-exhibit-no');
  const modalTitle = document.getElementById('modal-title');
  const modalEra = document.getElementById('modal-era');
  const modalDesc = document.getElementById('modal-desc');
  
  const modalSpecTubing = document.getElementById('modal-spec-tubing');
  const modalSpecLugs = document.getElementById('modal-spec-lugs');
  const modalSpecStatus = document.getElementById('modal-spec-status');
  // Archive details log object
  const archiveDetails = {
    "101": {
      imgSrc: "assets/bike-1908.jpg",
      exhibitNo: "EXHIBIT-101",
      title: "1908 Classic Roadster",
      era: "Vintage Era",
      desc: "This flagship model represents the start of Taurus's devotion to structural perfection. Built using hand-carved steel lugs and thick-walled steel tubing, it was designed to withstand the unpaved paths of the early 1900s. Featuring beautiful hand-detailed red coachlines on glossy black enamel paint, a premium Brooks leather spring saddle, and integrated steel rod-brakes.",
      specTubing: "Columbus double-butted carbon steel",
      specLugs: "Hand-Carved Reinforced Lugs",
      specStatus: "Fully Restored, Operating Grade"
    },
    "102": {
      imgSrc: "assets/bike-1935.jpg",
      exhibitNo: "EXHIBIT-102",
      title: "1935 Corsa Racing",
      era: "Vintage Era",
      desc: "Purpose-built for road races, the 1935 Corsa has a shorter wheelbase and aggressive fork rake for rapid handling. Crafted from thinner, custom-drawn steel tubing, it features vintage drop bars, center-pull caliper mounts, and custom-brazed metal parts. It represents the height of pre-war European cycling competition.",
      specTubing: "Thin-Walled Columbus Steel",
      specLugs: "Lightweight Cast Steel Lugs",
      specStatus: "Restored to 1935 Race Specs"
    },
    "103": {
      imgSrc: "assets/bike-1972.jpg",
      exhibitNo: "EXHIBIT-103",
      title: "1972 Condor Track",
      era: "Classic Era",
      desc: "Crafted specifically for the indoor wooden velodromes, the Condor Track is a masterclass in minimalism. With no brakes and a fixed gear drivetrain, this build highlights tight tolerances and Columbus double-butted track tubing. Featuring a custom high-temp silver braze and a high bottom bracket shell for banking clearances.",
      specTubing: "Columbus SL Track Tubing",
      specLugs: "High-Polished Nervex Lugs",
      specStatus: "Original Condition, Vault C-4"
    },
    "104": {
      imgSrc: "assets/bike-modern.jpg",
      exhibitNo: "EXHIBIT-104",
      title: "Taurus E-Legacy",
      era: "Modern Heritage",
      desc: "The E-Legacy bridges our century-old frame-making pedigree with 21st-century micro-mobility. It hides an ultra-slim 250W battery pack inside the classic down tube, while keeping the classic slender profile, fine lugs, and chrome-plated stays. Leather accents and a hand-stitched frame bag complement this sleek hybrid machine.",
      specTubing: "Niobium Steel / Alloy Matrix",
      specLugs: "CNC-Milled Custom Lugs",
      specStatus: "Active Production Series"
    }
  };
  function openModal(id) {
    const details = archiveDetails[id];
    if (!details) return;
    modalImg.src = details.imgSrc;
    modalImg.alt = details.title;
    modalExhibitNo.textContent = details.exhibitNo;
    modalTitle.textContent = details.title;
    modalEra.textContent = details.era;
    modalDesc.textContent = details.desc;
    modalSpecTubing.textContent = details.specTubing;
    modalSpecLugs.textContent = details.specLugs;
    modalSpecStatus.textContent = details.specStatus;
    museumModal.classList.add('active');
    museumModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  }
  function closeModal() {
    museumModal.classList.remove('active');
    museumModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const itemId = item.getAttribute('data-id');
      openModal(itemId);
    });
  });
  modalCloseBtn.addEventListener('click', closeModal);
  // Close modal when clicking outside content
  museumModal.addEventListener('click', (e) => {
    if (e.target === museumModal) {
      closeModal();
    }
  });
  // Escape key support to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && museumModal.classList.contains('active')) {
      closeModal();
    }
  });
  /* --- 6. Scroll Fade-in Observer --- */
  const scrollElements = document.querySelectorAll('.origin-section, .timeline-section, .atelier-section, .gallery-section, .atelier-card, .gallery-item');
  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        elementObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });
  scrollElements.forEach(element => {
    element.classList.add('fade-in-section');
    elementObserver.observe(element);
  });
  /* --- 7. Nav Active Link Highlight on Scroll --- */
  const sections = document.querySelectorAll('section');
  const navLinksList = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });
    navLinksList.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });
});