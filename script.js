emailjs.init("cZOqjLK6dnidMS35h");
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (navToggle && navList) {
        navToggle.addEventListener('click', () => {
            const isOpen = navList.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen);
            navToggle.textContent = isOpen ? '✖' : '☰ Menu';
        });
        document.querySelectorAll('.nav-list a').forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.textContent  = '☰ Menu';
            });
        });
    }

    const themebtn = document.getElementById('button-btn');
    const storage = 'themePreference';

    if (themebtn) {
        const applyTheme = (isDark) => {
            document.body.classList.toggle('dark-mode', isDark);
            themebtn.textContent = isDark ? "Mode Clair ☀️" : "Mode Sombre 🌙";
            localStorage.setItem(storage, isDark ? 'dark' : 'light');
        };

        const savedTheme = localStorage.getItem(storage);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(savedTheme === 'dark' || (savedTheme === null && prefersDark));

        themebtn.addEventListener('click', () => {
            const isNowDark = !document.body.classList.contains('dark-mode');
            applyTheme(isNowDark);
        });
    }
});

anime({
  targets: '.cart-competances',
  translateY: [50, 0],
  opacity: [0, 1],
  delay: anime.stagger(150),
  easing: 'easeOutExpo',
  duration: 1200
});

const timeline = anime.timeline({
  easing: 'easeOutExpo',
  duration: 1000
});

timeline
.add({
  targets: '.princ',
  translateX: [-100, 0],
  opacity: [0, 1]
})
.add({
  targets: '.bjr img',
  scale: [0.5, 1],
  opacity: [0, 1],
}, '-=600')
.add({
  targets: '.lien-projet a',
  translateY: [20, 0],
  opacity: [0, 1],
  delay: anime.stagger(200)
}, '-=400');

const btn = document.querySelector('#button-btn');

btn.addEventListener('mouseenter', () => {
  anime({
    targets: btn,
    scale: 1.1,
    duration: 300,
    easing: 'easeOutSine'
  });
});

btn.addEventListener('mouseleave', () => {
  anime({
    targets: btn,
    scale: 1.0,
    duration: 300,
    easing: 'easeOutSine'
  });
});

const contactSection = document.querySelector('.contact');
const resetContactElements = () => {
  anime({
    targets: ['.infos-contact', '.form h3', '.form-group', '.form button'],
    opacity: 0,
    translateX: 0,
    scale: 1,
    duration: 0
  });
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      anime.timeline({
        easing: 'easeOutExpo',
        duration: 800
      })
      .add({
        targets: '.infos-contact',
        translateX: [-100, 0],
        opacity: [0, 1],
      })
      .add({
        targets: '.form h3',
        translateY: [-20, 0],
        opacity: [0, 1]
      }, '-=500')
      .add({
        targets: '.form-group',
        translateX: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(100)
      }, '-=400')
      .add({
        targets: '.form button',
        scale: [0.8, 1],
        opacity: [0, 1]
      }, '-=300');
    } else {
      resetContactElements();
    }
  });
}, { threshold: 0.2 });

if (contactSection) {
  observer.observe(contactSection);
}

const createScrollReveal = (sectionSelector, itemSelector, direction = 1) => {
    const section = document.querySelector(sectionSelector);
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: itemSelector,
                    translateX: [50 * direction, 0],
                    opacity: [0, 1],
                    delay: anime.stagger(100),
                    easing: 'easeOutExpo',
                    duration: 1000
                });
            } else {
                anime({
                    targets: itemSelector,
                    opacity: 0,
                    translateX: 50 * direction,
                    duration: 0
                });
            }
        });
    }, { threshold: 0.15 });

    if (section) observer.observe(section);
};

createScrollReveal('.competances', '.cart-competances', -1);
createScrollReveal('.portfolio', '.cart-projet', 1);

const observerArticles = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            anime({
                targets: '.cart-article',
                translateY: [30, 0],
                opacity: [0, 1],
                delay: anime.stagger(150),
                easing: 'easeOutQuad'
            });
        } else {
            anime({ targets: '.cart-article', opacity: 0, translateY: 30, duration: 0 });
        }
    });
}, { threshold: 0.1 });

const articleSection = document.querySelector('.article');
if (articleSection) observerArticles.observe(articleSection);


document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const responseDiv = document.getElementById('form-response');
    
    // On indique que l'envoi est en cours
    responseDiv.style.display = "block";
    responseDiv.style.backgroundColor = "#e1f5fe";
    responseDiv.innerHTML = "Envoi en cours...";

    emailjs.sendForm('service_44gfeim', 'template_7auufnp', this)
    .then(function() {
        // Style Succès
        responseDiv.style.backgroundColor = "#d4edda";
        responseDiv.style.color = "#155724";
        responseDiv.innerHTML = "✅ Succès ! Votre message a bien été envoyé à Kevin.";
        
        // On vide le formulaire
        document.getElementById('contact-form').reset();

        // On cache le message après 5 secondes
        setTimeout(() => { responseDiv.style.display = "none"; }, 5000);
        
    }, function(error) {
        // Style Erreur
        responseDiv.style.backgroundColor = "#f8d7da";
        responseDiv.style.color = "#721c24";
        responseDiv.innerHTML = "❌ Erreur lors de l'envoi. Veuillez réessayer.";
    });
});