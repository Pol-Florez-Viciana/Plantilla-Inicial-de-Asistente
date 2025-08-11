//alert("Hola Mundo");

function Ir1(){
	document.getElementById("Pantalla1").style = "display: inline-block;";
	document.getElementById("Pantalla2").style = "display: none;";
	document.getElementById("Pantalla3").style = "display: none;";
}
function Ir2(){
	document.getElementById("Pantalla1").style = "display: none;";
	document.getElementById("Pantalla2").style = "display: inline-block;";
	document.getElementById("Pantalla3").style = "display: none;";
}
function Ir3(){
	document.getElementById("Pantalla1").style = "display: none;";
	document.getElementById("Pantalla2").style = "display: none;";
	document.getElementById("Pantalla3").style = "display: inline-block;";
}