const depositar = document.getElementById('depositarBtn')
const enviar = document.getElementById('enviarBtn')
const movimientos = document.getElementById('movimientosBtn')

let saldo = Number(localStorage.getItem('saldo')) || 1000;
document.getElementById('saldo').textContent = saldo;

depositar.addEventListener('click', () => {
    redirigir('deposit.html', 'Depositar');
});

enviar.addEventListener('click', () => {
    redirigir('sendmoney.html', 'Enviar Dinero');
});

movimientos.addEventListener('click', () => {
    redirigir('transactions.html', 'Últimos Movimientos');
});

function redirigir(pagina, texto) {
    const mensaje = document.getElementById('mensaje');

    mensaje.textContent = `Redirigiendo a ${texto}...`;

    setTimeout(() => {
        window.location.href = pagina;
    }, 1000);
}