/*
const depositar = document.getElementById('depositarBtn')
const enviar = document.getElementById('enviarBtn')
const movimientos = document.getElementById('movimientosBtn')

depositar.addEventListener('click', () => {
    redirigir('../HTML/deposit.html', 'depositar');
});

enviar.addEventListener('click', () => {
    redirigir('../HTML/sendmoney.html', 'enviar Dinero');
});

movimientos.addEventListener('click', () => {
    redirigir('../HTML/transactions.html', 'últimos Movimientos');
});
*/

$('#depositarBtn').click(function() {
    redirigir('../HTML/deposit.html', 'Depositar');
});
$('#enviarBtn').click(function() {
    redirigir('../HTML/sendmoney.html', 'Depositar');
});
$('#movimientosBtn').click(function() {
    redirigir('../HTML/transactions.html', 'Depositar');
});

let saldo = Number(localStorage.getItem('saldo')) || 1000;
$('#saldo').text(saldo);
// document.getElementById('saldo').textContent = saldo;

function redirigir(pagina, texto) {
    //const mensaje = document.getElementById('redirectionMsg');
    // mensaje.textContent = `Redirigiendo a ${texto}...`;
    $('#redirectionMsg').text(`Redirigiendo a ${texto}...`).show();

    setTimeout(function(){
        window.location.href = pagina;
    }, 1000);
}