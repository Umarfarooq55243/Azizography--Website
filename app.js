// Typing Animations
document.addEventListener('DOMContentLoaded', function () {
  // Initialize Typed.js animations
  var typed = new Typed('#element', {
    strings: ['Photographer...', 'Videographer...', 'Cinematographer...'],
    typeSpeed: 60,
    backSpeed: 35,
    loop: true
  });

  var typed = new Typed('#text', {

    strings: ['Hi, I’m Faiq Aziz — a professional photographer, videographer, and cinematographer with over 4 years of experience behind the lens. Photography isn’t just a job for me; it’s my passion and my way of telling stories that words can’t express.\n\nOver the years, I’ve had the privilege of capturing everything from street life to wedding moments and aesthetic-themed shoots. I love exploring the beauty in both the ordinary and the extraordinary — whether it\'s the raw emotion of a wedding day or the candid energy of a street scene.\n\nMy goal is simple: to create visuals that feel real, meaningful, and unforgettable. Every project I take on is personal to me, and I put my heart into making sure each shot speaks for itself.\n\nLet’s create something timeless together.'

    ],

    typeSpeed: 0.2,
  });

  // Hamburger menu functionality
  const hamburger = document.querySelector('.hamburger');
  const rightMenu = document.querySelector('.right');

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('open');
      rightMenu.classList.toggle('active');
      console.log('Hamburger clicked'); // For debugging
    });

    // Close menu when clicking a link
    document.querySelectorAll('.right ul li a').forEach(link => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        rightMenu.classList.remove('active');
      });
    });
  } else {
    console.error('Hamburger menu element not found!');
  }

  // My Captures filter functionality
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  // Add click event to filter buttons
  filterButtons.forEach(button => {
    button.addEventListener('click', function () {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));

      // Add active class to clicked button
      this.classList.add('active');

      // Get filter value
      const filterValue = this.getAttribute('data-filter');

      // Show/hide gallery items based on filter
      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});





// Add functionality to ensure equal height of review cards in the same row
function equalizeCardHeights() {
  const grid = document.querySelector('.faiq-reviews-grid');
  if (!grid) return;

  // Reset heights first
  document.querySelectorAll('.faiq-review-card').forEach(card => {
    card.style.height = 'auto';
  });

  // Get computed style for the grid
  const gridStyle = window.getComputedStyle(grid);
  const gridWidth = grid.getBoundingClientRect().width;
  const gap = parseInt(gridStyle.columnGap);

  // Calculate how many cards per row based on current viewport
  let cardsPerRow;
  if (window.innerWidth >= 1200) {
    cardsPerRow = 3;
  } else if (window.innerWidth >= 992) {
    cardsPerRow = 2;
  } else if (window.innerWidth >= 768) {
    cardsPerRow = 2;
  } else {
    cardsPerRow = 1;
  }

  const cards = Array.from(document.querySelectorAll('.faiq-review-card'));

  // Process cards in groups by row
  for (let i = 0; i < cards.length; i += cardsPerRow) {
    const rowCards = cards.slice(i, i + cardsPerRow);
    // Find tallest card in this row
    const maxHeight = Math.max(...rowCards.map(card => card.offsetHeight));
    // Set all cards in this row to the same height
    rowCards.forEach(card => {
      card.style.height = maxHeight + 'px';
    });
  }
}

// Run on load and resize
window.addEventListener('load', equalizeCardHeights);
window.addEventListener('resize', equalizeCardHeights);


document.addEventListener('DOMContentLoaded', () => {
  // Hamburger Menu Functionality
  const hamburger = document.querySelector('.hamburger');
  const navRight = document.querySelector('nav .right');

  if (hamburger && navRight) {
    hamburger.addEventListener('click', () => {
      // Toggle active class on both hamburger and nav menu
      navRight.classList.toggle('menu-active');
      hamburger.classList.toggle('hamburger-active');
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('nav .right ul li a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navRight.classList.remove('menu-active');
        hamburger.classList.remove('hamburger-active');
      });
    });

    // Smooth scrolling for navbar links
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default anchor behavior

        // Get the link text content
        const linkText = link.textContent.toLowerCase().replace(' ', '-');

        // Map link text to corresponding section classes
        const sectionMapping = {
          'home': 'landing-page',
          'about-me': 'about-section',
          'my-captures': 'my-clicks',
          'services': 'services-section',
          'client-reviews': 'faiq-reviews-container'
        };

        // Get the target section
        const targetSectionClass = sectionMapping[linkText];

        if (targetSectionClass) {
          const targetSection = document.querySelector(`.${targetSectionClass}`);

          if (targetSection) {
            // Smooth scroll to the section
            targetSection.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });

    // Contact Me button scroll functionality
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
      contactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const contactSection = document.querySelector('.contact-container');
        if (contactSection) {
          contactSection.scrollIntoView({
            behavior: 'smooth'
          });
          // Close menu if open
          navRight.classList.remove('menu-active');
          hamburger.classList.remove('hamburger-active');
        }
      });
    }
  }
});

// function lightMode() {
//   const btn = document.querySelector('.mode-btn')
//   const body = document.body;
//   body.style.backgroundColor = 'white'

//   if (body.style.backgroundColor === 'white'){
//     btn.textContent = 'Dark Mode'
//   } else{
//     body.style.backgroundColor = 'black';
//     btn.textContent = 'LightMode'
//   }

// }


function lightMode() {
  const btn = document.querySelector('.mode-btn');
  const body = document.body;


  if (body.style.backgroundColor === 'black'){
    body.style.backgroundColor = 'white';
    btn.textContent = 'Dark Mode'
  }else{
    body.style.backgroundColor = 'black';
    btn.textContent = 'Light Mode'
  }
}