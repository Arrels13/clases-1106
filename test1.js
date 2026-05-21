function analizarTemperaturas() {
    let menoresCero = 0;
    let igualesCero = 0;
    let mayoresCero = 0;

    while (true) {
        
        let entrada = prompt("Ingrese una temperatura (99 o -99 para terminar):");
        
      
        let temp = Number(entrada);

        
        if (temp === 99 || temp === -99) {
            break;
        }

        if (temp < 0) {
            menoresCero++;
        } else if (temp === 0) {
            igualesCero++;
        } else if (temp > 0) {
            mayoresCero++;
        }
    }

    
    alert("Temperaturas menores que 0°: " + menoresCero +
          "\nTemperaturas iguales a 0°: " + igualesCero +
          "\nTemperaturas mayores que 0°: " + mayoresCero);
}


analizarTemperaturas();
