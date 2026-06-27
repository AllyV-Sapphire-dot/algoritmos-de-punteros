// app.js

import { encontrarParMismaInicial } from './invitados.js';

const iniciarAsignacionMesa = () => {
    console.log("=== 🍽️ ORGANIZADOR DE MESAS: DOS PUNTEROS ===");
    console.log("Buscando el primer par de invitados consecutivos con la misma inicial...");

    const resultado = encontrarParMismaInicial();

    if (resultado.encontrado) {
        console.log("\n✅ ¡Par ideal encontrado!");
        console.log(`📌 ${resultado.pareja[0]} y ${resultado.pareja[1]} pueden sentarse juntos.`);
        console.log(`Las iniciales coinciden con la letra: "${resultado.pareja[0][0]}" ✨`);
    } else {
        console.log("\n⚠️ No se encontró ningún par de invitados consecutivos con la misma inicial.");
    }
    console.log("=============================================");
};

// Ejecutar la aplicación
iniciarAsignacionMesa();