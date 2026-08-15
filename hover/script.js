const hoverBox = document.getElementById('hover-box');

hoverBox.addEventListener('mouseenter', () => {
    hoverBox.classList.add('active');
    hoverBox.style.backgroundImage = "url('https://example.com/image2.jpg')"; // Cambia esta URL por la imagen que quieras al pasar el mouse
});

hoverBox.addEventListener('mouseleave', () => {
    hoverBox.classList.remove('active');
    hoverBox.style.backgroundImage = "url('')"; // Quítale la imagen al salir
});
