const formulario = document.getElementById('transferenciaForm');
const guardarContacto = document.getElementById('guardarContacto');
const contactos = document.getElementById('contactos');
const contacto = document.getElementById('contactos').value;


guardarContacto.addEventListener('click', agregarContacto);

function agregarContacto() {
    const nombre = document.getElementById('nombre').value;
    const alias = document.getElementById('alias').value;

    const opcion = document.createElement('option');

    opcion.value = alias;
    opcion.textContent = `${nombre} (${alias})`;

    contactos.appendChild(opcion);

    alert('Contacto agregado');
    const modal = bootstrap.Modal.getInstance(document.getElementById('miModal'));
    modal.hide();
}

formulario.addEventListener('submit', (event) => {
    event.preventDefault();

    const contacto = document.getElementById('contactos').value;

    if (!contacto) {
        alert('Seleccione un contacto');
        return;
    }

    const monto = Number(document.getElementById('monto').value);

    let saldo = Number(localStorage.getItem('saldo')) || 1000;

    if (monto > saldo) {
        alert('Saldo insuficiente');
        return;
    }

    saldo -= monto;

    localStorage.setItem('saldo', saldo);

    let movimientos =
        JSON.parse(localStorage.getItem('movimientos')) || [];

    movimientos.push({
        tipo: 'Transferencia',
        destinatario: contacto,
        monto: monto,
        fecha: new Date().toLocaleString()
    });

    localStorage.setItem(
        'movimientos',
        JSON.stringify(movimientos)
    );

    alert('Transferencia realizada correctamente');

    window.location.href = 'menu.html';
});