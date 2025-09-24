//Interfaces                                     When to use interface?
interface A {
    age: Number                               // 1. Extending: Interfaces can be extended multiple times.
}                                             // 2. Declaration merging: If you declare the same interface name in different files/modules, TypeScript merges them.
//                                            3. Implementation with classes: Interfaces work naturally with implements.
interface B {
    school: string
}

interface C extends A,B {
    name: string
}

const student:C = {
    school: "SRKVV",
    name: "Hari",
    age: 25
}

// Types
type a = {
    age: Number
}

type b = {
    school:string
}

type c = a & b & {
    name: string
}

const stud: c = {
    name: "hari",
    age: 25,
    school: "srkvv"
}


/*👉 Use interface if:
You want something to be extendable later.
You’re modeling objects/classes.
You expect other developers to build on your type.

⚖️ Rule of Thumb
Start with interface when modeling objects, classes, or APIs.
Use type when you need unions, primitives, mapped/utility types, or more advanced compositions.
*/