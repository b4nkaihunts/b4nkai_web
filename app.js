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