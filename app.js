// Array para guardar los amigos
let amigos = [];

function agregarAmigo() {
  // 1) Capturar el valor del input
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  // 2) Validar
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // 3) Actualizar array
  amigos.push(nombre);

  // 4) Limpiar input
  input.value = "";

  // 5) Refrescar la lista visual
  mostrarAmigos();
}

function mostrarAmigos() {
  // Obtener y limpiar la lista
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  // Iterar y agregar <li> por cada amigo
  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  // Validar que haya amigos
  if (amigos.length === 0) {
    alert("No hay amigos disponibles");
    return;
  }

  // Índice aleatorio
  const indiceAleatorio = Math.floor(Math.random() * amigos.length);

  // Nombre sorteado
  const amigoSorteado = amigos[indiceAleatorio];

  // Mostrar resultado
  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
