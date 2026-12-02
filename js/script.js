const boton = document.getElementById("verificar");
const progreso = document.getElementById("progreso");
const resultado = document.getElementById("resultado");
const relleno = document.getElementById("relleno");
const estadoProceso = document.getElementById("estadoProceso");

boton.addEventListener("click", () => {
  // Esta secuencia es solo visual: no consulta WhatsApp ni verifica una cuenta.
  boton.disabled = true;
  resultado.classList.add("oculto");
  progreso.classList.remove("oculto");
  relleno.style.width = "0%";

  const pasos = [
    { texto: "Iniciando demostración...", porcentaje: "25%" },
    { texto: "Mostrando ejemplo de revisión...", porcentaje: "60%" },
    { texto: "Preparando resultado ficticio...", porcentaje: "100%" }
  ];

  let indice = 0;

  function avanzar() {
    estadoProceso.textContent = pasos[indice].texto;
    relleno.style.width = pasos[indice].porcentaje;
    indice += 1;

    if (indice < pasos.length) {
      window.setTimeout(avanzar, 850);
    } else {
      window.setTimeout(() => {
        progreso.classList.add("oculto");
        resultado.classList.remove("oculto");
        boton.disabled = false;
        boton.textContent = "Volver a mostrar resultado";
      }, 650);
    }
  }

  avanzar();
});
