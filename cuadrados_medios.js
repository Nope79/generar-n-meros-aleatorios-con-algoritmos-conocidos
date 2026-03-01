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

    function cuadradosMedios(x0, iter) {
        n = x0.length;
        iteraciones = iter;
        
        let Randoms = [];
        
        if (x0.length > 3) {
            for (let i = 0; i < iteraciones; i++) {
                let s1 = new_seed(x0);
                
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
    
    return cuadradosMedios;
})();

window.cuadradosMedios = CuadradosMedios;