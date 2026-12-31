let coches = [
    {
        marca: "Toyota",
        modelo: "Corolla",
        anio: 2025
    },
    {
        marca: "Nissan",
        modelo: "Versa",
        anio: 2016
    }
]

// Clave: Es como si asignaramos el nombre de una variable
localStorage.setItem("Lista", JSON.stringify(coches))
let recibirString = localStorage.getItem("Lista")
 console.log(recibirString)
 console.log(typeof(recibirString))
 let convertir = JSON.parse(recibirString)
 console.log(convertir)

// --- Estructura basica
//  function guardarDatos(){
//     localStorage.nombre = document.getElementById("nombre").value;
//     localStorage.telefono = document.getElementById("telefono").value;
//  }

//  function recuperarDatos(){
//   if ((localStorage.nombre != undefined)) && (localStorage.telefono != undefined)) {
//     document.getElementById("datos").innerHTML = "Nombre" + localStorage.nombre + "Telefono" + localStorage.telefono;
//   } else {
//     document.getElementById("datos").innerHTML = "No has introducido tu nombre y telefono";
//   }
//  }

// function recuperarDatos(){
//     document.getElementById("datos").innerHTML = "Nombre" + localStorage.nombre + "Telefono" + localStorage.telefono;
//  }


// -- Estructura Compleja
 function guardarDatos(){
    let datosNombre = document.getElementById("nombre").value;
    let datosTelefono = document.getElementById("telefono").value;

    let Values = ({
        "nombre": datosNombre,
        "telefono": datosTelefono
    })

    let datos = JSON.parse(localStorage.getItem('clientes')) ? JSON.parse(localStorage.getItem('clientes')) : []
    datos.push(Values)
    localStorage.setItem("clientes", JSON.stringify(datos))
 }


function recuperarDatos(){
    let mostrar = getElementById("datos")
    let datos = JSON.parse(localStorage.getItem('clientes')) ? JSON.parse(localStorage.getItem('clientes')) : []
     mostrar.innerHtml = `
      datos.
     
     
     `

}