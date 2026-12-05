// variables
//loosely typed language

//var

/*var a=10;
{
    let b=10;
}
document.write(b); */

/*const a=10;

document.write(a); */


/*var a=10;
document.write(typeof(a));
document.write("<br>");

var a=1.0;
document.write(typeof(a));
document.write("<br>");

var a='a';
document.write(typeof(a));
document.write("<br>");

var a='Aaditya';
document.write(typeof(a));
document.write("<br>");

var a=11232425463465n;
document.write(typeof(a));
document.write("<br>");

var a= true ;
document.write(typeof(a));
document.write("<br>");

var a=null;
document.write(typeof(a));
document.write("<br>");

var a="";
document.write(typeof(a));
document.write("<br>");

var a=undefined;
document.write(typeof(a));
document.write("<br>");

var a=Symbol('10');
var b=Symbol('10');
document.write(a==b);
document.write("<br>");

var a={
    Name:'Ram',
    Age:20,LastName:'KC'
};
document.write(typeof(a));
document.write("<br>");

const c=[1,'shilajit',10.2,true];
document.write(c[1]);
document.write("<br>");
*/

//Arithmetic operators
/*a=100;
b=20;
document.write("Sum=",a+b);
document.write("<br>");
document.write("diff=",a-b);
document.write("<br>");
document.write("mul=",a*b);
document.write("<br>");
document.write("div=",a/b);
document.write("<br>");
document.write("Mod=",a%b);
document.write("<br>");
document.write("exp=",a**b);
document.write("<br>"); */

//Assignment operator

//comparision

 /*a= Number(prompt("enter your first number"));


b= Number(prompt("Enter your b value"));
document.write("Sum=",a+b);
document.write("<br>");
document.write("diff=",a-b);
document.write("<br>");
document.write("mul=",a*b);
document.write("<br>");
document.write("div=",a/b);
document.write("<br>");
document.write("Mod=",a%b);
document.write("<br>");
document.write("exp=",a**b);
document.write("<br>");
*/

/*Age=Number(prompt("Enter your age"));
if(age>=18)
{
    alert("You are now senior");

}
else{
    alert("u r just kid");
}*/

/*a=Number(prompt("Enter the number"));
if(a%2==0)
{
    alert("This is even");
}
else{
    alert("this is oddd");
}
    */

/*a=Number(prompt("Enter the marks"));
if(a<100 && a>90)
{
    alert("A+")
}
else if(a<90 && a>80)
{
    alert("A")
}
else if(a<80 && a>70)
{
    alert("B+")
}
else if(a<70 && a>60)
{
    alert("B")
}
else if(a<60 && a>50)
{
    alert("fail")
}
    */
   
color=prompt("enter color");
switch(color){
    case 'red':
        alert("you likr blue ");
        break;
        case 'black':
        alert("you likr black ");
        break;

        case 'violet':
        alert("you likr violet ");
        break;

        default:
        alert("you like none");

}
