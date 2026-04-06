document.getElementById('formProducto').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);

    fetch('/api/productos', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById('mensaje').innerText = data.message;
    })
    .catch(err => console.error(err));
});