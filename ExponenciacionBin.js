/**
 * Implementación de Exponenciación Binaria (Square-and-Multiply)
 */

function calcularExponenciacionBinaria(M, e, n) {
    // Convertimos todo a BigInt para máxima precisión e
    let base = BigInt(M);
    let exponente = BigInt(e);
    let modulo = BigInt(n);

    if (modulo === 1n) return 0n;

    let resultado = 1n;
    base = base % modulo;

    console.log(`Robert Roa Karla Guadalupe`);
    console.log(`--- Iniciando cálculo para ${M}^${e} mod ${n} ---`);
    
    // El bucle procesa el exponente bit a bit (de derecha a izquierda)
    while (exponente > 0n) {
        // Si el bit actual es 1 (e_i = 1), multiplicamos el resultado actual por la base
        if (exponente % 2n === 1n) {
            resultado = (resultado * base) % modulo;
            console.log(`Bit 1 : Multiplicando ->  ${resultado}`);
        } else {
            console.log(`Bit 0 : Al cuadrado`);
        }

        // Paso Ca: Elevar la base al cuadrado para la siguiente posición binaria
        base = (base * base) % modulo;
        
        // Desplazar el exponente un bit a la derecha
        exponente = exponente / 2n;
    }

    return resultado;
}

const miBase = "2"; 
const miExponente = "1234"; 
const miModulo = "789"; 

const final = calcularExponenciacionBinaria(miBase, miExponente, miModulo);

console.log("-----------------------------------------");
console.log(`RESULTADO FINAL: ${final}`); 
console.log("-----------------------------------------");