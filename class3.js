//let color=prompt("Enter any color");
/*let b=document.getElementById("a");
switch(color)
{
  case 'red':
    b.style.backgroundColor="red";
    break;
    case 'yellow':
    b.style.backgroundColor="yellow";
    break;
    case 'green':
    b.style.backgroundColor="green";
    break;
    case 'pink':
    b.style.backgroundColor="pink";
    break
    default:
        alert("You dumb vibe coder");
}
      */
     /*for(var i=0;i<10;i++)
        {
            document.write("Aaditya shah");
            document.write("<br>");
        }  
        let j=0;
 while(j<10){
    document.write("Aaditya");
    document.write("<br>");
    j++;
 }
 let k=0;
 do{
    document.write("Aaditya pro");
    document.write("<br>");
    k++
 } while(k<10)
  */
  
 /*let a=Number(prompt("enter the number"));
 count=0;
 sum=0;
 while(a!=0)
 {
    a= Math.floor(a/10);
   sum+=a%10;
    count++;
 }
 document.write(count,"<br>");
 document.write("Sum is",sum);
 */
/*let a= Number(prompt("enter a number"));
let b= Number(prompt("Enter last upto number"));
for( i=1;i<=b;i++)
{
    
    document.write(a,"*",b,"=",a*i,"<br>");

} */

   
   // document.write(Date());
    /*let time = new Date();
    hr=time.getHours();
    document.write(hr,"<br>");
    m=time.getMinutes();
    document.write(m);
    */
   function watch()
   {
    let time=new Date();
    hr=time.getHours();
    min=time.getMinutes();
    sec=time.getSeconds();
    meri="AM";

    if(hr>=12)
    {
        meri = "PM";
        hr=hr-12;
    }
    if(hr==0)
    {
        hr=12;
    }
    if(min<10)
    {
        min="0"+min;

    }
    if(sec<10)
    {
        sec="0"+sec;
    }
    let ghadi=hr+":"+min+":"+sec+meri;
    document.getElementById("clock").innerHTML=ghadi;
    
    
   }
   setInterval(watch,1000) ;
    
  


 
