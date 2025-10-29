const notas = document.getElementById("notas");
const notasGuardar = "notasGuardadas";

notas.value = localStorage.getItem(notasGuardar) || "";

notas.addEventListener("input", function(){
  localStorage.setItem(notasGuardar, notas.value);
  
});