let userName = "hiro";
const pai = 3.14;
let userAge = 18;
let isStudent = true;
let fruitList = ["apple", "banana", "orange"];
let parsonInfo = {
    age:18,
    name:"hiro",
    tokutyo:"student"
}

console.log("hello" + userName);
console.log(`hello${userName}`);
console.log("hiro","hage","dayo");

let numX = 1;
let numY = 2;

console.log(numX + numY);
console.log(numX - numY);
console.log(numX * numY);
console.log(numX / numY);
console.log(numX % numY);
console.log(numX ** numY);


let testScore = 80;
if (testScore >= 90) {
    console.log("Excellent");
}else if(testScore >= 60){
    console.log("notgood");
}else{
    console.log("ええなぁ〜");
}


let signalColor = "red";
switch (signalColor) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Caution");

    case "green":
        console.log("OK");

    default:
        console.log("unknownColor");
        break;
}

let ageMessage = (userAge >=20) ?"adaruto":(userAge >= 10) ?"dame":"OK";
console.log(ageMessage);

for (let i = 0; i < 3; i++) {
    
    console.log(i+1 + "回");
    
}
let a = 1;
while (a <=3) {
    a +=1;
    console.log(a -1);
    
}
let k = 0;
do {
     console.log("ダメーー");
     k += 1;
} while (k <= 5);

function greet1(name) {
    console.log("hello ", name + "!");
}
greet1("hiro");

const greet2 = function(name) {
    console.log("hello ", name + "!");
}
greet2("hiro");

const greet3 = (name) => {
    console.log("hello ", name + "!");
}

const actions = [
    function () {
        console.log("hasiru");
    },
    function () {
        console.log("jannpupupupupu");
    },
    function () {
        console.log("sinu");
    }
    
]
actions[0]();
actions[1]();
actions[2]();

function doSomething(action) {
    action()
}
doSomething(function () {
    console.log("aaa");
})

doSomething(() => greet2("hiro"));


setTimeout(() => {
    console.log("ato2hunn50byoukannmatteyaru");
}, 2000);

function add(a, b) {
    return a + b;
}
console.log(add(3, 2));

