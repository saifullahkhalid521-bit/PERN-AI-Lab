//find() method questions solving
//Level One
const nums = [3 ,7 ,12 , 5 ,20 ,15];
const findNums = nums.find(elem => elem > 10);
console.log(findNums);

const words = ["apple" , "banana" , "cherry" , "bluebery" , "avocado"];
const findWords = words.find(elem => elem.startsWith('b'));
console.log(findWords);

const numsN = [5 , 8 , -3 , 10 , -7 , 2];
const findnumsN = numsN.find(elem => elem < 0);
console.log(findnumsN);

//Level 2
const users = [
  {name: "Alice" , age: 25},
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 22 }
]
const findUser = users.find(elem => elem.name === "Charlie");
console.log(findUser);

const products = [
  { name: "Book", inStock: true },
  { name: "Pen", inStock: true },
  { name: "Laptop", inStock: false },
  { name: "Mouse", inStock: false }
];
const findProduct = products.find(elem => elem.inStock === false);
console.log(findProduct);

const students = [
  { name: "Sam", score: 78 },
  { name: "Rita", score: 92 },
  { name: "Tom", score: 88 },
  { name: "Zara", score: 95 }
];
const findStudent = students.find(elem => elem.score > 90)
console.log(findStudent);

//Level 3 
// 🔴
const usersA = [
  { name: "A", role: "user", active: true },
  { name: "B", role: "admin", active: false },
  { name: "C", role: "admin", active: true },
  { name: "D", role: "admin", active: true }
];
const findActiveUser = usersA.find(elem => elem.role === 'admin' && elem.active);
console.log(findActiveUser);

const usersE = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];
const finduserE = usersE.find(elem => elem.id === 99);
console.log(finduserE ? finduserE.name : "User not fond");

const cart = [
  { item: "T-shirt", price: 25 },
  { item: "Laptop", price: 1200 }
];
const findProd = cart.find(elem => elem.price > 100);
console.log(findProd);

//Level 4
const numsU = [1, 2, 3, 4, 5];
const result = numsU.find(n => n > 10);
console.log(result);
console.log(numsU.find(n => n === 3));
console.log(numsU.find(n => n === 99));
/* undefined   ← nothing > 10
3           ← found 3
undefined   ← 99 not in array*/

const numsF = [4, 8, 15, 16, 23, 42];
console.log(numsF.filter(n => n > 10));
console.log(numsF.find(n => n > 10));
/* in filter it will return [15 , 16 , 23 , 42]
in find it will return only 15*/

const numsG = [2 , 4 , 6 , 8 , 10 , 3 , 12];
const findNumsG = numsG.find(elem => elem>5 && elem % 2 === 0);
console.log(findNumsG);

const fruits = ["apple", "banana", "cherry", "date"];
const findFruit = fruits.findIndex(elem => elem === 'cherry');
console.log(findFruit);

//Bonus questions
const usersM = [
  { name: "Alice", email: "alice@yahoo.com" },
  { name: "Bob", email: "bob@gmail.com" },
  { name: "Charlie", email: "charlie@gmail.com" }
];
const findGmail = usersM.find(elem => elem.email.endsWith('@gmail.com'));
//use endsWith() method
console.log(findGmail);

const dupli = [1 , 2 , 3 , 4 , 2 , 5];
const findDupli = dupli.find((elem , i) => dupli.indexOf(elem) !== i);
console.log(findDupli);

const nullVal = [1, "a", null, 4, null];
const findNull = nullVal.find((elem ,i) => elem === null);
console.log(findNull);

const dates = [
  "2023-05-15",
  "2025-12-01",
  "2026-08-10",
  "2027-09-15",
  "2026-10-25",
];
const today = new Date();
const findNextDate = dates.find(elem => new Date(elem) > today);
console.log(findNextDate);

const usersC = [
  { id: 1, name: "Alexander" },
  { id: 2, name: "Zachary" },
  { id: 3, name: "Elizabeth" },
  { id: 4, name: "AZIZ" },
  { id: 5, name: "Sarah" }
];
const findUserContain = usersC.find(elem => elem.name.toLowerCase().includes('z'));
console.log(findUserContain);


//some() method
//level 1
const numb = [5 ,20 , 150 ,8 ,90];
const someNumb = numb.some(elem => elem > 100);
console.log(someNumb);

const wordsS = ['cat' , 'dog' , 'elephant' ,'ant'];
const wordsSome = wordsS.some(elem => elem.length > 6);
console.log(wordsSome);

const arr = [1 ,2 ,'hello', null , 5];
const someArr = arr.some(elem => elem === null);
console.log(someArr);

const numbsN = [3 , 7 ,11 ,2 ,8];
const sNumbsN = numbsN.some(elem => elem < 0);
console.log(sNumbsN);

//level 2
const usersEig = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 16 },
  { name: "Charlie", age: 30 }
];
const someUser = usersEig.some(elem => elem.age < 18);
console.log(someUser);

const product = [
  { name: "Book", inStock: true },
  { name: "Pen", inStock: true },
  { name: "Laptop", inStock: false }
];
const somePro = product.some(elem => !elem.inStock);
console.log(somePro);

const user = [
  { name: "A", role: "admin", active: false },
  { name: "B", role: "user", active: true },
  { name: "C", role: "admin", active: true }
];
const someUsers = user.some(elem => elem.role === 'admin' && elem.active);
console.log(someUser);

//Level 3
console.log("Level 3 😈");
const fields = ['john' , 'doe' , "john@example.com" , ""];
const fieldsVal = fields.some(elem => elem === "");
console.log(fieldsVal);

const cartS = [
  {item: "T-shirt" , price: 25},
]
const checkCart = cartS.some(elem => elem.price > 1000);
console.log(checkCart);

const userRoles = ["editor" , "viewer"];
const neededRoles = ["admin" , "editor"];
const permissionCheck = userRoles.some(elem => neededRoles.includes(elem));
console.log(permissionCheck);


//Level 4 
console.log('level 4🤐')
console.log([].some(() => true));
console.log([].some(() => false));
console.log([1, 2, 3].some(n => n > 3));
/*false   ← empty array always returns false
false   ← empty array always returns false
false   ← no element > 3*/

const namesJ = ["Alice" , "Bob" , "John" , "Jane"];
const namesJcheck = namesJ.some(elem => elem.toLowerCase().startsWith('j'));
console.log(namesJcheck);

//Bones questions
const pSquare = [2 , 3 ,8 , 9 , 10];
const checkPsquare = pSquare.some(elem => Math.sqrt(elem));
console.log(checkPsquare);

const letter = ['apple' , 'banana' , 'pizza'];
const checkZ = letter.some(elem => elem.includes('z'));
console.log(checkZ);

const date = [
  "2026-10-15", // Future date
  "2026-11-01", // Future date
  "2024-03-20", // Past date 1
  "2026-12-25", // Future date
  "2025-08-05"  // Past date 2
];
const todayC = new Date(); 
const pastDataCheck = date.some(elem => new Date(elem) < todayC);
console.log(pastDataCheck);

const duplicate = [1 , 2 ,3 , 2 ,4];
const checkDulpi = duplicate.some((elem , i) => duplicate.indexOf(elem)!== i);
console.log(checkDulpi);

const emails = [
  "alex.smith@gmail.com",
  "invalid.user.yahoo.com", // Missing @ symbol 1
  "contact@company.org",
  "user.nameatdomain.com",  // Missing @ symbol 2
  "support@service.io"
];
const checkEmails = emails.some(elem => !elem.includes('@'));
console.log("✅😊")
console.log(checkEmails);


//every()
console.log('level 1 👍');
const numsE = [1 , 2 , 3 , 4 , 5];
const numsEv = numsE.every(elem => elem > 0);
console.log(numsEv);

const wordsE = ["apple" , "banana" , "cat" , "dog"];
const wordsEv = wordsE.every(elem => elem.length > 3);
console.log(wordsEv);

const arrE = ["hello" , "world" ,"js"];
const arrEv =arrE.every(elem => typeof elem === "string");
console.log(arrEv);

const numsE2 = [2 , 4 , 6 , 7 , 8];
const numsEv2 = numsE2.every(elem => elem % 2 === 0);
console.log(numsEv2);

console.log("Level 2😎");
const usersE18 = [
  {name: "Alice" , age: 25},
  {name: "Bob" , age: 17},
  {name: "Charlie" , age: 30}
]
const usersEv18 = usersE18.every(elem => elem.age >= 18);
console.log(usersEv18);

const productsE = [
  {name: "Book" ,inStock: true},
  {name: "Pen" ,inStock: true},
  {name: "Laptop" ,inStock: true}
];
const productsEv = productsE.every(elem => elem.inStock);
console.log(productsEv);

const usersErole = [
  {name: "A" , role: "admin"},
  {name: "B" , role: "user"},
  {name: "C" , role: ""}
]
const usersEVrole = usersErole.every(elem => elem.role.trim() !== "");
console.log(usersEVrole);


console.log("Level 3 🤐");

const fieldsE = ["john" , "doe" , "john@example.com"];
const fieldsEv = fieldsE.every(elem => elem.trim() !== "");
console.log(fieldsEv);

const cartE = [
  {item: "T-shirt" , price: 25},
]
const cartEv = cartE.every(elem => elem.price < 1000);
console.log(cartEv);

const userRolesE = ["admin" , "editor" , "viewer"];
const neededRolesE = ["admin" , "editor"];
const neededRolesEv = neededRolesE.every(elem => userRolesE.includes(elem));
console.log(neededRolesEv);


console.log("Level 4 😈");

console.log([].every(() => false));
console.log([].every(() => true));
console.log([1, 2, 3].every(n => n > 0));
/*true    ← empty array → always true
true    ← empty array → always true
true    ← all positive */

const numsEc = [2, 4, 5, 6, 8];
numsEc.every(n => {
  console.log("checking", n);
  return n % 2 === 0;
});
/*checking 2
checking 4
checking 5 */

const emailsE = [
  "a@test.com" , "b@test.com" , "invalid-email" , "c@test.com"
]
const emailsEv = emailsE.every(elem => elem.includes("@"))
console.log(emailsEv);

const numsRefac = [2 , 4 , 6 , 8];
let allEven = true;
for (let i = 0; i<numsRefac.length ; i++){
  if(numsRefac[i] % 2 !== 0){
    allEven = false;
    break;
  }
}
console.log(allEven);

const numsRefac2 = [2 , 4 , 6 , 8];
const numsRefacV = numsRefac2.every(elem => elem % 2 === 0);
console.log(numsRefacV);


console.log("Bonus Qs 🫡");
const numPs = [1 ,4 ,9 ,16];
const numPsV = numPs.every(elem => Math.sqrt(elem));
console.log(numPsV);

const wordE = ["cat" ,'bee' , 'apple']
const wordEv = wordE.every(elem => elem.includes('a'));
console.log(wordEv);

const productUnH = [
  {name: 'Water-bottle', inStock: true , price: 40},
  {name: 'Note-Book', inStock: true , price: 20},
  {name: 'T-shirt', inStock: true , price: 60},
  {name: 'Table', inStock: true , price: 90},
]
const productUnHV = productUnH.every(elem => elem.price < 100 && elem.inStock);
console.log(productUnHV);

const nullE = [
  {},{},null
]
const nullEv = nullE.every(elem => elem === null);
console.log(nullEv);

const dateE = [
  "2026-03-15", 
  "2026-01-01", 
  "2024-03-20", 
  "2026-02-15", 
  "2025-08-05"  
];
const aaj = new Date();
const dateEv = dateE.every(elem => new Date(elem) < aaj);
console.log(dateEv);

const maiArr = [1 , 2 , 3 , 4 , 5 , 6];
const fnMaiArr = maiArr.find(elem => elem > 2 && elem % 2 === 0);
console.log(fnMaiArr);

const SmMaiArr = maiArr.some(elem => (elem < 10 && elem > 3) && (elem % 3 === 0 && elem % 2 === 0));
console.log(SmMaiArr);

const evMaiArr = maiArr.every(elem => elem > 0 && elem < 5) ;
console.log(evMaiArr);

//Find
const numsF1 = [5 ,12 , 18 , 25 ,30];
console.log(numsF1.find(elem => elem > 20));

const fruitsF = ["apple" , "banana" , "mango" , "orange"];
console.log(fruitsF.find(elem => elem.length > 5));

const usersF = [
  {name :"Saif" , age: 22},
  {name :"Robot" , age: 17},
  {name :"Ego" , age: 25},
]
console.log(usersF.find(elem => elem.age > 18));

const productsF =[
  {name : "Mouse" , Price: 800},
  {name : "Keyboard" , Price: 1500},
  {name : "Monitor" , Price: 12000},
  {name : "Laptop" , Price: 60000},
]
console.log(productsF.find(elem => elem.Price > 10000));

const studentsF = [
  {name : "Saif" , marks: {maths: 85 , physics: 72} },
  {name : "Robot" , marks: {maths: 65 , physics: 91} },
  {name : "Ego" , marks: {maths: 92 , physics: 88} },
]

// Some
const numsS = [4 ,7 , 11 , 15];
console.log(numsS.some(elem => elem > 10));

const fruitsS = ["apple" , "banana" , "mango" , "kiwi"];
console.log(fruitsS.some(elem => elem === "mango"));

const usersS = [
  {name: "Saif" , age: 22},
  {name: "Robot" , age: 17},
  {name: "Ego" , age: 16},
]
console.log(usersS.some(elem => elem.age > 18));

const productsS = [
  {name: "Mouse" , price: 800},
  {name: "Keyboard" , price: 1500},
  {name: "Monitor" , price: 12000},
]
console.log(productsS.some(elem => elem.price > 10000));

const studentsS = [
  {name: "Saif" , marks: {maths: 75 , physics: 85}},
  {name: "Robot" , marks: {maths: 65 , physics: 91}},
  {name: "Ego" , marks: {maths: 92 , physics: 88}},
]
console.log(studentsS.some(elem => elem.marks.maths > 90 && elem.marks.physics > 85));

//every
console.log("Every")
const numsE1 = [2 , 4 , 6 , 8 , 10];
console.log(numsE1.every(elem => elem % 2 === 0));

const agesE = [20 , 25 , 31 , 18 , 22];
console.log(agesE.every(elem => elem >= 18));

const usersE1 = [
  {name: "Saif" , age:22},
  {name: "Robot" , age:25},
  {name: "Ego" , age:19},
]
console.log(usersE1.every(elem => elem.age >= 18));

const productsE1 = [
  { name: "Mouse", price: 800 },
  { name: "Keyboard", price: 1500 },
  { name: "Monitor", price: 12000 }
];
console.log(productsE1.every(elem => elem.price > 500));

const studentsE = [
  { name: "Saif", marks: { maths: 85, physics: 82 } },
  { name: "Robot", marks: { maths: 91, physics: 88 } },
  { name: "Ego", marks: { maths: 95, physics: 90 } }
];
console.log(studentsE.every(elem => elem.marks.maths >= 80 && elem.marks.physics >= 80))

const productsP = [
  { id: 101, title: "Wireless Mouse", price: 500 },
  { id: 102, title: "Mechanical Keyboard", price: 2500 },
  { id: 103, title: "Gaming Headset", price: 1800 }
];
console.log(productsP.find(ele => {
  return ele.id === 102;
}))

const cartP = [
  { name: "Socks", price: 150 },
  { name: "T-shirt", price: 800 },
  { name: "Cap", price: 300 }
];

console.log(cartP.some(ele => {
  return ele.price > 500 ;
}))

const inventory = [
  { id: 101, name: "Laptop", stock: 5 },
  { id: 102, name: "Mouse", stock: 0 },
  { id: 103, name: "Keyboard", stock: 12 },
  { id: 104, name: "Monitor", stock: 2 }
];
const inventoryFind = inventory.find((ele => {
  return ele.id === 103;
}))
console.log(inventoryFind);

const inventory1 = [
  { id: 101, name: "Laptop", stock: 5 },
  { id: 102, name: "Mouse", stock: 0 },
  { id: 103, name: "Keyboard", stock: 12 }
];
const inventory1Some = inventory1.some((ele => {
  return ele.stock === 0;
}))
console.log(inventory1Some);

const students1 = [
  { name: "Ali", score: 75 },
  { name: "Sara", score: 82 },
  { name: "Zain", score: 60 }
];
console.log(students1.every((ele => {
  return ele.score > 50;
})))

// find
const holdings = [
  { id: 101, symbol: "GOLD", qty: 10, currentPrice: 105 },
  { id: 102, symbol: "TATA", qty: 21, currentPrice: 130 },
  { id: 103, symbol: "INFY", qty: 5, currentPrice: 1520 }
];
console.log(holdings.find((ele) => {
  return ele.symbol === "TATA";
}))

const orders = [
  { orderId: "ORD-1", total: 450, status: "COMPLETED" },
  { orderId: "ORD-2", total: 3200, status: "PENDING" },
  { orderId: "ORD-3", total: 5800, status: "COMPLETED" }
];
console.log(orders.find((ele) => {
  return ele.total >= 2000;
}))

const categories = ["fmcg", "Banking & Finance", "IT Services", "Pharma"];
console.log(categories.find((ele) => {
  return ele.toLocaleLowerCase() === "banking & Finance".toLowerCase()
}))


//some
const positions = [
  { symbol: "GOLD", pnl: 18 },
  { symbol: "TATA", pnl: -2 },
  { symbol: "HDFC", pnl: 120 }
];
console.log(positions.some((ele) => {
  return ele.pnl < 0;
}))

const cart1 = [
  { title: "Notebook", stockLeft: 12 },
  { title: "Mechanical Pencil", stockLeft: 0 },
  { title: "Sketchpad", stockLeft: 4 }
];
console.log(cart1.some((ele) => {
  return ele.stockLeft === 0;
}))

const tasks = [
  { id: 1, title: "Update CSS grid", priority: "low", dueSoon: false },
  { id: 2, title: "Fix mobile table scroll", priority: "high", dueSoon: true },
  { id: 3, title: "Write unit tests", priority: "medium", dueSoon: false }
];
console.log(tasks.some((ele) => {
  return ele.priority === "high" || ele.dueSoon === true;
}))

//every
const formFields = [
  { name: "symbol", value: "TATA", isValid: true },
  { name: "quantity", value: "21", isValid: true },
  { name: "price", value: "", isValid: false }
];
console.log(formFields.every((ele) => {
  return ele.isValid === true;
}))

const students12 = [
  { name: "Rohan", marks: [78, 82, 65] },
  { name: "Meera", marks: [90, 88, 94] },
  { name: "Zoya", marks: [71, 38, 80] }
];
console.log(students12.every((ele) =>{
  return ele.marks.every((elem) => {
    return elem >= 40;
  })
}))