// cuadrados_medios.js

// Encapsulamos en una función para evitar conflictos de variables globales
const CuadradosMedios = (function() {
    let n = 0;
    let iteraciones = 0;

    function new_seed(x0) {
        let a = parseInt(x0);
        let aux = a * a;
        let semilla = aux.toString();

        if (semilla.length < n) {
            let zeros = "0".repeat(n - semilla.length);
            semilla = zeros + semilla;
        }

        return semilla;
    }

    // Función principal exportable
    function cuadradosMedios(x0, iter) {
        // Reiniciamos las variables
        n = x0.length;
        iteraciones = iter;
        
        let Randoms = [];
        
        if (x0.length > 3) {
            for (let i = 0; i < iteraciones; i++) {
                let s1 = new_seed(x0);
                
                // corregir paridad
                if (
                    (s1.length % 2 === 0 && n % 2 === 1) ||
                    (s1.length % 2 === 1 && n % 2 === 0)
                ) {
                    s1 = "0" + s1;
                }
                
                let SEED = "";
                let diferencia_size = Math.floor((s1.length - n) / 2);
                
                for (let j = diferencia_size; j < n + diferencia_size; j++) {
                    SEED += s1[j];
                }
                
                Randoms.push(SEED);
                x0 = SEED;
            }
        }
        
        return Randoms;
    }
    
    // Exponemos solo la función que necesitamos
    return cuadradosMedios;
})();

// Hacemos la función disponible globalmente
window.cuadradosMedios = CuadradosMedios;