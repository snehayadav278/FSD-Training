var a=10;
let b=20;
const c=30;
let bool=true;
let und;
let nul=null;
console.log(typeof bool);

let age=20;
if(age>=18){
    console.log("yes");
}
else{
    console.log("no");
}

//array

let arr=[10,20,30,40];
console.log(arr[0]);
arr.push(50);
arr.pop();
console.log(arr);

//object

let student={
    name:"sneha",
    age:20
}

//math
console.log(Math.sqrt(25));
console.log(Math.random());

//string
txt="hello world";
console.log(txt.includes("html"));
console.log(txt.toUpperCase());
console.log(txt.length);

//type conversion
let strnum="123";
let convert=Number(strnum);
console.log(convert+10);


