// Lista ficticia de transacciones
const listaTransacciones = [
    {
        tipo: "deposito",
        descripcion: "Depósito",
        monto: 100000,
        fecha: "2026-06-02"
    },
    {
        tipo: "transferencia_recibida",
        descripcion: "Transferencia de Anita lava la tina",
        monto: 50000,
        fecha: "2026-06-03"
    },
    {
        tipo: "compra",
        descripcion: "Compra en Steam",
        monto: 15000,
        fecha: "2026-06-04"
    }
];

function getTipoTransaccion(tipo) {
    switch (tipo) {
        case "compra":
            return "Compra";

        case "deposito":
            return "Depósito";

        case "transferencia_recibida":
            return "Transferencia recibida";

        default:
            return "Desconocido";
    }
}

function mostrarUltimosMovimientos(filtro) {

    const lista = $("#listaMovimientos");

    lista.empty();

    let movimientosFiltrados = listaTransacciones;

    if (filtro !== "todos") {
        movimientosFiltrados = listaTransacciones.filter(
            transaccion => transaccion.tipo === filtro
        );
    }

    if (movimientosFiltrados.length === 0) {
        lista.append(
            "<p>No existen movimientos para este filtro.</p>"
        );
        return;
    }

    movimientosFiltrados.forEach(transaccion => {

        lista.append(`
            <div class="movimiento">
                <strong>${getTipoTransaccion(transaccion.tipo)}</strong><br>
                Descripción: ${transaccion.descripcion}<br>
                Monto: $${transaccion.monto}<br>
                Fecha: ${transaccion.fecha}
            </div>
        `);

    });
}

$(document).ready(function () {

    mostrarUltimosMovimientos("todos");

    $("#filtroTipo").on("change", function () {
        const filtro = $(this).val();
        mostrarUltimosMovimientos(filtro);
    });

});