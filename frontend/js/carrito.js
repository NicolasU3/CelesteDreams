let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function renderCarrito() {
    const contenedor = document.getElementById('carrito');
    contenedor.innerHTML = '';

    let total = 0;

    carrito.forEach((p, index) => {
        total += p.precio * p.cantidad;

        const div = document.createElement('div');
        div.classList.add('producto-carrito');

        div.innerHTML = `
            <img src="/uploads/${p.imagen}" width="100">
            <h3>${p.nombre}</h3>
            <p>$${p.precio}</p>

            <div class="controles">
                <button onclick="disminuir(${index})">➖</button>
                <span>${p.cantidad}</span>
                <button onclick="aumentar(${index})">➕</button>
            </div>

            <button class="eliminar" onclick="eliminar(${index})">❌</button>
        `;

        contenedor.appendChild(div);
    });

    document.getElementById('total').innerText = "Total: $" + total;
}

// Aumentar
function aumentar(index) {
    carrito[index].cantidad++;
    actualizar();
}

// Disminuir
function disminuir(index) {
    if (carrito[index].cantidad > 1) {
        carrito[index].cantidad--;
    } else {
        carrito.splice(index, 1);
    }
    actualizar();
}

// Eliminar
function eliminar(index) {
    carrito.splice(index, 1);
    actualizar();
}

// Vaciar
function vaciarCarrito() {
    carrito = [];
    actualizar();
}

// Guardar y renderizar
function actualizar() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    renderCarrito();
}

renderCarrito();