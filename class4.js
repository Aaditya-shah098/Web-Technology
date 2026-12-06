//constants

//document.write(Math.E);
//min  and  max
//document.write(Math.min(100,200,900,300))
//document.write(Math.round(4.56));
//floor,ceil
/*document.write(Math.trunc(5.89))
document.write("<br>");
document.write(Math.abs(-19))
document.write("<br>");
document.write(Math.sign(-10));
document.write("<br>");
*/
/*const num = prompt("Enter the number");

const c = Math.sign(num);

if (c == 1)
{
    document.write("Positive")
}
else if(c == 0)
{
    document.write("Zero");
}
else{
    document.write("Negative");
}
*/
//pow,sqrt,cbrt
/*document.write(Math.pow(2,3));
document.write("<br>");
document.write(Math.sqrt(9));
document.write("<br>");
document.write(Math.cbrt(26).toFixed(3));
*/

//random number

//document.write(Math.trunc(Math.random()*100000)

/*
let num = Number(prompt("Enter how many"));
for(i=1;i<=num;i++){
    document.write(Math.trunc(Math.random))
document.write("<br>");
}
*/
let a=['Nepal','India','China','USA','UK','Germany','china'];

let b=[1,4,7,9,0,5,2,3,33,444,555,22,55];
// document.write(a.length);
// document.write("<br>");
// document.write(b.length);

//Array methods
//push pop

// c=a.push("Portugal","Brazil");
// document.write(c,"<br>");
// document.write(a);
// c=a.pop();
//  document.write(c,"<br>");
// document.write(a);

//shift and unshift

// this deletes form start
// c=a.shift();
// document.write(c);
// document.write("<br>")
// document.write(a);

// this push from start
// c=a.unshift("Japan","Brazil");
// document.write(c);
// document.write("<br>")
// document.write(a);

//indexOf  and lastIndexOf

// document.write(a.lastIndexOf('India'));
//document.write(a.join('*'))
//document.write(a.concat(b))
//includes

//document.write(a.includes('India'))

//delete

// do not use delete

// slice splice

// c = a.slice(1,3);
// document.write(c);
// document.write("<br>");
// document.write(a)
// document.write("<br>");
// d=a.slice(-2);

// document.write(d);
// document.write("<br>");
// q=a.splice(4,0,"Pakistan");
// document.write(q);
// document.write("<br>");
// document.write(a);

//sort,reverse
// function compare(a,b)
// {
//     return a-b;
// }
// document.write(b.sort(compare));

//document.write(a.reverse())

// function cmp(x,y)
// {
//     return x.localeCompare(y);
// }
// document.write(a.sort(cmp));
 let arr=[10,20,50,30,100,90];
 sum=0;
// for(key of arr)
// {
//     sum+=key;
// }
for(key in arr)
{
    sum+= arr[key];
}
document.write(sum);



