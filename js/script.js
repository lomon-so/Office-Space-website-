function userScroll() {
    const navbar = document.querySelector('.navbar');
    const toTopBtn = document.getElementById('to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('bg-light');
            navbar.classList.add('navbar-sticky');
            toTopBtn.classList.add('show');
        } else {
            navbar.classList.remove('bg-light');
            navbar.classList.remove('navbar-sticky')
            toTopBtn.classList.remove('show');
        }
    });
}


// SCROLL TO TOP
function scrollToTop() {
    document.documentElement.scrollTop = 0; 
    document.body.scrollTop = 0; 
}


// Counter
function incrementStats() {
  const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {

    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / 100; // Slower speed 

        if (count < target) {
        counter.innerText = Math.ceil(count + increment)
        setTimeout(updateCount, 10); // Delay 
        } else {
        counter.innerText = target; 
        }
    };

    updateCount();
    });  
}


// Event Listeners    
document.getElementById('year').textContent = new Date().getFullYear(); // Dynamic Year Display
document.getElementById('to-top').addEventListener('click', scrollToTop);
document.addEventListener('DOMContentLoaded', userScroll);
document.addEventListener('DOMContentLoaded', incrementStats);