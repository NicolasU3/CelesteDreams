// Verificar si está logueado
const usuario = JSON.parse(localStorage.getItem('usuario'));

if (!usuario) {
    window.location.href = 'login.html';
}

// Cargar productos
fetch('/api/productos')
    .then(res => res.json())
    .then(data => {
        const contenedor = document.getElementById('productos');

        data.forEach(p => {
            const div = document.createElement('div');

                div.classList.add('card');

                div.innerHTML = `
                    <img src="/uploads/${p.imagen}">
                    <h3>${p.nombre}</h3>
                    <p>$${p.precio}</p>
                    <button onclick='agregarCarrito(${JSON.stringify(p)})'>
                        Agregar
                    </button>
                `;

            contenedor.appendChild(div);
        });
    });

// Agregar al carrito
function agregarCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    const existe = carrito.find(p => p.id === producto.id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert('Producto agregado al carrito');
}

// Logout
function logout() {
    localStorage.removeItem('usuario');
    window.location.href = 'login.html';
}