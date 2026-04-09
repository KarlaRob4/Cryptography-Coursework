/**
 * Calcula el Máximo Común Divisor (MCD) usando el Algoritmo de Euclides.
 * @param {number} a - Primer número entero.
 * @param {number} b - Segundo número entero.
 */
function mcdEuclides(a, b) {
    // Math.abs convierte el número a positivo. Es vital porque el MCD 
    // se calcula sobre magnitudes, ignorando el signo negativo.
    a = Math.abs(a);
    b = Math.abs(b);
    // El ciclo se repite mientras el divisor (b) no sea cero.
    // El algoritmo se detiene cuando la división es exacta (residuo 0).
    while (b !== 0) {
        // Obtenemos el resto de la división entera entre 'a' y 'b'.
        let r = a % b; 
        // Imprimimos la representación: Dividendo = Cociente(Divisor) + Residuo
        // Math.floor(a / b) nos da cuántas veces cabe 'b' en 'a' de forma entera.
        console.log(`${a} = ${Math.floor(a / b)}(${b}) + ${r}`);
        // REASIGNACIÓN CLAVE:
        // El divisor actual (b) se convierte en el nuevo dividendo (a).
        a = b;
        // El residuo actual (r) se convierte en el nuevo divisor (b).
        b = r;
    }
    // Al salir del bucle, 'a' contiene el último divisor que no fue cero.
    return a;
}
// Bloque de prueba
const num1 = 13;
const num2 = 26;
// Llamamos a la función y mostramos el resultado final.
console.log(`El MCD es: ${mcdEuclides(num1, num2)}`);