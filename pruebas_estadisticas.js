const PruebasEstadisticas = (function () {

    const Z_CRITICOS = {
        0.10: 1.645,
        0.05: 1.96,
        0.01: 2.575
    };

    const tablaChi = {
        0.10: [2.71,4.61,6.25,7.78,9.24,10.64,12.02,13.36,14.68,15.99,17.28,18.55,19.81,21.06,22.31,23.54,24.77,25.99,27.20,28.41,29.62,30.81,32.01,33.20,34.38,35.56,36.74,37.92,39.09,40.26],
        0.05: [3.84,5.99,7.81,9.49,11.07,12.59,14.07,15.51,16.92,18.31,19.68,21.03,22.36,23.68,24.99,26.30,27.59,28.87,30.14,31.41,32.67,33.92,35.17,36.42,37.65,38.89,40.11,41.34,42.56,43.77],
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
        const media = datos.reduce((a,b)=>a+b,0)/n;

        const z = (media - 0.5) / Math.sqrt(1/(12*n));
        const zCritico = Z_CRITICOS[alpha];

        return {
            n,
            media,
            z,
            zCritico,
            pasa: Math.abs(z) < zCritico
        };
    }

    function pruebaVarianza(datos, alpha = 0.05) {

        const n = datos.length;
        const media = datos.reduce((a,b)=>a+b,0)/n;

        const varianza = datos.reduce((acc,val)=>
            acc + Math.pow(val-media,2),0)/(n-1);

        const chi = ((n-1)*varianza)/(1/12);
        const gl = n-1;

        if (gl < 1 || gl > 30) {
            return { error: "Grados de libertad fuera de tabla (1-30)." };
        }

        const chiCritico = tablaChi[alpha][gl-1];

        return {
            n,
            varianza,
            chi,
            chiCritico,
            pasa: chi < chiCritico
        };
    }

    function pruebaUniformidad(datos, k, alpha = 0.05) {

        const n = datos.length;
        const frecuencias = new Array(k).fill(0);

        datos.forEach(v=>{
            let i = Math.floor(v*k);
            if(i===k) i=k-1;
            frecuencias[i]++;
        });

        const esperado = n/k;

        let chi = 0;
        for(let i=0;i<k;i++){
            chi += Math.pow(frecuencias[i]-esperado,2)/esperado;
        }

        const gl = k-1;

        if (gl < 1 || gl > 30) {
            return { error: "Grados de libertad fuera de tabla (1-30)." };
        }

        const chiCritico = tablaChi[alpha][gl-1];

        return {
            n,
            k,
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