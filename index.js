let canasta = ["manzana", "pera", "mango", "uvas", false, 16]

//let canasta = [0, 1, 2, 3, 4, 5]

console.log(canasta.length)

// Función declarada de forma clásica
// canasta.forEach(function(elemento, indice){
//     console.log(elemento,indice)
// })

// Array function
 canasta.forEach((elemento, indice) => {
     console.log(elemento,indice)
 })


canasta.splice([4])
console.log(canasta)

let primero = canasta[0]
console.log(primero)

let nuevoElemento = canasta.push("naranja")
console.log(canasta)

let agregarAlInicio = canasta.unshift("Fresa")
console.log(canasta)

let eliminarUnElementInicio = canasta.shift()
console.log(canasta)


let estanteLibros = []

// Libros: titulo, autor, año

function agregarLibros(titulo, autor, anio){
    estanteLibros.push({titulo,autor, anio})
}

function imprimir(){
    console.log(estanteLibros)
}

agregarLibros("Cien años de soledad", "Gabriel G. Marquez", 1982)
agregarLibros("Aura", "Carlos Fuentes", 1962)
imprimir()

console.log(estanteLibros[0])

console.log(estanteLibros[0].titulo)
console.log(estanteLibros[0].anio)

console.log(estanteLibros[1].titulo)

