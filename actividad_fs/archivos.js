const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const archivoDatos = 'datos.txt';
const archivoResultado = 'resultado.txt';

let nombres = [];

// Función para pedir nombres
function pedirNombres(cantidad) {
    if (cantidad === 0) {
        procesarDatos();
        return;
    }

    rl.question(`Ingresa un nombre (${6 - cantidad}/5): `, (nombre) => {
        nombre = nombre.trim();

        if (nombre === '') {
            console.log('No puedes dejar vacío');
            return pedirNombres(cantidad);
        }

        nombres.push(nombre);
        pedirNombres(cantidad - 1);
    });
}

// Procesar archivo
function procesarDatos() {
    fs.writeFileSync(archivoDatos, nombres.join('\n'));

    const contenido = fs.readFileSync(archivoDatos, 'utf-8');

    if (contenido.trim() === '') {
        console.log('Archivo vacío');
        rl.close();
        return;
    }

    console.log('\nContenido del archivo:\n');
    console.log(contenido);

    const lista = contenido.split('\n');

    console.log('\nMayúsculas:');
    const mayus = lista.map(n => {
        const upper = n.toUpperCase();
        console.log(upper);
        return upper;
    });

    const total = lista.length;

    const largo = lista.reduce((a, b) => a.length > b.length ? a : b);

    const ordenados = [...lista].sort();

    console.log('\nOrdenados:');
    ordenados.forEach(n => console.log(n));

    console.log('\nTotal:', total);
    console.log('Más largo:', largo);

    const resultado = `
LISTA ORIGINAL
${lista.join('\n')}

MAYUSCULAS
${mayus.join('\n')}

ORDENADOS
${ordenados.join('\n')}

TOTAL
${total}
`;

    fs.writeFileSync(archivoResultado, resultado.trim());

    console.log('\nArchivo resultado.txt creado');

    // 🔍 Búsqueda
    buscarNombre();
}

// Buscar nombre en el archivo
function buscarNombre() {
    rl.question('\nIngresa un nombre para buscar: ', (nombreBuscado) => {

        const lista = fs.readFileSync(archivoDatos, 'utf-8')
            .toLowerCase()
            .split('\n');

        const nombre = nombreBuscado.toLowerCase();

        let contador = 0;

        lista.forEach(n => {
            if (n === nombre) {
                contador++;
            }
        });

        if (contador > 0) {
            console.log(`El nombre "${nombreBuscado}" SÍ fue encontrado.`);
            console.log(`Aparece ${contador} vez(es).`);
        } else {
            console.log(`El nombre "${nombreBuscado}" NO fue encontrado.`);
        }

        rl.close();
    });
}

// Iniciar programa
pedirNombres(5);