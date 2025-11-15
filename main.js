function add(x,y){
    console.log(`addition for ${x} + ${y} = `, x+y);
}
function sub(x,y){
    console.log(`subtraction for ${x} - ${y} = `, x-y);
}
function multi(x,y){
    console.log(`multiplication for ${x} * ${y} = `, x*y);
}
function divid(x,y){
    console.log(`division for ${x} / ${y} = `, x/y); // Fixed: changed + to /
}
let a=5;
let b=4;
const c=10;
add(a,b);
sub(a,b);
multi(a,b);
divid(c,a);
console.log("*************************************************");
if (33 === 33){
    console.log("33 === 33 is same at value and type");
}
if (33 == "33"){
    console.log('33 == "33" is same at value only'); // Fixed the comparison description
}
else{
    console.log('33 == "33" is not same'); // This else will never execute with current values
}
console.log("**************************************************");
console.log("printing array from 1 to 5");
let array=[1,2,3,4,5];
for(let i=0;i<5;i++){
    console.log(array[i]);
}