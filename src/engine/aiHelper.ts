function helper(help:string): string {
    switch(help) {
        case 'combat':
            return "Ataca a Godzilla cuando este cargando su aliento atomico!";
        case 'escape':
            return "chequea que los propulsores esten en buenas condiciones.";
        default:
            return "analiza tus opciones antes de dar el siguiente paso.";
    }
}