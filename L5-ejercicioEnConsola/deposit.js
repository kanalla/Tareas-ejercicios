const boton = document.getElementById('depositarBtn');

boton.addEventListener('click', realizarDeposito);

function realizarDeposito() {
    const monto = Number(document.getElementById('monto').value);
    let saldo = Number(localStorage.getItem('saldo')) || 1000;
    saldo += monto;
    localStorage.setItem('saldo', saldo);
    let movimientos =
        JSON.parse(localStorage.getItem('movimientos')) || [];

    movimientos.push({
        tipo: 'Depósito',
        monto: monto,
        fecha: new Date().toLocaleString()
    });

    localStorage.setItem(
        'movimientos',
        JSON.stringify(movimientos)
    );

    window.location.href = 'menu.html';
}