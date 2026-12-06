//methods(vvvvvvvvvvvimp)

//getElementById


// let Shilajit=document.getElementById("b");
//tagName
//document.write(a.tagName);

//innerText
//document.write(b.innerText);
//changing the value
//Shilajit.innerText="Hello Aadi";

//innerHTML
//Shilajit.innerHTML="<i> HELLO Shilajit </i>";
//Shilajit.innerHTML="<mark>Hello Shilajit</mark>";

//textContent Hidden Text showing 
//alert(Shilajit.textContent);

//src
// let img=document.getElementById("i");
// img.src="https://imgs.search.brave.com/eFe5USOnKcnvovhFZFJ_1D23LJbT0yhXMGIfVHlyEWI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMtbHAuYWllYXNl/LmFpL2VhLWFzc2V0/cy9haS1iYWJ5L3R3/by1iYWJpZXMtZ2Vu/ZXJhdGVkLWZyb20t/cGljdHVyZXMtb2Yt/YS1tYW4tYW5kLXdv/bWFuLXVzaW5nLUFJ/LUVhc2UtZnJlZS1B/SS1iYWJ5LWdlbmVy/YXRvci53ZWJw";


//style
//cssText
//let  he=document.getElementById("b");
//he.style="background-color:red;color:white;border: 10px solid green";

//value
//placeHolder
// let inp=document.getElementById("a");
// let inpp=document.getElementById("b");
// a.value="No Name";
// b.placeholder="Why r u gay ?";

//getElementsByClassName
// let c = document.getElementsByClassName("abc");
// for(i of c)
// i.style.color="red";




//getElementsByTagName
// let c = document.getElementsByTagName("p")
// c[0].style.backgroundColor="red";




//querySelector(Popular)
// let p =document.querySelectorAll(".abc");
//     p[2].style.backgroundColor="red";
// let p=document.querySelectorAll("li:nth child(even)")
// for(i of p)
//     i.style.backgroundColor="Red";


//querySelectorAll()

//tagname
//innerText
//innerHTML
//textContent
//src
//style
//value
//cssText
//type
//classList
//placeholder

//Attribute
//getAttribute(),SetAttribute(),removeAttribute()
//AppendChild,prepaid,createElement()

//let att = document.querySelector("img");
// alert(att.getAttribute("class"));
//att.setAttribute("src","https://imgs.search.brave.com/8bPlblG3za1mz-KaFOli_mIyRWNxnp7qptaoXgSxD0w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzA0LzFj/L2ExLzA0MWNhMTVj/YzJlYjI5OTkyYjcz/ZDVhYTM4NGQ3NjJi/LmpwZw");

//att.removeAttribute("src","https://imgs.search.brave.com/8bPlblG3za1mz-KaFOli_mIyRWNxnp7qptaoXgSxD0w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzA0LzFj/L2ExLzA0MWNhMTVj/YzJlYjI5OTkyYjcz/ZDVhYTM4NGQ3NjJi/LmpwZw")
//let par  = document.querySelector("p")
//par.setAttribute("class","a");
//par.classList.add("a");

//AppendChild,prepend,createElement

// let inp = document.createElement("input");
// inp.placeholder="Aaditya";
// let d = document.getElementById("a");
// d.appendChild(inp)

let div = document.createElement("div");
div.innerHTML="Aaditya shah";

div.style = "background-color:Red";
div.innerHTML="Aaditya shah";
let d = document.getElementById("a");
d.appendChild(div);



