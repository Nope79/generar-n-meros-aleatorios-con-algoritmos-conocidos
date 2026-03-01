const PruebasEstadisticas = (function () {

    const Z_CRITICOS = {
        0.10: 1.645,
        0.05: 1.96,
        0.03: 2.17,
        0.01: 2.575
    };

    const tablaChi = {
        0.10: [2.71,4.61,6.25,7.78,9.24,10.64,12.02,13.36,14.68,15.99,17.28,18.55,19.81,21.06,22.31,23.54,24.77,25.99,27.20,28.41,29.62,30.81,32.01,33.20,34.38,35.56,36.74,37.92,39.09,40.26],
        0.05: [3.84,5.99,7.81,9.49,11.07,12.59,14.07,15.51,16.92,18.31,19.68,21.03,22.36,23.68,24.99,26.30,27.59,28.87,30.14,31.41,32.67,33.92,35.17,36.42,37.65,38.89,40.11,41.34,42.56,43.77],
        0.03: [4.71,7.01,8.76,10.34,11.84,13.28,14.68,16.01,17.32,18.61,19.88,21.13,22.36,23.57,24.77,25.96,27.14,28.30,29.46,30.60,31.74,32.87,33.99,35.10,36.20,37.29,38.38,39.46,40.53,41.65],
        0.01: [6.63,9.21,11.34,13.28,15.09,16.81,18.48,20.09,21.67,23.21,24.72,26.22,27.69,29.14,30.58,32.00,33.41,34.81,36.19,37.57,38.93,40.29,41.64,42.98,44.31,45.64,46.96,48.28,49.59,50.89]
    };

    function parsearDatos(texto) {
        const numeros = texto
            .split(/[\s,]+/)
            .map(x => parseFloat(x))
            .filter(x => !isNaN(x));

        for (let num of numeros) {
            if (num < 0 || num > 1) return null;
        }

        return numeros;
    }

    function pruebaMedia(datos, alpha = 0.05) {

        const n = datos.length;

        if (n < 2) {
            return { error: "Se necesitan al menos 2 datos." };
        }

        const media = datos.reduce((a,b)=>a+b,0)/n;

        const zCritico = Z_CRITICOS[alpha];

        if (!zCritico) {
            return { error: "Alpha no válido. Use 0.10, 0.05, 0.03 o 0.01" };
        }

        const factor = Math.sqrt(1/(12*(n-1)));

        const limiteInferior = 0.5 - zCritico * factor;
        const limiteSuperior = 0.5 + zCritico * factor;

        return {
            n,
            media,
            limiteInferior,
            limiteSuperior,
            zCritico,
            pasa: media >= limiteInferior && media <= limiteSuperior
        };
    }

    function gamma(z) {
        const g = 7;
        const C = [
            0.99999999999980993,
            676.5203681218851,
            -1259.1392167224028,
            771.32342877765313,
            -176.61502916214059,
            12.507343278686905,
            -0.13857109526572012,
            9.9843695780195716e-6,
            1.5056327351493116e-7
        ];

        if (z < 0.5) {
            return Math.PI / (Math.sin(Math.PI*z) * gamma(1-z));
        }

        z -= 1;
        let x = C[0];

        for (let i = 1; i < g + 2; i++) {
            x += C[i] / (z + i);
        }

        const t = z + g + 0.5;

        return Math.sqrt(2*Math.PI) * Math.pow(t, z+0.5) * Math.exp(-t) * x;
    }

    function chiCDF(x, k) {
        const steps = 1000;
        const h = x / steps;
        let sum = 0;

        for (let i = 1; i <= steps; i++) {
            const t = i * h;
            sum += Math.pow(t, k/2 - 1) * Math.exp(-t/2);
        }

        return (h * sum) / (Math.pow(2, k/2) * gamma(k/2));
    }

    function chiInvExcel(p, gl) {

        let low = 0;
        let high = gl * 10;
        let mid;

        for (let i = 0; i < 60; i++) {
            mid = (low + high) / 2;
            const cdf = chiCDF(mid, gl);

            if (cdf < p) {
                low = mid;
            } else {
                high = mid;
            }
        }

        return mid;
    }

    function pruebaVarianza(datos, alpha = 0.05) {

        const n = datos.length;
        if (n < 2) return { error: "Mínimo 2 datos." };

        const media = datos.reduce((a,b)=>a+b,0)/n;

        const varianza = datos.reduce((acc,val)=>
            acc + Math.pow(val-media,2),0)/(n-1);

        const gl = n - 1;
        const alphaMedio = alpha / 2;

        const chiInf = chiInvExcel(alphaMedio, gl);
        const chiSup = chiInvExcel(1 - alphaMedio, gl);

        const limiteInferior = chiInf / (12 * gl);
        const limiteSuperior = chiSup / (12 * gl);

        return {
            n,
            gl,
            varianza,
            chiInf,
            chiSup,
            limiteInferior,
            limiteSuperior,
            pasa: varianza > limiteInferior && varianza < limiteSuperior
        };
    }

    function pruebaUniformidad(datos, k, alpha = 0.05) {

        if (!Array.isArray(datos) || datos.length === 0) {
            return { error: "No hay datos válidos." };
        }

        if (!Number.isInteger(k) || k < 2) {
            return { error: "k debe ser entero >= 2." };
        }

        if (!tablaChi[alpha]) {
            return { error: "Alpha no válido en tabla Chi." };
        }

        const n = datos.length;
        const frecuencias = new Array(k).fill(0);

        const ancho = 1 / k;

        datos.forEach(v => {

            for (let i = 0; i < k; i++) {

                const limiteInferior = i * ancho;
                const limiteSuperior = (i + 1) * ancho;

                if (i === k - 1) {
                    if (v >= limiteInferior && v <= limiteSuperior) {
                        frecuencias[i]++;
                        break;
                    }
                } else {
                    if (v >= limiteInferior && v < limiteSuperior) {
                        frecuencias[i]++;
                        break;
                    }
                }
            }

        });

        const esperado = n / k;

        let chi = 0;
        for (let i = 0; i < k; i++) {
            chi += Math.pow(frecuencias[i] - esperado, 2) / esperado;
        }

        const gl = k - 1;

        if (gl < 1 || gl > 30) {
            return { error: "Grados de libertad fuera de tabla (1-30)." };
        }

        console.log("Frecuencias:", frecuencias);
        console.log("Esperado:", esperado);
        console.log("Chi:", chi);

        const chiCritico = tablaChi[alpha][gl - 1];

        return {
            n,
            k,
            frecuencias,
            esperado,
            chi,
            chiCritico,
            pasa: chi < chiCritico
        };
    }

    return {
        parsearDatos,
        pruebaMedia,
        pruebaVarianza,
        pruebaUniformidad
    };

})();

window.PruebasEstadisticas = PruebasEstadisticas;