valid=()=>
{
    let name=document.getElementById("name").value;
    let nameerror=document.getElementById("nameerror");
    let namepat=/^s[a-z]{5}a$/gi;
    if(name=='')
    {
       nameerror.innerHTML="name cant be empty 😏";
       flag =0;
    }
    else if(name.length<7)
    {
      nameerror.innerHTML="name is too short 😒";
     flag =0;
    }
    else if(!namepat.test(name))
    {
      nameerror.innerHTML="name cant matched with pattern 😖";
    flag=0;
    }
    else{
         nameerror.innerHTML="success 😇";
       flag =1;
    }
   
let email=document.getElementById("email").value;
  let emailerror=document.getElementById("emailerror");
    let emailpat=/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/gi;
    if(email=='')
    {
      emailerror.innerHTML="Email cant be empty 😏";
        flag=0;
    }
    if(email.length<7)
    {
        emailerror.innerHTML="Email is too short  😒";
        flag=0;
    }
    if(!emailpat.test(email))
    {
       emailerror.innerHTML="Email cant matched with pattern 😖";
        flag=0;
    }
     else{
         emailerror.innerHTML="success 😇";
         flag =1;
    }

let pass=document.getElementById("pass").value;
let passerror=document.getElementById("passworderror");

let passpat=/^a\d{4}\w{2}$/gi;
    if(pass=='')
    {passerror.innerHTML="Password cant be empty 😏";
        flag =0;
    }
    else if(pass.length<7)
    {
       passerror.innerHTML="Password is to short 😒";
        flag =0;
    }
    else if(!passpat.test(pass))
    {
       passerror.innerHTML="password is not mached with patern 😖";
        flag =0;
    }
    else{
         passerror.innerHTML="success 😇";
        flag =1;
    }


    let cpass=document.getElementById("cpass").value;
let cpasserror=document.getElementById("cpassworderror");

let cpasspat=/^a\d{4}\w{2}$/gi;

    if(cpass=='')
    {
        cpasserror.innerHTML="confirm Password cant be empty 😏";
        flag =0;
    }
    else if(cpass.length<7)
    {
       cpasserror.innerHTML="Confirm Password is to short 😒";
        flag =0;
    }
    else if(!cpasspat.test(cpass))
    {
       cpasserror.innerHTML="password is not mached with patern 😖";
        flag =0;
    }
    else if(pass!=cpass)

    { passerror.innerHTML="password and confirm password not matched 😖";
        cpasserror.innerHTML="password and confirm password not matched 😖";
        flag =0;

    }
    else{
        passerror.innerHTML="success 😇";
        cpasserror.innerHTML="success 😇";
        flag =1;

    }
    if(flag)
    {
        return true;
    }
    else {
        return false;
    }
}
