let numbers: number[] = [1, 2, 3, 4, 5];
// numbers = ["apple" , 2,3,4,5] error

// let fruits: Array<string> = ["apple" , "grape" , "lemon"]
let fruits: string[] = ["apple", "grape", "lemon"];

interface Order {
  email: string;
  total: number;
}

const orders: Order[] = [
  {
    email: "asd@e.com",
    total: 100,
  },
  {
    email: "asd@e.com",
    total: 100,
  },
  {
    email: "asd@e.com",
    total: 100,
  },
  {
    email: "asd@e.com",
    total: 100,
  },
  {
    email: "asd@e.com",
      total: 100,
  },
];

orders.push({
    email: "asd@e.com",
    total: 120
  })



console.log(orders);
