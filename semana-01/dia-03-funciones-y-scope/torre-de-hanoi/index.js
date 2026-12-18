function crearContador() {
    let movimientos = 0;

    return {
        incrementar: function () {
            movimientos++;
        },

        valor: function () {
            return movimientos;
        }
    };
}

function hanoi(n, origen, destino, auxiliar, alMover) {
    if (n === 0) {
        return;
    }

    hanoi(n - 1, origen, auxiliar, destino, alMover);

    alMover(n, origen, destino);

    hanoi(n - 1, auxiliar, destino, origen, alMover);
}

function resolverHanoi(n, imprimir) {
    const contador = crearContador();

    hanoi(n, "A", "C", "B", function (disco, origen, destino) {
        contador.incrementar();

        if (imprimir && n <= 10) {
            console.log(`Mover disco ${disco} de ${origen} a ${destino}`);
        }
    });

    console.log(`Total: ${contador.valor()}`);

    console.assert(contador.valor() === 2 ** n - 1);
}

resolverHanoi(3, true);