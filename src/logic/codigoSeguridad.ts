export function CodigoSeguridad(): number[] {
    const arr: number[] = [];
    while (arr.length < 10) {
        const n = Math.floor(Math.random() * 5000) * 50 + 1;
        if (n % 50 === 1 && !arr.includes(n)) {
            arr.push(n);
        }
    }
    arr.sort((a, b) => b - a);

    console.log(`Codigo de iniciacion generado: ${arr}`)
    return arr;
}
