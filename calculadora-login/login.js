// BUSCAMOS LOSELEMENTOS DEL HTML
const formlogin = document.getElementById("formlogin");
const inputusuario = document.getElementById("usuario");
const inputclave = document.getElementById("clave");
const mensajeerror = document.getElementById("error");

//datos correctos (solo de practicas)
const usuario_correcto = "admin";
const clave_correcta ="1234";

//cuando se envia el formulario
formlogin.addEventListener("submit", function (evento) {

    //evitamos que la pagina se recargue
    evento.preventDefault();

    //leemos lo que escribio el usuario
    const usuario = inputusuario.value.trim();
    const clave = inputclave.value;

    //si algun campo esta vacio, avismos y paramos aqui
    if (usuario ==="" || clave ==="") {
        mensajeerror.textContent = "completa todos los campos ";
        return;
    }

    //comparamos con los datos correctos
    if (usuario === usuario_correcto && clave === clave_correcta) {

        //guardamos que inicio sesion
        sessionStorage.setItem("usuarioLogueado", usuario);

        //la mandamos ala calculadora
        window.location.href="calculadora.html";
    }else{
        //datos incorrectos. mostramos error
        mensajeerror.textContent = "Usuario o contraseña incorrectas";
        //borramos la contraseña y ponemos el cursor ahi
        inputclave.value="";
        inputclave.focus();
    }
});