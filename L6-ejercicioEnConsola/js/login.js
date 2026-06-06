
/* JS Vanilla
const form = document.getElementById('loginForm');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;

    if (email === 'test@test.null' && pass === 'test') {
        window.location.href = 'menu.html';
    } else {
        alert('Credenciales incorrectas');
    }
});
*/

// jQuery
$('#loginForm').submit(function(event) {
    event.preventDefault();

    const email = $('#email').val();
    const pass = $('#password').val();

    if (email === 'test@test.null' && pass === 'test') {
        window.location.href = '../HTML/menu.html';
    } else {
        $('#errorMsg').show();
    }
});

