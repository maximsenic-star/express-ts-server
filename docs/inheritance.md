class Animal{
    name: string;
    constructor(name: string){
        this.name = name;
    }
}

// Panda cute
class Panda extends Animal {
    cute: boolean;
    constructor(name: string, cute: boolean){
        super(name);
        this.cute = cute;
    }
}

const pandaPo = new Panda("Po", true);
console.log(pandaPo instanceof Panda);
console.log(pandaPo instanceof Animal);

class Snake extends Animal {
    isPoisonous: boolean;
    constructor(name: string, isPoisonous: boolean){
        super(name);
        this.isPoisonous = isPoisonous;
    }
}