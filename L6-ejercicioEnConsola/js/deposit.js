//const boton = document.getElementById('depositarBtn');
let saldo = Number(localStorage.getItem('saldo')) || 1000;
$('#saldo').text(saldo);

$('#depositarBtn').click(realizarDeposito);

function realizarDeposito() {
    const monto = Number(document.getElementById('monto').value);
    let saldo = Number(localStorage.getItem('saldo')) || 1000;
    saldo += monto;
    localStorage.setItem('saldo', saldo);
    let movimientos = JSON.parse(localStorage.getItem('movimientos')) || [];

    movimientos.push({
        tipo: 'Depósito',
        monto: monto,
        fecha: new Date().toLocaleString()
    });

    localStorage.setItem(
        'movimientos',
        JSON.stringify(movimientos)
    );
    $('#depositMsg').text(`Se han depositado $${monto} pesos`).show();
    setTimeout(function(){
        window.location.href = '../HTML/menu.html';
    }, 2000);
}