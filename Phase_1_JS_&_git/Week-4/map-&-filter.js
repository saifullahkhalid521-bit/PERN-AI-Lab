const dates = ["2024-1-10" , "2025-2-20" , "2026-3-30"];
const formattedDates = dates.map(formatDates);

console.log(formattedDates);

function formatDates(element){
  const parts = element.split("-");
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}

const number = [1 ,2 , 3 ,4 ,5];
const double = number.map((elem)=>{
  return elem * 2;
});
console.log(double);
//OR
const Numbers = [2 , 4 , 6 , 8 , 10];
const Double = Numbers.map(square);
function square (elem) {
  return elem * 2;
}
console.log(Double);

const names = ['saif' , 'robot' , 'ego' , 'khalid'];
const namesUpper = names.map((elem)=>{
  return elem.toUpperCase();
});
console.log(namesUpper);


const lele = (elem) =>{
  return elem.toUpperCase();
}
// function lele (elem){
//   return elem.toUpperCase();
// }
const nameUpM = names.map(lele);
console.log(nameUpM);


const numbers = [5 , 10 ,15 , 20];
const squares = numbers.map((elem)=>{
  return elem * 2 ;
});
console.log(squares);

const namesHai = ['saif' , 'robot' , 'ego'];
const nameUpperCase = namesHai.map((elem)=>{
  return elem.toUpperCase();
});
console.log(nameUpperCase);

const prices = [100 , 200 , 300 , 400];
const gstPrices = prices.map((elem)=>{
  return elem + (elem * 0.18);
})
console.log(gstPrices);

const fruits = ["Apple", "Mango", "Banana" , "Orange"];
const indexFruits = fruits.map((elem , index)=>{
  return `${index+1} - ${elem}`;
})
console.log(indexFruits);

const students = [
  {name: 'Saif', marks: 85},
  {name: 'Robot', marks: 72},
  {name: 'Ego', marks: 91},
  {name: 'Khalid', marks: 64},
]

const formatStudents = students.map((elem)=>{
  return `${elem.name} scored ${elem.marks}`;
})
console.log(formatStudents);

const numbersE = [10 , 20 , 30 , 40];
const resultE = numbersE.map(elem => elem + 5 + '😊');
console.log(resultE);


//Filter()

const numberF = [10 , 15 , 20 , 25 , 30 , 35];
const filterNubmer = numberF.filter((elem)=>{
  return elem % 2 === 0;
}) 
console.log(filterNubmer);

const ages = [12 ,18 ,25 , 15 ,30 ,16 ,22];
const ageFilter = ages.filter((elem)=>{
  return elem >= 18;
})
console.log(ageFilter);

const words = ['cat' , 'elephant' , 'dog' , 'giraffe' ,'ant' ,'tiger'];
const filterWordsByLength = words.filter((elem)=>{
  return elem.length > 4 ;
})
console.log(filterWordsByLength);

const mixed = [0, "hello", "", null, 42, undefined, false, "world", NaN];
const filterMixed = mixed.filter(Boolean);
// mixed.filter(element => Boolean(element))
console.log(filterMixed);

const agesF = [12 , 18 , 25 , 30 , 16 , 22];
const filterAge = agesF.filter((elem)=>{
  return elem > 17;
})
console.log(filterAge);

const studentsF = [
  {name: "Saif" , marks: 85},
  {name: "Robot" , marks: 45},
  {name: "Ego" , marks: 72},
  {name: "Khalid" , marks: 38}
]
const filterStudents = studentsF.filter((elem)=>{
  return elem.marks >= 50;
})
.map(elem => elem.name);
console.log(filterStudents);

const products = [
  {name: "Laptop" , price: 60000},
  {name: "Mouse" , price: 800},
  {name: "Keyboard" , price: 2500},
  {name: "Monitor" , price: 15000},
  {name: "Headphones" , price: 3000}
];
const filterProduct = products.filter((elem)=>{
  return elem.price < 5000;
})
console.log(filterProduct);

const users = [
  {name: 'Saif', age: 22, active: true},
  {name: 'Robot', age: 17, active: true},
  {name: 'Ego', age: 25, active: false},
  {name: 'Khlaid', age: 21, active: true}
]
const filterUsers = users.filter((elem)=>{
  return elem.age >= 18 && elem.active === true;
})
console.log(filterUsers);

const fruit = ["Apple", "Banana", "Cherry", "Apricot", "Blueberry"];
const filterFruit = fruit.filter((elem)=>{
  return elem.toLowerCase().startsWith("a")
})
console.log(filterFruit)

//Advanced
const nums = [1 , 2 ,2 , 3 , 4 , 4 ,5 ,1 ];
const filterNums = nums.filter((elem , i)=>{
  return nums.indexOf(elem) === i;
})
console.log(filterNums);

const letters = ["a", "b", "c", "d", "e", "f"];
const filterLetters = letters.filter((elem , i)=>{
  return i % 2 === 0 ;
})
console.log(filterLetters);

//filter and map combo
const orders = [
  { id: 1, total: 120, status: "shipped" },
  { id: 2, total: 80, status: "pending" },
  { id: 3, total: 200, status: "shipped" },
  { id: 4, total: 50, status: "shipped" }
];
// Get IDs of shipped orders over $100 → [1, 3]

const fitlerOrders = orders.filter((elem)=>{
  return elem.total > 100 && elem.status === 'shipped';
}).map((elem)=>{
  return elem.id;
})
console.log(fitlerOrders);


// Build reusable filters
const isEven = n => n % 2 === 0;
const isPositive = n => n > 0;
const isMultipleOf = (n, m) => n % m === 0;

// Then apply: positive even numbers divisible by 3
const numsF = [9 , -2 , 4 , 12 , 18 , 24 , 6];
const result = numsF
  .filter(isPositive)
  .filter(isEven)
  .filter(n => isMultipleOf(n, 3))
  .filter(lol);
console.log(result);

function lol (n) {
  return n > 10;
}

const day1 = [1 , 2 , 3 , 4 , 5];
const Mday1 = day1.map(elem => elem*2);
console.log(Mday1);

const filDay1 = day1.filter(elem => elem % 2 === 0);
console.log(filDay1);

//Map()
const namesM = ["Saif" , "Robot" , "Ego" , "Kahlid"];
console.log(namesM.map(ele => ele.toUpperCase()));

const numsM = [2 , 4 , 6 , 8 , 10];
console.log(numsM.map(ele => ele * 2));

const priceM = [100 , 250 , 500 , 800];
const discounted = priceM.map(ele => ele - (ele / 10));
console.log(discounted);

const usersM = [
  {name: "Saif" , age: 22},
  {name: "Robot" , age: 25},
  {name: "Ego" , age: 19},
]
const onlyName = usersM.map(ele => ele.name);
console.log(onlyName);

const produtsM = [
  {name: "Mouse" , price: 800 , qty: 2},
  {name: "Keyboard" , price: 1500 , qty: 1},
  {name: "USB" , price: 300 , qty: 3},
]
const totalPrice = produtsM.map(ele => {
  return {name: ele.name , total: ele.price * ele.qty}
})
console.log(totalPrice);

// filter()
const numsFlt = [3, 8 , 12 , 5 , 20 , 7];
const great10 = numsFlt.filter(ele => ele > 10);
console.log(great10);

const wordsF = ["apple" , "cat" , "banana" , "dog" , "orange"];
const lgrt4 = wordsF.filter(ele => ele.length > 4);
console.log(lgrt4);

const usersFlt = [
  {name: "Saif" , age: 22 , active: true},
  {name: "Robot" , age: 17 , active: false},
  {name: "Ego" , age: 25 , active: true},
  {name: "Khalid" , age: 16 , active: true},
]
console.log(usersFlt.filter(ele => ele.active === true));

const productsFlt = [
  {name : "Mouse" , price : 800 , sock : 10},
  {name : "Keyboard" , price : 1500 , sock : 0},
  {name : "Monitor" , price : 12000 , sock : 5},
  {name : "USB" , price : 300 , sock : 20},
]
console.log(productsFlt.filter(ele => ele.price > 1000));

const studentsFlt = [
  {name: "Saif" , marks: {maths:85 , physics: 72}},
  {name: "Robot" , marks: {maths:65 , physics: 91}},
  {name: "Ego" , marks: {maths:92 , physics: 88}},
  {name: "Khalid" , marks: {maths:78 , physics: 81}},
]
console.log(studentsFlt.filter(ele => ele.marks.maths >= 80 && ele.marks.physics >= 80));

const priceInINR = [100 , 250 , 500 , 1200];
const priceInINRgst = priceInINR.map((ele)=>{
  return (ele * 0.18) + ele;
})
console.log(priceInINRgst);

const productsF = [
  { name: "Shirt", price: 400, category: "clothing" },
  { name: "Laptop", price: 50000, category: "electronics" },
  { name: "Jeans", price: 900, category: "clothing" },
  { name: "Mobile", price: 15000, category: "electronics" }
];
const clothingProducts = productsF.filter(ele => {
  return ele.category === "clothing";
})
console.log(clothingProducts);

const cartItems = [
  { name: "Shoes", price: 2000, quantity: 2 },
  { name: "Watch", price: 1500, quantity: 1 },
  { name: "Bag", price: 800, quantity: 3 }
];

const cartItemsTotal = cartItems.map(ele => {
  ele["totalPrice"] = (ele.price * ele.quantity);
  return ele;
});
console.log(cartItemsTotal);

const storeProducts = [
  { name: "T-Shirt", price: 500, inStock: true },
  { name: "Jacket", price: 3000, inStock: false },
  { name: "Cap", price: 250, inStock: true },
  { name: "Sneakers", price: 4000, inStock: true },
  { name: "Socks", price: 100, inStock: false }
];
console.log(storeProducts.filter(ele => {
  return ele.inStock === true && ele.price <= 2000;
}))

const products5 = [
  { id: 1, name: "Laptop", price: 1200, inStock: true },
  { id: 2, name: "Phone", price: 800, inStock: false },
  { id: 3, name: "Headphones", price: 150, inStock: true },
  { id: 4, name: "Mouse", price: 40, inStock: true }
];

const productsin500 = products5.filter((ele) => {
  return ele.price < 500;
})
console.log(productsin500);

const productId3 = products5.find(ele => ele.id === 3);
console.log(productId3);

const stockCheck = products5.every(ele => ele.inStock);
console.log(stockCheck);
const somePrdInStk = products5.some(ele => ele.inStock);
console.log(somePrdInStk);

const transform = products5.map(ele => {
  return `${ele.name}:${ele.price}`
})
console.log(transform);

const users1 = [
  { id: 1, name: "rahul" },
  { id: 2, name: "priya" },
  { id: 3, name: "amit" }
];

const mapUser1 = users1.map((ele => {
  return ele.name + " - VIP😊"
}));

console.log(mapUser1);

const user1 = [
  { id: 1, name: "Rahul", isActive: true },
  { id: 2, name: "Priya", isActive: false },
  { id: 3, name: "Amit", isActive: true },
  { id: 4, name: "Neha", isActive: false }
];
const user1Fil = user1.filter((ele => {
  return ele.isActive === true;
}))
console.log(user1Fil);

const arr = [2 , 5 , 8 , 11];
console.log(arr.map((ele) => {
  return ele * 3;
}))

const trm = ["  reliance" , " tcs" , "infy  "];
console.log(trm.map(ele => {
  const ele1 = ele.toUpperCase();
  return ele1.trim(" ");
}))

const users2 = [
  {id:1 , name: "Aarav" , active: true},
  {id:2 , name: "Diya" , active: false},
  {id:3 , name: "Kabir" , active: true}
]
console.log(users2.map((ele) =>{
  return ele.name;
}))

// level 2

const holdings = [
  {symbol: "GOLD" , qty: 10 , avgPrice: 103},
  {symbol: "TATA" , qty: 21 , avgPrice: 130}
];
console.log(holdings.map(ele =>{
   ele.inverted = ele.avgPrice * ele.qty;
  return ele;
}))

const numStr = [1032 , 2732 , 15000];
console.log(numStr.map((ele) => {
  const inFormatter = new Intl.NumberFormat("en-IN");
  return "₹"+inFormatter.format(ele);
}))

const pnlList = [18, -2, 0, 145.5];
const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formattedPnl = pnlList.map((ele) => inrFormatter.format(ele));
console.log(formattedPnl);

// level 3

const prices1 = [100, 200, 300];
const doubled = prices1.map((price) => {
   return price * 2;
});
console.log(doubled);

const symbols = ["GOLD", "TATA"];
const items = symbols.map((sym , index) => { 
 return {ticker: sym, count: index+1} ; 
});
console.log(items);

// ----------------------------------------------------------------------------------------------

const mapArr = [1 , 2 , 3 , 4 , 5];
const mapArrMP = mapArr.map((arr) => {
  return arr * arr ;
})
console.log(mapArrMP);

const charArr = ["rahul" , "priya" , "amit"];
const charArrMP = charArr.map((char) => {
  return char.toUpperCase();
})
console.log(charArrMP);

const numArr = [10 , 25 , 30 , 45 , 60];
const numArrFL = numArr.filter((num) => {
  return num % 2 === 0;
})
console.log(numArrFL);

const numArr1 = [1 , 2 , 3 , 4 , 5 , 6];
const numArr1FL = numArr1.filter((num) => {
  return num > 3 ;
})
console.log(numArr1FL);

// Mediam level

const usersFL = [
  { name: "Rahul", age: 22 },
  { name: "Priya", age: 17 },
  { name: "Amit", age: 25 },
  { name: "Sneha", age: 16 }
];

const usersFLnMP = usersFL.filter((ele) => {
  return ele.age > 18
}).map((ele) => {
  return ele.name;
})
console.log(usersFLnMP);

const numbFL = [1 , 2 , 3 , 4 , 5 , 6 , 7 , 8];
const numbFLnMP = numbFL.filter((ele) => {
  return ele % 2 === 1
}).map((ele) => {
  return ele * 2
})
console.log(numbFLnMP);

const productsFL = [
  { name: "Laptop", price: 50000, inStock: true },
  { name: "Phone", price: 20000, inStock: false },
  { name: "Headphones", price: 2000, inStock: true },
  { name: "Keyboard", price: 1500, inStock: true }
];
const productsFLnMP = productsFL.filter((ele) => {
  return ele.inStock === true;
}).map((ele) => {
  return ele.name;
})
console.log(productsFLnMP);

const productsFLnRD = productsFL.filter((ele) => {
  return ele.inStock === true;
}).reduce((acc , ele) => {
  acc = acc + ele.price; 

  return acc;
} , 0);
console.log(`Total price is : ${productsFLnRD}`);


const wordsMP = [" hello " , " world " , " js "];
const wordsMPtrm = wordsMP.map((ele) => {
  let wod = ele.trim(" ")
  return wod.toUpperCase();
})
console.log(wordsMPtrm);

//Hard level 3//

const studentsFL = [
  { name: "A", marks: 85 },
  { name: "B", marks: 42 },
  { name: "C", marks: 67 },
  { name: "D", marks: 30 },
  { name: "E", marks: 91 }
];
const studensFnM = studentsFL.filter((ele) => {
  return ele.marks >= 50
}).reduce((acc , ele) => {
  acc = acc + ele.marks;
  return acc;
}, 0);
console.log(studensFnM);

const anml = ["cat" , "dog" , "elephant" , "ant"];
const anmlFLnMP = anml.filter((ele) => {
  return ele.startsWith("a");
}).map((ele) => ele.length);
console.log(anmlFLnMP)