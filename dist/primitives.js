"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let age = 16;
// age = "two//error";
let height = 160;
let score = 10;
let a = 10;
let b = 50;
let sum = a + b;
console.log(sum);
// type - string
let name = 'dima';
let city = 'odessa';
console.log(`I like ${city}`);
// type = boolean;
let isStudent = true;
//  type = any
// let value: any = 10;
// value = true;
// value = 'dima';
// type - unknown;
let value = "hello";
// console.log(value.toLowerCase());
if (typeof value === 'string') {
    console.log(value.toLowerCase());
}
// type - null
let data = null;
// type - undefined;
let bookInfo = undefined;
//  Tuple (кортеж)
let user;
user = ["ted", 25]; //ok
// user = [1 , "343"] //error
// named tuple
let userProfile;
userProfile = ['artem', 'artem@e.com'];
//# sourceMappingURL=primitives.js.map