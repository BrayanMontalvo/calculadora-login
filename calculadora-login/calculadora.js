// Proteger la pagina 

//leemos el ticket que guardo el login
const usuariologueado = sessionStorage.getItem("usuarioLogueado");

//si no hay ticket, lo mandamos al login
if (usuariologueado === null) {
    window.location.href="index.html"
}

// mostrar el nombre del usuario
document.getElementById("nombreusuario").textContent = usuariologueado;

//cerrar sesion
document.getElementById("btnsalir").addEventListener("click",function(){
    //borramos el ticket
    sessionStorage.removeItem("usuarioLogueado");
    //volvemos al login
    window.location.href ="index.html";
});


// CALCULADORA
//buscamos la pantalla y todos los botones
const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll(".btn");
const anterior = document.getElementById("anterior")

//aqui vemos juntando lo que el susuario presiona ejem 12+5
let expresion ="";

// a cada boton lo ponemos su evento clic
botones.forEach(function(boton){
    boton.addEventListener("click", function(){

        //leemos los datos escondidos del boton
        const valor = boton.dataset.valor;
        const accion = boton.dataset.accion;

        // si la pantalla muesra el error , empezamos de cero
        if (expresion === "Error") {
            expresion ="";
        }


        //decidimos que hacer segun el boton
        if (accion === "limpiar") {
            expresion="";
            anterior.textContent="";
        }else if (accion === "borrar") {
            expresion= expresion.slice(0, -1);
        }else if (accion === "igual") {
            const antes = expresion;
            expresion = calcular(expresion);
            if (antes !== "") {
                anterior.textContent = antes + " =";
            }
        }else{
            expresion = expresion + valor;
        }

        //mostramos en pantalla 
        if (expresion ==="") {
            pantalla.value ="0";
        }else{
            pantalla.value = expresion;
        }
    });
});

// FUNCION QUE HACE LA CUENTA
function calcular(texto) {
    // si no hay nada escrito, no calculamos
    if (texto ==="") {
        return "";
    }

    try {
        // el % lo convertimos en dividir entre 100
        const operacion = texto.replaceAll("%", "/100");

        //JS resuelve operacion
        const resultado = Function("return " + operacion)();

        //si sale infinito es error
        if (!isFinite(resultado)) {
            return "Error";
        }
        //redondeamos para evitar decimales raros
        return String(Number(resultado.toFixed(10)));

    } catch (e) {
        //si la operacion esta masl escrita , es error
        return "Error";
    }
}