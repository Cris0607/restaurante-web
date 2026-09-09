// Controlador: Usa el Modelo y actualiza la vista
const contenedor = document.querySelector('#menu');

menu.forEach(plato => {
    contenedor.innerHTML += `
        <div class="menu-item">
            ${plato.nombre} - $${plato.precio}
        </div>
    `;
});


// Elementos del formulario
const inputNombre = document.getElementById("nombre");
const selectPlato = document.getElementById("plato");
const inputCantidad = document.getElementById("cantidad");

// Cargar los platos en el select
menu.forEach(plato => {
    const opcion = document.createElement("option");
    opcion.value = plato.nombre;
    opcion.textContent = plato.nombre;
    selectPlato.appendChild(opcion);
});

// Botón y tabla
const btnAgregar = document.getElementById("btn-agregar");
const tablaPedidos = document.getElementById("tabla-pedidos");


// Función para agregar pedidos
function agregarPedido() {

    // 1. Leer los valores actuales de los campos
    const nombre = inputNombre.value;
    const plato = selectPlato.value;
    const cantidad = inputCantidad.value;

    // 2. Validar que el nombre no esté vacío
    if (nombre === "") {
        alert("Ingresa el nombre del cliente");
        return;
    }

    // 3. Insertar una fila en la tabla
    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${plato}</td>
        <td>${cantidad}</td>
    `;

    tablaPedidos.appendChild(fila);

    // 4. Limpiar los campos
    inputNombre.value = "";
    inputCantidad.value = "1";
    inputNombre.focus();
}

// Vincular botón con la función
btnAgregar.addEventListener("click", agregarPedido);