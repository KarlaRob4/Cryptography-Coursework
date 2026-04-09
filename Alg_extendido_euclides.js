/**
 * Calcula el MCD y los coeficientes x e y tales que: ax + by = MCD(a, b)
 * @param {number} a 
 * @param {number} b 
 * @returns {Object} Un objeto con el gcd, x, e y.
 */
function algoritmoExtendidoEuclides(a, b) {
    let x = 0, y = 1, u = 1, v = 0;
    
    while (a !== 0) {
        let q = Math.floor(b / a);
        let r = b % a;
        
        // Actualizamos coeficientes para x e y
        let m = x - u * q;
        let n = y - v * q;
        
        // Desplazamos los valores para la siguiente iteración
        b = a;
        a = r;
        x = u;
        y = v;
        u = m;
        v = n;
    }
    
    return {
        gcd: b,
        x: x,
        y: y
    };
}

// Ejemplo de uso:
const a = 331, b = 52;
const resultado = algoritmoExtendidoEuclides(a, b);

console.log(`MCD(${a}, ${b}) = ${resultado.gcd}`);
console.log(`Coeficientes: x = ${resultado.x}, y = ${resultado.y}`);
console.log(`Verificación: ${a}(${resultado.x}) + ${b}(${resultado.y}) = ${a * resultado.x + b * resultado.y}`);