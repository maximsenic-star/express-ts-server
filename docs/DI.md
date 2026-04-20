// DI dependency injection
// Example 1 - на примере функций
// первый файл
function sum(a: number, b:number){
return a + b;
}

// второй файл в Калькулятор
type Operation = (a: number, b:number) => number;

function calculator(a: number, b:number, operation: Operation){
return operation(a, b);
}

const res = calculator(9, 10, sum);
console.log(res);

// пример 2 на примере class
interface Transport {
drive(): void;
}
class SBahn implements Transport {
drive(){
console.log("Go with S-Bahn");
}
}
class Student {
transport: Transport;
constructor(transport: Transport){
this.transport = transport;
}
goToUni(){
this.transport.drive()
}
}

class Bus implements Transport {
drive(){
console.log("Drive with bus")
}
}

// создали программу - wire together
const s41 = new SBahn();
const bus147 = new Bus();

const piter = new Student(bus147);
piter.goToUni()

// получается, что все зависит от интерфейса Transport
// а не друг от друга

// coupling - когда части программы зависят друг от друга
// loose coupling - когда не зависимы или почти не зависимы

// Clean architecture R.Martin
// Designing Data-Intese Applications Martin Kleppman
// Грокаем алгоритмы - патерны алгоритмов
// Introduction to algorithms - Carmen, Leiseson, Rivest, Stein
