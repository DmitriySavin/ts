let age: number = 16;
// age = "two//error";

let height: number = 160;
let score: number = 10;
let a: number = 10;
let b: number = 50;
let sum = a + b;
console.log(sum);



// type - string


let name: string = 'dima';
let city: string = 'odessa';
console.log(`I like ${city}`);


// type = boolean;

let isStudent: boolean = true;


//  type = any


// let value: any = 10;
// value = true;
// value = 'dima';

// type - unknown;


let value: unknown = "hello";
// console.log(value.toLowerCase());
if (typeof value === 'string') {
    console.log(value.toLowerCase());
}

// type - null

let data: null = null;

// type - undefined;

let bookInfo: undefined = undefined;


//  Tuple (кортеж)

let user: [string, number];

user = ["ted", 25]; //ok
// user = [1 , "343"] //error

// named tuple

let userProfile: [userName: string, email: string];
userProfile = ['artem', 'artem@e.com'];
