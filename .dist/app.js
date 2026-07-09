
// Scroll-based section visibility trigger
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const viewportHeight = window.innerHeight;
  
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
  
      if (sectionTop < viewportHeight) {
        section.classList.add('visible');
      }
    });
  });
  