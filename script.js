let turno = "X";
let tablero = ["","","","","","","","",""];
let juegoActivo = true;
 
let celdas = document.querySelectorAll(".celda");
let mensaje = document.getElementById("mensaje");
let turnoTexto = document.getElementById("turno");
 
const combinaciones = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];
 
celdas.forEach(celda=>{
celda.addEventListener("click", jugar);
});
 
function jugar(e){
 
let index = e.target.dataset.index;
 
if(tablero[index] !== "" || !juegoActivo){
return;
}
 
tablero[index] = turno;
e.target.textContent = turno;
 
verificarGanador();
 
turno = turno === "X" ? "O" : "X";
turnoTexto.textContent = "Turno: " + turno;
 
}
 
function verificarGanador(){
 
for(let combo of combinaciones){
 
let a = tablero[combo[0]];
let b = tablero[combo[1]];
let c = tablero[combo[2]];
 
if(a && a === b && a === c){
 
mensaje.textContent = "Ganador: " + a;
juegoActivo = false;
return;
 
}
 
}
 
if(!tablero.includes("")){
mensaje.textContent = "Empate";
juegoActivo = false;
}
 
}
 
function reiniciar(){
 
tablero = ["","","","","","","","",""];
juegoActivo = true;
turno = "X";
mensaje.textContent = "";
turnoTexto.textContent = "Turno: X";
 
celdas.forEach(c=>{
c.textContent="";
});
 
}
 
function mostrarJuego(){
 
document.getElementById("menu").style.display="none";
document.getElementById("juego").style.display="block";
 
}
 
function mostrarInstrucciones(){
 
document.getElementById("menu").style.display="none";
document.getElementById("instrucciones").style.display="block";
 
}
 
function volverMenu(){
 
document.getElementById("menu").style.display="block";
document.getElementById("juego").style.display="none";
document.getElementById("instrucciones").style.display="none";
 
}