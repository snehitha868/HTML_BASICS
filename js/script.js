let name="Sneha";
const age="18";
document.getElementById("studentName").textContent="Name: "+name;
document.getElementById("studentAge").textContent="Age: "+age;

document.getElementById("result").innerHTML = "Name:"+name+"<br>Age:"+age;
/*this document doesn't need js.html */
document.write("Name:"+name+"<br>");
document.write("Age:"+age+"<br>");
/*function name greet */
function greet() {
    alert("Hello Students");
}
let sname="Arjun";

let s1=90;
let s2=99;
let s3=98;

function Total(a,b,c){
    return a+b+c;
}
//function calling
let sum = Total(s1,s2,s3);
document.write("Total Result is:"+sum+"<br>");
function avg(d){
    return d/3;
}

let average = avg(sum);
document.write("Average:"+average+"<br>");