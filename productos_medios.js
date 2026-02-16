// productos_medios.js

// Encapsulamos en una función para evitar conflictos de variables globales
const ProductosMedios = (function() {
    let n = 0;
    let iteraciones = 0;

    function posible(x0, x1) {
        return x0.length > 3 && x1.length > 3;
    }

    function add_zeros(a, b) {
        let dif = Math.abs(a.length - b.length);
        return "0".repeat(dif) + b;
    }

    function igualar_D_semillas(a, b) {
        if (a.length > b.length) b = add_zeros(a, b);
        else a = add_zeros(b, a);
        return [a, b];
    }

    function new_seed(x0, x1) {
        let a = parseInt(x0);
        let b = parseInt(x1);
        let aux = a * b;
        let semilla = aux.toString();

        if (semilla.length < n) {
            semilla = "0".repeat(n - semilla.length) + semilla;
        }

        return semilla;
    }

    // Función principal exportable
    function productosMedios(semillaX0, semillaX1, iter) {
        // Reiniciamos las variables
        iteraciones = iter;
        let Randoms = [];
        
        if (posible(semillaX0, semillaX1)) {
            [semillaX0, semillaX1] = igualar_D_semillas(semillaX0, semillaX1);
            n = semillaX0.length;
            
            for (let i = 0; i < iteraciones; i++) {
                let s1 = new_seed(semillaX0, semillaX1);
                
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
                
                semillaX0 = semillaX1;
                semillaX1 = SEED;
            }
        }
        
        return Randoms;
    }
    
    // Exponemos solo la función que necesitamos
    return productosMedios;
})();

// Hacemos la función disponible globalmente
window.productosMedios = ProductosMedios;