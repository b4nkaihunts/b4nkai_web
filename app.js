const buscador = document.getElementById('buscador');

if (buscador) {
    const tarjetas = document.querySelectorAll('.item_busqueda');

    buscador.addEventListener('input', function(evento) {
        const textoBuscado = evento.target.value.toLowerCase();
        
        tarjetas.forEach(function(tarjeta) {
            const contenidoTarjeta = tarjeta.textContent.toLowerCase();
            
            if (contenidoTarjeta.includes(textoBuscado)) {
                tarjeta.style.display = ''; 
            } else {
                tarjeta.style.display = 'none'; 
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const menu = document.querySelector('.menu_lateral');
    const icono = document.querySelector('.menu_icono');

    if (menu && icono) {
        // 1. Alternar (abrir/cerrar) al tocar la pestaña
        icono.addEventListener('click', () => {
            menu.classList.toggle('activo');
        });

        // 2. Cerrar automáticamente si tocas en cualquier otro sitio fuera del menú
        document.addEventListener('click', (evento) => {
            if (!menu.contains(evento.target)) {
                menu.classList.remove('activo');
            }
        });
    }
});
