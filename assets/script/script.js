document.addEventListener('DOMContentLoaded', () => {
    console.log("Web del VRC cargada.");
    
    // Forzamos el inicio del carrusel
    const el = document.querySelector('#vrcCarousel');
    const carousel = new bootstrap.Carousel(el, {
        interval: 3500,
        ride: 'carousel'
    });
});