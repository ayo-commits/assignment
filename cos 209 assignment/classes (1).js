class Person{
    constructor(name){
        this.name = name;
    }
    greet(){
        return `Hello, my name is ${this.name}`;
    }
}
const human = new Person("John");
console.log(human.greet());
console.log(human.name);
