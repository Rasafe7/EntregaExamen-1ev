/**
 * 
 */
let saldo = 0;
var divisa = "€";
let multiplicadorDivisa = 1.16;

function cambiarDivisa() {
	let seleccionDivisa = document.getElementById("divisa").value;
	switch (seleccionDivisa) {
		case "1":
			divisa = "€";
			break;
		case "2":
			divisa = "$";
			break;
	}
}

function ingresarDinero() {//funcion dedicada a añadir la cantidad ingresada al saldo.
	let cantidadIngresar = Number(prompt("Indique la cantidad a ingresar"));
	if (cantidadIngresar > 0) {//comprobar si ha introducido un valor negativo o 0.
		saldo = (saldo + cantidadIngresar);
		alert("Ha ingresado " + cantidadIngresar + " correctamente.");
		document.getElementById("mostrarSaldo").innerText = "Saldo: " + saldo + "" + divisa;
		document.getElementById("añadirRegistro").innerHTML += "<li>Ingreso de "
			+ cantidadIngresar + "" + divisa + "</li>";

	}
	else {
		alert("Introduzca una cantidad válida");
	}
}

function retirarDinero() {//funcion dedicada a restar la cantidad retirada al saldo.
	let cantidadRetirar = Number(prompt("Indique la cantidad a retirar"));
	if (cantidadRetirar < saldo && cantidadRetirar > 0) {//comprobamos que pueda retirar el dinero solicitado.
		saldo = (saldo - cantidadRetirar);
		alert("Ha retirado " + cantidadRetirar + "" + divisa + " correctamente");
		document.getElementById("mostrarSaldo").innerText = "Saldo: " + saldo + divisa;
		document.getElementById("añadirRegistro").innerHTML += "<li>Retirada de "
			+ cantidadRetirar + "" + divisa + "</li>";
	}
	else {
		alert("Introduzca una cantidad válida")
	}
}
function invertirDinero() {//funcion para añadir cantidad invertida y calcular intereses
	let resultadoMes;
	let cantidadInvertir = Number(prompt("Introduzca la cantidad que desea invertir"));
	if (cantidadInvertir > 0 && cantidadInvertir <= 1000) {
		//resultadoMes = (cantidadInvertir + (cantidadInvertir*0.1));
		alert("Ha invertido " + cantidadInvertir + "" + divisa);
		document.getElementById("añadirRegistro").innerHTML += "<li>Invertidos "
			+ cantidadInvertir + "" + divisa + "</li>";
		let resultadoInversion = cantidadInvertir;
		for (i = 1; i <= 12; i++) {
			resultadoInversion = (resultadoInversion + (resultadoInversion * 0.1));
			document.getElementById("resultadoInversion").innerHTML += "<li>Inversión inicial: " + cantidadInvertir + divisa + ". Mes "
				+ i + ": " + resultadoInversion + divisa + "</li>";
		}
	}
	else if (cantidadInvertir <= 5000) {
		resultadoMes = (cantidadInvertir + (cantidadInvertir * 0.25));
		alert("Ha invertido " + cantidadInvertir + "" + divisa);
		document.getElementById("añadirRegistro").innerHTML += "<li>Invertidos "
			+ cantidadIngresar + "" + divisa + "</li>";
		let resultadoInversion = cantidadInvertir;
		for (i = 1; i <= 12; i++) {
			resultadoInversion = cantidadInvertir * 0.1;
			document.getElementById("resultadoInversion").innerHTML += "<li>Mes "
				+ i + ": " + resultadoInversion + divisa + "</li>";
		}
	}
	else {
		alert("Introduzca una cantidad válida");
	}

}
function comprobarValidacion() {

	const validacion = document.getElementById("validacion").checked;
	if (validacion) {
		document.getElementById("botonIngresar").disabled = false;
		document.getElementById("botonRetirar").disabled = false;
		document.getElementById("botonInvertir").disabled = false;

	}
	else {
		document.getElementById("botonIngresar").disabled = true;
		document.getElementById("botonRetirar").disabled = true;
		document.getElementById("botonInvertir").disabled = true;

	}
}
function subirNombre() {
	const nombreUsuario = prompt("Escibra su nombre");
	document.getElementById("nombreEncabezado").innerText = nombreUsuario;

}
//document.getElementById("resultadoInversion").innerText = "El resultado en 1 mes sería: "+ resultadoMes+divisa;


