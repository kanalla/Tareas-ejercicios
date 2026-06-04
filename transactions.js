const lista = document.getElementById('listaMovimientos');

const movimientos =
    JSON.parse(localStorage.getItem('movimientos')) || [];

if (movimientos.length === 0) {

    lista.innerHTML = '<p>No existen movimientos registrados.</p>';

} else {

    movimientos.reverse().forEach((movimiento) => {

        const div = document.createElement('div');

        div.classList.add('movimiento');

        if (movimiento.tipo === 'Depósito') {

            div.innerHTML = `
                <strong>Depósito</strong><br>
                Monto: $${movimiento.monto}<br>
                Fecha: ${movimiento.fecha}
            `;

        } else {

            div.innerHTML = `
                <strong>Transferencia</strong><br>
                Destinatario: ${movimiento.destinatario}<br>
                Monto: $${movimiento.monto}<br>
                Fecha: ${movimiento.fecha}
            `;
        }

        lista.appendChild(div);
    });
}