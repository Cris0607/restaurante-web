const contenedor = document.getElementById("menu");
const formulario = document.getElementById("form-pedido");
const inputNombre = document.getElementById("nombre");
const selectPlato = document.getElementById("plato");
const inputCantidad = document.getElementById("cantidad");
const tablaPedidos = document.getElementById("tabla-pedidos");

menu.forEach(plato => {
    const item = document.createElement("div");
    item.className = "menu-item";
    item.textContent = `${plato.nombre} - $${plato.precio}`;
    contenedor.appendChild(item);

    const opcion = document.createElement("option");
    opcion.value = plato.nombre;
    opcion.textContent = plato.nombre;
    selectPlato.appendChild(opcion);
});

formulario.addEventListener("submit", event => {
    event.preventDefault();
    const nombre = inputNombre.value.trim();
    const plato = selectPlato.value;
    const cantidad = inputCantidad.valueAsNumber;

    if (nombre === "") {
        alert("Ingresa el nombre del cliente");
        inputNombre.focus();
        return;
    }
    if (!menu.some(item => item.nombre === plato)) {
        alert("Selecciona un plato del menú");
        selectPlato.focus();
        return;
    }
    if (!Number.isSafeInteger(cantidad) || cantidad < 1) {
        alert("Ingresa una cantidad entera mayor que cero");
        inputCantidad.focus();
        return;
    }

    const fila = document.createElement("tr");
    for (const valor of [nombre, plato, cantidad]) {
        const celda = document.createElement("td");
        celda.textContent = String(valor);
        fila.appendChild(celda);
    }
    tablaPedidos.appendChild(fila);

    inputNombre.value = "";
    inputCantidad.value = "1";
    inputNombre.focus();
});
