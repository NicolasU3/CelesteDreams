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

                    div.innerHTML = `
                    <h3>${p.nombre}</h3>
                    <img src="/uploads/${p.imagen}" width="150">
                    <p>Precio: $${p.precio}</p>
                    <p>Stock: ${p.stock}</p>
                    <button onclick="agregarCarrito(${p.id})">Agregar al carrito</button>
                `;

            contenedor.appendChild(div);
        });
    });

// Agregar al carrito
function agregarCarrito(id) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.push(id);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert('Producto agregado al carrito');
}

// Logout
function logout() {
    localStorage.removeItem('usuario');
    window.location.href = 'login.html';
}