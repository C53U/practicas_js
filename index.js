
console.log("hola mundo")

function pesos(){
    let InputValores = document.getElementById("pesos").value 
    let dolar = 20
    let resultado = document.getElementById("resultado")

    console.log(InputValores / dolar)

    resultado.innerHTML = " Dolares: " + (InputValores / dolar)
}


function visible(){
    let x = document.getElementById("Imagen")
    console.log(x)
    if(x.style.display === "none"){
        x.style.display = "block"
    } else {
        x.style.display === "none"
    }
}


let y = Math.floor(Math.random() * 10 + 1);
let adivinacion = 1;

function adivinaM(){
    let x = document.getElementById("adivina").value 
    if(x == y){
        console.log (`${x} y ${y}`)
        document.getElementById("ReAdivinador").innerHTML = `Acertaste el número ${x}`
    } else if ( x > y){
        adivinacion++;
        document.getElementById("ReAdivinador").innerHTML = ` Intenta con un número más pequeño que ${x}`
    } else {
        adivinacion++;
        document.getElementById("ReAdivinador").innerHTML = ` Intenta con un número más grande que ${x}`
    }
}