fetch('/api/productos')
    .then(res => res.json())
    .then(data => {
        const contenedor = document.getElementById('productos');

        data.forEach(p => {
            const div = document.createElement('div');
            div.innerHTML = `
                <h3>${p.nombre}</h3>
                <p>Precio: ${p.precio}</p>
                <button onclick="agregarCarrito(${p.id})">Agregar</button>
            `;
            contenedor.appendChild(div);
        });
    });

function agregarCarrito(id) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.push(id);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert('Producto agregado');
}