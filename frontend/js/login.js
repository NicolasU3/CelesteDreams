document.getElementById('formLogin').addEventListener('submit', function(e) {
    e.preventDefault();

    const data = {
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
    };

    fetch('/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => {
        if (!res.ok) throw new Error('Error login');
        return res.json();
    })
    .then(data => {
        localStorage.setItem('usuario', JSON.stringify(data.user));
        window.location.href = 'catalogo.html';
    })
    .catch(() => {
        document.getElementById('mensaje').innerText = 'Credenciales incorrectas';
    });
});