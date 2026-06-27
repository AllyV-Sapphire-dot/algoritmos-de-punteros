// invitados.js

// Lista de invitados ordenada alfabéticamente
const listaInvitados = [
    "Alberto",
    "Ana",
    "Carlos",
    "Diana",
    "Eduardo",
    "Esteban",
    "Fernando"
];

// Función que implementa el algoritmo de los dos punteros
export const encontrarParMismaInicial = () => {
    // Inicializamos los dos punteros en posiciones consecutivas usando let
    let punteroIzquierdo = 0;
    let punteroDerecho = 1;

    // El ciclo continúa mientras el puntero derecho no se salga del arreglo
    while (punteroDerecho < listaInvitados.length) {
        const invitado1 = listaInvitados[punteroIzquierdo];
        const invitado2 = listaInvitados[punteroDerecho];

        // Obtenemos la inicial de cada nombre (primer caracter)
        const inicial1 = invitado1[0].toUpperCase();
        const inicial2 = invitado2[0].toUpperCase();

        // Comparamos si las iniciales coinciden
        if (inicial1 === inicial2) {
            // Si coinciden, devolvemos un objeto con el par encontrado
            return {
                encontrado: true,
                pareja: [invitado1, invitado2]
            };
        }

        // Si no coinciden, avanzamos ambos punteros una posición hacia adelante
        punteroIzquierdo++;
        punteroDerecho++;
    }

    // Si salimos del ciclo, significa que recorrimos todo el arreglo sin encontrar coincidencias
    return {
        encontrado: false,
        pareja: []
    };
};