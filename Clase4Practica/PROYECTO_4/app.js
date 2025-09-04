const inputLimite = document.getElementById("limite");
const inputParrafo = document.getElementById("parrafo");
const inputPalabra = document.getElementById("palabra");
const botonGenerar = document.getElementById("generar");
const salida = document.getElementById("salida");


function crearWorker(fn) {
  const blob = new Blob(["onmessage = " + fn.toString()], { type: "application/javascript" });
  const url = URL.createObjectURL(blob);
  return new Worker(url);
}


function workerPrincipal(e) {
  const { cantidad, parrafo, palabra } = e.data;


  function generarPrimos(n) {
    const primos = [];
    let num = 2;
    while (primos.length < n) {
      let esPrimo = true;
      for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) { esPrimo = false; break; }
      }
      if (esPrimo) primos.push(num);
      num++;
    }
    return primos;
  }


  function busquedaBinaria(arr, palabra) {
    let izquierda = 0, derecha = arr.length - 1;
    while (izquierda <= derecha) {
      const medio = Math.floor((izquierda + derecha) / 2);
      if (arr[medio] === palabra) return true;
      if (arr[medio] < palabra) izquierda = medio + 1;
      else derecha = medio - 1;
    }
    return false;
  }


  const palabras = parrafo
    .toLowerCase()
    .replace(/[.,;:!?()"]/g, "")
    .split(/\s+/)
    .filter(p => p.length > 0)
    .sort();

  const primos = generarPrimos(cantidad);
  const existe = busquedaBinaria(palabras, palabra.toLowerCase());

  postMessage({ primos, existe });
}


botonGenerar.addEventListener("click", () => {
  salida.textContent = "Procesando...\n";

  const cantidad = parseInt(inputLimite.value);
  const parrafo = inputParrafo.value;
  const palabra = inputPalabra.value.trim();

  const worker = crearWorker(workerPrincipal);
  worker.onmessage = (e) => {
    const { primos, existe } = e.data;
    salida.textContent =
      `Primeros ${cantidad} primos: ${primos.join(", ")}\n` +
      `Resultado búsqueda: ${existe ? "Si existe la palabra" : "No existe la palabra"}`;
  };

  worker.postMessage({ cantidad, parrafo, palabra });
});
