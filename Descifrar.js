/**
 * Encuentra el inverso multiplicativo modular de 'a' mod 'n'
 * Utiliza el Algoritmo de Euclides Extendido.
 */
function inversoModular(a, n) {
    let t = 0, newt = 1;
    let r = n, newr = a;

    while (newr !== 0) {
        let cociente = Math.floor(r / newr);
        [t, newt] = [newt, t - cociente * newt];
        [r, newr] = [newr, r - cociente * newr];
    }

    if (r > 1) return null; // 'a' no es invertible (no son coprimos)
    if (t < 0) t = t + n;   // Asegurar que el resultado sea positivo
    return t;
}

/**
 * Resuelve la ecuación x = (X - beta) * inv(alfa) mod n
 */
function descifrar(X, beta, alfa, n) {
    // 1. Hallar el inverso de alfa mod n
    const alfaInv = inversoModular(alfa, n);

    if (alfaInv === null) {
        return "Error: alfa no tiene inverso modular. No se puede descifrar.";
    }

    // 2. Aplicar la fórmula: x = (X - beta) * alfaInv mod n
    // Sumamos 'n' antes del módulo para manejar resultados negativos de (X - beta)
    let x = ((X - beta) * alfaInv) % n;
    
    return x < 0 ? x + n : x;
}

// Ejemplo de uso:
const X = 22;    // Valor cifrado
const beta = 17;  // Desplazamiento
const alfa = 19;  // Factor multiplicativo
const n = 26;    // Tamaño del alfabeto (ej. A-Z)

console.log(`El valor descifrado x es: ${descifrar(X, beta, alfa, n)}`);