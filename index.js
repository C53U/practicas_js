
// Objeto declardo de forma literal
let empleado = {
    // key: value
    nombre: "Dany", 
    edad: 28,
    ocupacion: "Developer",
    informacion: function(){
        console.log('Hola me llamo: ' + this.nombre + 'tengo' + this.edad + ' y me dedico a:' + this.ocupacion)
    }

}

empleado.informacion()


// Objeto a través de clase - constructores

class calculadora{
    constructor(n1, n2){
        this.n1 = n1;
        this.n2 = n2;
    }

    // getters (get - obtener - lectura) y setters (set - editar - escritura)

    get suma(){
        return this.n1 + this.n2;
    }
    
    get resta(){
        return this.n1 - this.n2;
    }

    get multiplicacion(){
        return this.n1 * this.n2
    }

    get division(){
        return this.n1 / this.n2;
    }
}

const operacion = new calculadora(5,15)
console.log(operacion.suma)
console.log(operacion.resta)
console.log(operacion.multiplicacion)
console.log(operacion.division)

// Extender propiedades de una clase a otra : Jerarquía de clases 

class Animal{
    constructor(nombre){
        this.nombre = nombre;
    }

    caminar() {
        console.log(this.nombre + "sale corriendo")
    }
}

const animalito = new Animal("Rex ")
animalito.caminar()

// Se extienden propiedades de la clase padre Animal a nuestra clase Perror
class Perro extends Animal {
    constructor(nombre, raza, edad){
        super(nombre);
        this.edad = edad;
        this.raza = raza;
    }

    ladra(){
        super.caminar()
        console.log(` Mi nombre es ${this.nombre}, ${this.raza} con esta edad ${this.edad}, está ladrando`)
        
    }
}

const miPerro = new Perro("Rex", "Pastor Aleman", 22)
miPerro.ladra()