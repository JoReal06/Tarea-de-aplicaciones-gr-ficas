const greetBtn = document.getElementById('greetBtn');

if (greetBtn) {
    greetBtn.addEventListener('click', () => {
        alert('Hola, soy [Tu Nombre] y este es mi sitio web');
    });
}