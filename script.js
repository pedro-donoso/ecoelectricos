document.getElementById('formRetiro').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Solicitud de retiro enviada correctamente. Nos contactaremos pronto para confirmar.');
    this.reset();
});
