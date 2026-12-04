const tareaForm = document.querySelector("#tarea-form");
const tareaInput = document.querySelector("#tarea-input");
const tareaList = document.querySelector("#tarea-list");

const totalElement = document.querySelector("#total");
const completedElement = document.querySelector("#completed");
const pendingElement = document.querySelector("#pending");

const procesosFill = document.querySelector("#procesos-fill");
const procesosTexto = document.querySelector("#procesos-texto");

const errorMensaje = document.querySelector("#error-mensaje");
const vacioMensaje = document.querySelector("#vacio-mensaje");
 
function crearTarea(textoTarea) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.classList.add("tarea-text");
    span.textContent = textoTarea;

    const acciones = document.createElement("div");
    acciones.classList.add("tarea-actions");

    const completarBoton = document.createElement("button");
    completarBoton.textContent = "Completar";
    completarBoton.classList.add("complete-btn");
    completarBoton.dataset.action = "complete";

    const eliminarBoton = document.createElement("button");
    eliminarBoton.textContent = "Eliminar";
    eliminarBoton.classList.add("delete-btn");
    eliminarBoton.dataset.action = "delete";

    acciones.append(completarBoton, eliminarBoton);
    li.append(span, acciones);
    tareaList.append(li);
}

tareaForm.addEventListener("submit", function(event) {

    event.preventDefault();
    const textoTarea = tareaInput.value.trim();

    if (textoTarea === "") {
        errorMensaje.textContent = "Por favor, escribe una tarea.";
        return;
}

crearTarea(textoTarea);

    tareaInput.value = "";

    errorMensaje.textContent = "";

    actualizarProgreso();
});

tareaList.addEventListener("click", function(event) {

    const boton = event.target.closest("button");

    if (!boton || !tareaList.contains(boton)) {
        return;
}

    const tarea = boton.closest("li");

    if (boton.dataset.action === "complete") {

        tarea.classList.add("completed");

        boton.disabled = true;
}

if (boton.dataset.action === "delete") {

        tarea.remove();
    }
    actualizarProgreso();
});

function actualizarProgreso() {

    const tareas = tareaList.querySelectorAll("li");
    const total = tareas.length;
    const completadas = tareaList.querySelectorAll(".completed").length;
    const pendientes = total - completadas;
    let porcentaje = 0;

    if (total > 0) {
        porcentaje = Math.round((completadas / total) * 100);
    }

    totalElement.textContent = total;
    completedElement.textContent = completadas;
    pendingElement.textContent = pendientes;

    procesosTexto.textContent = porcentaje + " % completado";

    procesosFill.style.width = porcentaje + "%";

    vacioMensaje.textContent = total === 0
        ? "No hay tareas registradas"
        : "";
}

actualizarProgreso();