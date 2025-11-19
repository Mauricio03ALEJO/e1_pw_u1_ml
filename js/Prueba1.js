function agregar(){
    let nombre = document.getElementById("id_nombre").value;
    let apellido = document.getElementById("id_apellido").value;

    document.getElementById("td_nombre").innerText = nombre;
    document.getElementById("td_apellido").innerText = apellido;    
}

function agregarfilas(){
    let tabla = document.getElementById("tabla_datos");
    let fila = tabla.insertRow(-1);

    let celda1 = fila.insertCell(0);
    let celda2 = fila.insertCell(1);
}