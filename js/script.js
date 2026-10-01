const toggle = document.querySelector('.menu_toggle');
const menuList = document.getElementById('menuList');

toggle.addEventListener('click', () => {
    const isOpen = menuList.classList.toggle('show');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
});




const scrolly = document.querySelector('#scrolly');
const scrollyImg = document.querySelector('.scrolly__img');
const scrollySteps = document.querySelectorAll('.scrolly__step');

if (scrolly && scrollyImg && scrollySteps.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          scrollyImg.classList.add('active');
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(scrolly);

  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const step = entry.target;
        if (entry.isIntersecting) {
          step.classList.add('active');
          const index = step.dataset.step || 0;
          const scale = 1 + index * 0.05;
          const rotate = index * 3;
          scrollyImg.style.transform = `translateY(0) scale(${scale}) rotate(${rotate}deg)`;
        } else {
          step.classList.remove('active');
        }
      });
    },
    {
      threshold: 0.6,
      rootMargin: '-10% 0px -10% 0px',
    }
  );

  scrollySteps.forEach((step) => stepObserver.observe(step));
}
