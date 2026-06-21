import barba from '@barba/core';

barba.init({
    // ...
});
window.addEventListener('scroll', function() {
    const parallaxElements = document.querySelectorAll('.first_floor_pro');
    parallaxElements.forEach(element => {
        const scrollPosition = window.pageYOffset;
        const speed = element.dataset.speed || 0.5; // Get speed from data-speed attribute or default
        element.classList.add("animate__fadeInRight")
    });
});
// window.addEventListener('scroll', function() {
//     const parallaxElements = document.querySelectorAll('.day_deal');
//     parallaxElements.forEach(element => {
//         const scrollPosition = window.pageYOffset;
//         const speed = element.dataset.speed || 1; // Get speed from data-speed attribute or default
//         element.classList.add("animate__flipInY")
//     });
// });
window.addEventListener('scroll', function() {
    const parallaxElements = document.querySelectorAll('.products_firts_floor');
    parallaxElements.forEach(element => {
        const scrollPosition = window.pageYOffset;
        const speed = element.dataset.speed || 1; // Get speed from data-speed attribute or default
        element.classList.add("animate__bounceInRight")
    });
});
window.addEventListener('scroll', function() {
    const parallaxElements = document.querySelectorAll('.second_floor_pro')[0];
    parallaxElements.forEach(element => {
        const scrollPosition = window.pageYOffset;
        const speed = element.dataset.speed || 1; // Get speed from data-speed attribute or default
        element.classList.add("animate__bounceInRight")
    });
});