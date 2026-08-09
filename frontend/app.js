const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;
    const datosLogin = {correo,password};

    console.log(nombre);
    console.log(correo);
    console.log(password);
    console.log(datosLogin);

});

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => console.log(data[0].name, data[0].email));