document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form_agregar');
    const tbody = document.getElementById('tbody_datos');
    const inputNombre = document.getElementById('id_nombre');
    const inputApellido = document.getElementById('id_apellido');

    if (!form || !tbody || !inputNombre || !inputApellido) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = inputNombre.value.trim();
        const apellido = inputApellido.value.trim();

        if (!nombre || !apellido) {
            return;
        }

        const fila = document.createElement('tr');
        const celda1 = document.createElement('td');
        const celda2 = document.createElement('td');

        celda1.textContent = nombre;
        celda2.textContent = apellido;

        fila.appendChild(celda1);
        fila.appendChild(celda2);

        tbody.appendChild(fila);

        inputNombre.value = '';
        inputApellido.value = '';
        inputNombre.focus();
    });
});