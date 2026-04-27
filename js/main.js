// 1. Crear un objeto Persona
// Enunciado:
// Crea un objeto persona que tenga las propiedades: nombre, edad, y ciudad. Luego, imprime cada propiedad por separado en la consola.

const persona = {
    nombre: "Eduardo",
    edad: 20,
    ciudad: "Chiclayo",
};

console.log(persona)


// 2. Modificar propiedades
// Enunciado:
// A partir del objeto persona anterior, cambia el valor de la propiedad ciudad y añade una nueva propiedad llamada profesión. Luego, imprime el objeto actualizado en la consola.


persona.ciudad = "Lima";
persona.profesion = "mensajero";

console.log(persona);


// 3. Objeto Libro
// Enunciado:
// Crea un objeto llamado libro con las propiedades titulo, autor, y añoPublicacion. Añade un método llamado resumen que devuelva una cadena con un resumen del libro. Ejemplo de salida: "El libro 'Cien años de soledad' fue escrito por Gabriel García Márquez en 1967."


const libro = {
    titulo: "La palabra del mudo",
    autor: "Julio Ramón Ribeyro",
    anioPublicacion: 1973,

    resumen: function () {
        return `El libro "${this.titulo}" fue escrito por ${this.autor} en ${this.anioPublicacion}.`;
    }
};

console.log(libro.resumen());


// 4. Array de objetos
// Enunciado:
// Crea un array llamado estudiantes que contenga tres objetos. Cada objeto debe representar un estudiante con las propiedades: nombre, edad, y notaFinal. Luego, recorre el array e imprime el nombre y la nota final de cada estudiante.


estudiantes = [
    { nombre: "Jesús", edad: 20, notaFinal: 9 },
    { nombre: "María", edad: 18, notaFinal: 8 },
    { nombre: "Judas", edad: 19, notaFinal: 5 },
];

estudiantes.forEach(estudiante => {
    console.log(`Nombre: ${estudiante.nombre}, Nota Final: ${estudiante.notaFinal}`);
});


// 5. Método para calcular la edad
// Enunciado:
// Crea un objeto persona con las propiedades nombre, anioNacimiento, y un método llamado calcularEdad que devuelva la edad actual de la persona basado en el año de nacimiento.


personaExp1 = {
    nombre: "Aldo",
    anioNacimiento: 1987,

    calcularEdad: function () {
        const anioActual = new Date().getFullYear();
        return anioActual - personaExp1.anioNacimiento;
    }
};


console.log(`${personaExp1.nombre} tiene ${personaExp1.calcularEdad()} años.`)


//6. Objeto Coche
//Enunciado:
//Crea un objeto llamado coche con las propiedades marca, modelo, año y velocidadActual. Añade un método acelerar que incremente la velocidad actual en 10 unidades y otro método frenar que disminuya la velocidad actual en 10 unidades. Asegúrate de que la velocidad no sea negativa.


const coche = {
    marca: "BYD",
    modelo: "modelo increible",
    anioCoche: 2026,
    velocidadCoche: 200,

    acelerar: function () {
        this.velocidadCoche += 10;
        console.log(`Acelerando... Nueva velocidad: ${this.velocidadCoche}`);
    },
    frenar: function () {
        if (this.velocidadCoche >= 10) {
            this.velocidadCoche -= 10;
            console.log(`Frenando... Nueva velocidad: ${this.velocidadCoche}`);

        } else {
            this.velocidadCoche = 0;
            console.log("El coche se ha detenido completamente.");
        }
    }
};

coche.acelerar();
coche.frenar();


// 7. Recorrer un objeto
// Enunciado:
//Crea un objeto producto con las propiedades nombre, precio, cantidad. Usa un ciclo for...in para imprimir todas las propiedades y sus valores.


const producto = {
    nombre: "zapatilla",
    precio: 20,
    cantidad: 2000,
}

for (const propiedad in producto) {
    console.log(`${propiedad}: ${producto[propiedad]}`);
}


//8. Contar propiedades
//Enunciado:
//Crea un objeto animal con al menos cinco propiedades.Luego, escribe una función que cuente y devuelva el número de propiedades que tiene el objeto.


const animal = {
    nombre: "Caramelo",
    raza: "mestizo",
    edad: 8,
    esAmigable: true,
    habilidades: ["sentarse", "pedir premios"]
}

function enumerarPropiedades(objeto) {
    const claves = Object.keys(objeto);
    return claves.length;
}

const total = enumerarPropiedades(animal);
console.log(`El animal tiene ${total} propiedades.`);


//9. Objeto dentro de otro objeto
//Enunciado:
//Crea un objeto empresa que tenga las propiedades nombre y direccion. La propiedad direccion debe ser otro objeto con calle, ciudad, y codigoPostal. Luego, accede a las propiedades del objeto anidado e imprímelas.


const empresa = {
    nombreEmpresa: "Godog",
    direccion: {
        calle: "Avenida Gregorio Escobedo 532",
        ciudad: "Lima",
        codigoPostal: 15076,
    }
}

function resumenEmpresa(empresa) {
    return `La empresa es ${empresa.nombreEmpresa} y su dirección es ${empresa.direccion.calle}, ${empresa.direccion.ciudad}, ${empresa.direccion.codigoPostal}.`;
}

console.log(resumenEmpresa(empresa));


//10. Añadir métodos a objetos
//Enunciado:
//Crea un objeto cuentaBancaria con las propiedades titular, saldo. Añade métodos depositar y retirar que modifiquen el saldo según sea necesario. El método retirar debe asegurarse de que no se pueda retirar más dinero del que hay disponible.


const cuentaBancaria = {
    titular: "Ernesto",
    saldo: 1000,

    depositoEfectivo: function (cantidad) {
        const saldoAnterior = this.saldo;
        this.saldo += cantidad;
        return { operacion: "Depósito", anterior: saldoAnterior, nuevo: this.saldo };
    },

    retiroEfectivo: function (cantidad) {
        const saldoAnterior = this.saldo;
        if (cantidad <= this.saldo) {
            this.saldo -= cantidad;
            return {
                operacion: "Retiro",
                anterior: saldoAnterior,
                nuevo: this.saldo,
                estado: "Éxito"
            };
        } else {
            return {
                operacion: "Retiro",
                anterior: saldoAnterior,
                nuevo: this.saldo,
                estado: "Fondos insuficientes"
            };
        }
    }
};

const res1 = cuentaBancaria.depositoEfectivo(500);
console.log(`Estado tras ${res1.operacion}: Saldo inicial ${res1.anterior} -> Saldo final ${res1.nuevo}`);

const res2 = cuentaBancaria.retiroEfectivo(2000);
console.log(`Estado tras ${res2.operacion}: Saldo inicial ${res2.anterior} -> Resultado ${res2.estado} (Saldo final: ${res2.nuevo})`);

const res3 = cuentaBancaria.retiroEfectivo(500);
console.log(`Estado tras ${res3.operacion}: Saldo inicial ${res3.anterior} -> Saldo final ${res3.nuevo}`);

