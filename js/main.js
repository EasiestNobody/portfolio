// ===== Main / Utilities =====
(function() {
  // Smooth scroll for any anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Add hover parallax effect to project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Tag hover micro-animation
  document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
      tag.style.transform = 'translateY(-2px) scale(1.03)';
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.transform = '';
    });
  });

  // Gallery items subtle tilt
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const tiltX = (y - 0.5) * 8;
      const tiltY = (x - 0.5) * -8;
      item.style.transform = `perspective(400px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });

  // Expand / Collapse Projects
  const expandBtn = document.getElementById('expandProjectsBtn');
  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      const hiddenProjects = document.querySelectorAll('.hidden-project');
      const isExpanded = expandBtn.classList.contains('expanded');
      
      if (!isExpanded) {
        hiddenProjects.forEach(project => {
          project.style.display = 'block';
          // Trigger reflow for transition if there are animate classes
          setTimeout(() => {
            project.style.opacity = '1';
            project.style.transform = 'translateY(0)';
          }, 10);
        });
        expandBtn.innerHTML = 'Show Less Projects <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left:5px;"><polyline points="18 15 12 9 6 15"></polyline></svg>';
        expandBtn.classList.add('expanded');
      } else {
        hiddenProjects.forEach(project => {
          project.style.display = 'none';
        });
        expandBtn.innerHTML = 'Expand All Projects <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left:5px;"><polyline points="6 9 12 15 18 9"></polyline></svg>';
        expandBtn.classList.remove('expanded');
        
        // Scroll back up to the projects section
        const target = document.getElementById('projects');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  // Lightbox functionality for gallery
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightboxModal && lightboxImg && lightboxClose) {
    document.querySelectorAll('.gallery-item img, .profile-photo').forEach(img => {
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => {
        lightboxModal.classList.add('show');
        lightboxImg.src = img.src;
      });
    });

    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('show');
    });

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('show');
      }
    });
  }

  // Console signature
  console.log(
    '%c👋 Hey! You found my portfolio code!',
    'color: #111; font-size: 16px; font-weight: bold;'
  );
  console.log(
    '%cBuilt by Clark Derick Tablac',
    'color: #666; font-size: 12px;'
  );
})();
