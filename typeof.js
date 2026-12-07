/*
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h2>Checking the typeof the elements</h2>
    <script src="./typeOfName.js"></script>
</body>
</html>
*/
let arr=[1,2,3,4];
// let numbers=[1,2,3,4,5];
console.log(arr);
console.log(typeof(arr));//object
function add(){
    console.log(2+4);
}
add()
console.log(typeof(add));//function
let obj={name:"abc",
    id:123,
    city:"vizag"
};
console.log(obj);
console.log(typeof(obj));//object
class A{
    
}
console.log(typeof(A));//fuction
console.log(typeof(undefined));//undefined
console.log(typeof(true));//true
console.log(typeof(42));//number
console.log(typeof(10n));//bigint
console.log(typeof("Sunny"));//string
console.log(typeof(Symbol()));//symbol
console.log(typeof(null)); //object
