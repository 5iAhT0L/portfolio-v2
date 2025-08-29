/*!
* Start Bootstrap - Resume v7.0.6 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const sideNav = document.body.querySelector('#sideNav');
    if (sideNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#sideNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});

  window.addEventListener('load', () => {
    const content = document.querySelector('.fade-up');
    content.classList.add('visible');
  });

  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const allContents = document.querySelectorAll('.accordion-content');

      allContents.forEach(c => {
        if (c !== content) {
          c.classList.remove('open');
        }
      });

      content.classList.toggle('open');
    });
  });



  const sentences = [
    'System.out.println("Hello!");',
    'System.out.println("こんにちは！");',
    'System.out.println("Bonjour !");',
    'System.out.println("你好！");',
    'System.out.println("안녕하세요!");',
    'System.out.println("Привет!");',
    'System.out.println("Olá!");',
    'System.out.println("Hola!");',
    'System.out.println("Merhaba!");',
    'System.out.println("Hej!");',
    'System.out.println("مرحبًا!");',
  ];

  const typingText = document.getElementById('typingText');
  let sentenceIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = sentences[sentenceIndex];
    const visibleText = current.substring(0, charIndex);

    typingText.textContent = visibleText;

    if (!isDeleting && charIndex < current.length) {
      charIndex++;
      setTimeout(type, 100); // Typing speed
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(type, 50); // Backspace speed
    } else {
      if (!isDeleting) {
        isDeleting = true;
        setTimeout(type, 1000); // Pause before deleting
      } else {
        isDeleting = false;
        sentenceIndex = (sentenceIndex + 1) % sentences.length;
        setTimeout(type, 500); // Pause before typing next
      }
    }
  }

  // Start animation
  type();


  
  document.getElementById("darkModeToggle").addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

    const toggle = document.getElementById('darkModeToggle');
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
  });

