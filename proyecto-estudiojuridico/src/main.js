console.log("main.js cargado"); // una linea de ayuda para verificar que el archivo main.js se ha cargado correctamente


const pb = new PocketBase('http://127.0.0.1:8090');

function guardar() {
    
    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const rama = document.getElementById('rama').value;

    // desde las líneas 13 a 21 se crean validaciones para que no se puedan dejar campos obligatorios vacíos (required)
    if (!nombre) {
        alert("Falta el nombre");
        return;
    }

    if (!telefono) {
        alert("Falta el número de teléfono");
        return;
    }


    // desde las líneas  25 a 29 se escribe la "ayuda" que muestra qué datos se van a enviar a pocketbase, field nombre -> nombre, field telefono -> telefono, field rama -> rama . Se deben enviar los datos ordenadamente según la especificación de cada uno, sino pocketbase no sabría cómo interpretarlos.
    
    const data = {
        nombre: nombre,
        telefono: telefono,
        rama: rama
    };

    
    pb.collection('clientes').create(data) // se envía a la colección "clientes" en pocketbase
        .then(function() { // "then" indica que si se envió correctamente, se ejecuta la función siguiente
            alert("El cliente se ha guardado en el servidor correctamente."); // como consecuencia del then, se muestra una alerta que dice que el servidor pocketbase logró guardar los datos correctamente
            
            // desde las líneas 37 a 39 se limpian los campos del formulario después de guardar los datos correctamente. Es un detalle para mejorar la experiencia del usuario, por que si no se limpian los campos, el usuario tendría que borrar manualmente los datos anteriores para ingresar nuevos datos, o quizá piense que los datos no se guardaron correctamente. Como está al final de la función se ejecutará luego de que los datos se hayan guardado satisfactoriamente.
            document.getElementById('nombre').value = "";
            document.getElementById('telefono').value = "";
            document.getElementById('rama').value = "";
        })
        .catch(function(error) { // "catch" indica que si hubo un error al enviar los datos, se hace una alerta con un mensaje "hubo un error" y se muestra el error específico.
            alert("Hubo un error: " + error);
        });
}