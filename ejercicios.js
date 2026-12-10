// =====================================================
// BLOQUE 1 · Declarar y llamar funciones
// =====================================================

function ejercicio1_6() {
    // Una funcion es un tipo de dato mas, se puede declarar dentro de otra funcion 
    // y que solo se pueds acceder desde ella
    const precioFinal = function (precio, iva = 21) {
        return precio + precio * iva / 100;
    }

    console_log("--- Ejercicio 1.6 ---");
    console_log(`precioFinal(100) → ${precioFinal(100)}`);
    console_log(`precioFinal(100, 10) → ${precioFinal(100, 10)}`);
    console_log(`precioFinal(100, 0) → ${precioFinal(100, 0)}`); // El 0 llega como argumento, así que NO se usa el valor por defecto
    
    // Esta funcion no tiene return, si la llamamos desde fuera, la ejecutaremos y recibiremos undefined
}

function ejercicio1_7() {
    const esPar = function (n) {
        return n % 2 === 0;
    }

    console_log("--- Ejercicio 1.7 ---");
    console_log(`esPar(4) → ${esPar(4)}`);
    console_log(`esPar(7) → ${esPar(7)}`);
    console_log(`esPar(0) → ${esPar(0)}`);
}

function ejercicio1_8() {
    const maximoDe = function (...numeros) {
    if (numeros.length === 0) {
        return null;
    }
    let mayor = numeros[0];
    for (const n of numeros) {
        if (n > mayor) {
            mayor = n;
        }
    }
    return mayor;
    }

    console_log("--- Ejercicio 1.8 ---");
    console_log(`maximoDe(3, 9, 2) → ${maximoDe(3, 9, 2)}`);
    console_log(`maximoDe(-5, -1, -8) → ${maximoDe(-5, -1, -8)}`);
    console_log(`maximoDe() → ${maximoDe()}`);
}

function ejercicio1_9() {
    // En cada return termina la función, no hace falta elses
    function precioEntrada(edad) {
        if (typeof edad !== "number" || Number.isNaN(edad) || edad < 0) return null;
        if (edad < 4) return 0;
        if (edad < 18) return 5;
        if (edad >= 65) return 4;
        return 9;
    }

    console_log("--- Ejercicio 1.9 ---");
    for (const edad of [2, 4, 17, 18, 64, 65, -3, "20"]) {
        console_log(`precioEntrada(${aTexto(edad)}) → ${precioEntrada(edad)}`);
    }
}

function ejercicio1_10() {
    function volumenCaja(largo, ancho = largo, alto = ancho) {
        return largo * ancho * alto;
    }

    console_log("--- Ejercicio 1.10 ---");
    console_log(`volumenCaja(2) → ${volumenCaja(2)}`);         // cubo de lado 2
    console_log(`volumenCaja(2, 3) → ${volumenCaja(2, 3)}`);   // prisma de base cuadrada 3x3 y largo 2
    console_log(`volumenCaja(2, 3, 4) → ${volumenCaja(2, 3, 4)}`); // ortoedro de 2x3x4
}

function ejercicio1_11() {
    const convertirTemperatura = function (grados, unidad = "C") {
        if (typeof grados !== "number") return null;
        if (unidad === "C") return (grados * 9 /5) + 32;
        if (unidad === "F") return (grados - 32) * 5 / 9;
        return null;
    }

    console_log("--- Ejercicio 1.11 ---");
    console_log(`Convertir 18 C: ${convertirTemperatura(18)}`);
    console_log(`Convertir 135 K: ${convertirTemperatura(135, "F")}`);
    console_log(`Convertir 0 C: ${convertirTemperatura("texto")}`);
    console_log(`Convertir 0 C: ${convertirTemperatura(18, "c")}`);

}

function ejercicio1_12() {

}

function ejercicio1_13() {

}

function ejercicio1_14() {

}

function ejercicio1_15() {
    const validarContrasena = function (texto) {
        if (texto.length < 8) return "CORTO";

        let tieneNumerico, tieneMayuscula = false;
        for (const c of texto) {
            if (!isNaN(Number(c))) {
                tieneNumerico = true;
            }
            if (c == c.toUpperCase) {
                tieneMayuscula = true;
            }
            if (tieneMayuscula && tieneNumerico) break;
        }

        if (!tieneNumerico) return "No tiene numeros";
        if (!tieneMayuscula) return "No tiene mayuscula";
        return "OK";
    }

    console_log("--- Ejercicio 1.15 ---");
    console_log(`Validar contraseña: ABC ${validarContrasena("ABC")}`);
    console_log(`Validar contraseña: ABCDEFGHI ${validarContrasena("ABCDEFGHI")}`);
    console_log(`Validar contraseña: 9abcdefghy ${validarContrasena("9abcdefghy")}`);
    console_log(`Validar contraseña: Ibaiondo2 ${validarContrasena("Ibaiondo2")}`);
}
