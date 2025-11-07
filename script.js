// ==========================================================
// 1. CAPTURA DE ELEMENTOS
// ==========================================================

const form = document.getElementById("formulario");
const descripcion = document.getElementById("descripcion");
const contador = document.getElementById("contador");
// Los botones se capturan por ID, que se añadió en el HTML
const btnEnviar = document.getElementById("btnEnviar");
const btnBorrar = document.getElementById("btnBorrar");


// ==========================================================
// 2. FUNCIONES DE EVENTO
// ==========================================================

// Actualiza contador de caracteres
descripcion.addEventListener("input", () => {
    // Asegura que no se exceda el máximo si se ajusta en el HTML
    const maxLen = descripcion.getAttribute('maxlength') || 150;
    let currentLen = descripcion.value.length;
    contador.textContent = currentLen;
    
    // Opcional: Cambiar color si se excede o está cerca
    if (currentLen >= maxLen) {
        contador.style.color = 'red';
    } else {
        contador.style.color = 'var(--color-borde)'; // Vuelve al color por defecto
    }
});

// Evento principal: validar y descargar JSON
btnEnviar.addEventListener("click", validarYDescargar);

// Limpia formulario y errores al borrar
btnBorrar.addEventListener("click", () => {
    form.reset();
    contador.textContent = "0";
    document.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
});


// ==========================================================
// 3. FUNCIÓN DE VALIDACIÓN Y DESCARGA
// ==========================================================

function validarYDescargar(e) {
    // Evita que el formulario se envíe y recargue la página por defecto
    e.preventDefault(); 
    
    let valido = true;

    // Limpiamos errores previos (esto es esencial)
    document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));

    // --- VALIDACIONES ---

    // 1. Nombre
    if (document.getElementById("nombre").value.trim() === "") {
        document.getElementById("error-nombre").textContent = "El nombre es obligatorio.";
        valido = false;
    }
    
    // 2. Apellido
    if (document.getElementById("apellido").value.trim() === "") {
        document.getElementById("error-apellido").textContent = "El apellido es obligatorio.";
        valido = false;
    }

    // 3. Email
    const email = document.getElementById("email").value.trim();
    if (email === "" || !email.includes("@")) {
        document.getElementById("error-email").textContent = "Ingrese un correo válido.";
        valido = false;
    }

    // 4. Edad
    const edad = document.getElementById("edad").value;
    if (edad === "" || isNaN(edad) || Number(edad) < 1 || Number(edad) > 120) {
        document.getElementById("error-edad").textContent = "Ingrese una edad válida (1-120).";
        valido = false;
    }

    // 5. Fecha de Nacimiento (ID: 'nacimiento')
    if (document.getElementById("nacimiento").value === "") {
        document.getElementById("error-nacimiento").textContent = "Seleccione una fecha.";
        valido = false;
    }

    // 6. Género
    if (document.getElementById("genero").value === "") {
        document.getElementById("error-genero").textContent = "Seleccione un género.";
        valido = false;
    }

    // 7. País
    if (document.getElementById("pais").value.trim() === "") {
        document.getElementById("error-pais").textContent = "Ingrese un país.";
        valido = false;
    }
    
    // 8. Descripción
    if (document.getElementById("descripcion").value.trim() === "") {
        document.getElementById("error-descripcion").textContent = "Ingrese una descripción.";
        valido = false;
    }

    // 9. Términos y Condiciones (ID: 'terminos')
    if (!document.getElementById("terminos").checked) {
        // Usamos el ID corregido en el HTML
        document.getElementById("error-terminos").textContent = "Debe aceptar los términos."; 
        valido = false;
    }
    
    // --- GENERACIÓN DE JSON ---

    if (valido) {
        const datos = {
            nombre: document.getElementById("nombre").value.trim(),
            apellido: document.getElementById("apellido").value.trim(),
            email: document.getElementById("email").value.trim(),
            edad: document.getElementById("edad").value,
            nacimiento: document.getElementById("nacimiento").value,
            genero: document.getElementById("genero").value,
            pais: document.getElementById("pais").value.trim(),
            descripcion: document.getElementById("descripcion").value.trim(),
            terminos: document.getElementById("terminos").checked,
        };
        
        // Crear archivo JSON y descargarlo
        const blob = new Blob([JSON.stringify(datos, null, 2)], {
            type: "application/json",
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `registro_${Date.now()}.json`; // Nombre de archivo único
        a.click();
        
        URL.revokeObjectURL(url);

        alert("✅ Formulario válido. Se ha generado el archivo JSON.");
        
        // Limpiar el formulario después de la descarga
        form.reset();
        contador.textContent = "0";
    }
}