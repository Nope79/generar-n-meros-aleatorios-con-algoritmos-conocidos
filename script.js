// script.js - Controlador principal

function mostrar(id) {
    const pestañas = document.querySelectorAll('.pestana');
    pestañas.forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function ejecutarCuadrados() {
    const seed = document.getElementById("cm_seed").value;
    const iter = parseInt(document.getElementById("cm_iter").value);
    
    // Validar inputs
    if (!seed || seed.length <= 3) {
        document.getElementById("cm_out").textContent = 
            "Error: La semilla debe tener más de 3 dígitos";
        return;
    }
    
    if (!iter || iter <= 0) {
        document.getElementById("cm_out").textContent = 
            "Error: Ingrese un número válido de iteraciones";
        return;
    }
    
    // Llamar al algoritmo
    const resultados = cuadradosMedios(seed, iter);
    
    // Mostrar resultados con formato
    let output = "Resultados (Cuadrados Medios):\n";
    output += "Semilla: " + seed + "\n";
    output += "Iteraciones: " + iter + "\n";
    output += "Cantidad de números generados: " + resultados.length + "\n\n";
    resultados.forEach((x, index) => {
        output += "0." + x + "\n";
    });
    
    document.getElementById("cm_out").textContent = output;
}

// Función para Multiplicador Constante
function ejecutarMultiplicador() {
    const seed = document.getElementById("mc_seed").value;
    const constante = document.getElementById("mc_constante").value;
    const iter = parseInt(document.getElementById("mc_iter").value);
    
    if (!seed || seed.length <= 3) {
        document.getElementById("mc_out").textContent = 
            "Error: La semilla debe tener más de 3 dígitos";
        return;
    }
    
    if (!constante || constante.length <= 3) {
        document.getElementById("mc_out").textContent = 
            "Error: La constante debe tener más de 3 dígitos";
        return;
    }
    
    if (!iter || iter <= 0) {
        document.getElementById("mc_out").textContent = 
            "Error: Ingrese un número válido de iteraciones";
        return;
    }
    
    const resultados = multiplicadorConstante(seed, constante, iter);
    
    let output = "Resultados (Multiplicador Constante):\n";
    output += "Semilla: " + seed + "\n";
    output += "Constante: " + constante + "\n";
    output += "Iteraciones: " + iter + "\n";
    output += "Cantidad de números generados: " + resultados.length + "\n\n";
    
    if (resultados.length === 0) {
        output += "No se pudieron generar números. Verifique las entradas.";
    } else {
        resultados.forEach((x, index) => {
            output += "0." + x + "\n";
        });
    }
    
    document.getElementById("mc_out").textContent = output;
}

// Función para Productos Medios
function ejecutarProductos() {
    const seedX0 = document.getElementById("pm_seed_x0").value;
    const seedX1 = document.getElementById("pm_seed_x1").value;
    const iter = parseInt(document.getElementById("pm_iter").value);
    
    if (!seedX0 || seedX0.length <= 3) {
        document.getElementById("pm_out").textContent = 
            "Error: La semilla X0 debe tener más de 3 dígitos";
        return;
    }
    
    if (!seedX1 || seedX1.length <= 3) {
        document.getElementById("pm_out").textContent = 
            "Error: La semilla X1 debe tener más de 3 dígitos";
        return;
    }
    
    if (!iter || iter <= 0) {
        document.getElementById("pm_out").textContent = 
            "Error: Ingrese un número válido de iteraciones";
        return;
    }
    
    const resultados = productosMedios(seedX0, seedX1, iter);
    
    let output = "Resultados (Productos Medios):\n";
    output += "Semilla X0: " + seedX0 + "\n";
    output += "Semilla X1: " + seedX1 + "\n";
    output += "Iteraciones: " + iter + "\n";
    output += "Cantidad de números generados: " + resultados.length + "\n\n";
    
    if (resultados.length === 0) {
        output += "No se pudieron generar números. Verifique las entradas.";
    } else {
        resultados.forEach((x, index) => {
            output += "0." + x + "\n";
        });
    }
    
    document.getElementById("pm_out").textContent = output;
}

// Prueba de media
function ejecutarPruebaMedia() {

    const texto = document.getElementById("media_datos").value;
    const alpha = parseFloat(document.getElementById("media_alpha").value);

    const datos = PruebasEstadisticas.parsearDatos(texto);
    if (!datos || datos.length === 0) {
        document.getElementById("media_out").textContent =
            "Datos inválidos.";
        return;
    }

    const r = PruebasEstadisticas.pruebaMedia(datos, alpha);

    let output = "=== PRUEBA DE MEDIAS ===\n\n";
    output += "n = " + r.n + "\n";
    output += "Media = " + r.media.toFixed(6) + "\n";
    output += "Z = " + r.z.toFixed(6) + "\n";
    output += "Z crítico = ±" + r.zCritico + "\n\n";

    output += r.pasa
        ? "✅ No se rechaza H0"
        : "❌ Se rechaza H0";

    document.getElementById("media_out").textContent = output;
}

// Prueba de varianza
function ejecutarPruebaVarianza() {

    const texto = document.getElementById("var_datos").value;
    const alpha = parseFloat(document.getElementById("var_alpha").value);

    const datos = PruebasEstadisticas.parsearDatos(texto);
    if (!datos || datos.length < 2) {
        document.getElementById("var_out").textContent =
            "Datos inválidos.";
        return;
    }

    const r = PruebasEstadisticas.pruebaVarianza(datos, alpha);

    if (r.error) {
        document.getElementById("var_out").textContent = r.error;
        return;
    }

    let output = "=== PRUEBA DE VARIANZA ===\n\n";
    output += "n = " + r.n + "\n";
    output += "Varianza = " + r.varianza.toFixed(6) + "\n";
    output += "Chi² = " + r.chi.toFixed(6) + "\n";
    output += "Chi² crítico = " + r.chiCritico + "\n\n";

    output += r.pasa
        ? "✅ No se rechaza H0"
        : "❌ Se rechaza H0";

    document.getElementById("var_out").textContent = output;
}

// Prueba de uniformidad
function ejecutarPruebaUniformidad() {

    const texto = document.getElementById("uni_datos").value;
    const alpha = parseFloat(document.getElementById("uni_alpha").value);
    const k = parseInt(document.getElementById("uni_k").value);

    const datos = PruebasEstadisticas.parsearDatos(texto);
    if (!datos || datos.length === 0) {
        document.getElementById("uni_out").textContent =
            "Datos inválidos.";
        return;
    }

    const r = PruebasEstadisticas.pruebaUniformidad(datos, k, alpha);

    if (r.error) {
        document.getElementById("uni_out").textContent = r.error;
        return;
    }

    let output = "=== PRUEBA DE UNIFORMIDAD ===\n\n";
    output += "n = " + r.n + "\n";
    output += "Intervalos = " + r.k + "\n";
    output += "Chi² = " + r.chi.toFixed(6) + "\n";
    output += "Chi² crítico = " + r.chiCritico + "\n\n";

    output += r.pasa
        ? "✅ No se rechaza H0"
        : "❌ Se rechaza H0";

    document.getElementById("uni_out").textContent = output;
}