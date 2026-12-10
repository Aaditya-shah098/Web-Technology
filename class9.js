let str="+977-9763808196";
let pat=;
console.log(pat.test(str));
console.log(str.replace(pat,"Nepal"));
if(!pat.toLocaleString(str))
{
    console.log("Mail is invalid");
}
else{
    console.log("Mail is valid");
}
