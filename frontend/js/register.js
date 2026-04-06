document.getElementById('formRegistro').addEventListener('submit', function(e) {
    e.preventDefault();

    const data = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
    };

    fetch('/api/usuarios/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById('mensaje').innerText = data.message;
    })
    .catch(err => console.error(err));
});