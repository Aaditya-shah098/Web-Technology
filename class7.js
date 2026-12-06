<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
   
     <!-- <div class="main">
        <table>
            <tr>
               <th>Items</th>
               <th>price</th>
               <th>Quantity</th>
            </tr>
            <tr>
                <td>Cappicahno</td>
                <td id="1">200</td>
                <td><input type="number" id="a"></td>
            </tr>
            <tr>
                <td>Latte</td>
                <td id="2">250</td>
                <td><input type="number" name="" id="b"></td>
            </tr>
            <tr>
                <td>Americano</td>
                <td id="3">300</td>
                <td><input type="number" name="" id="c"></td>
            </tr>
            <tr>
                <td>Total</td>
                <td colspan="2"><input type="number" name="" id="total"></td>
            </tr>
            <tr>
                <td><button onclick="ab()">Total</button></td>
            </tr>
           
        </table>

     </div> -->
     <input type="password" name="" id="a" placeholder="Enter password"> <br>
     <input type="checkbox" name="" id="" onclick="ab()" >Show password
    <script >
  function ab() {
    let i1 = Number(document.getElementById("a").value);
    let i2 = Number(document.getElementById("b").value);
    let i3 = Number(document.getElementById("c").value);

    let total = (i1 * 200) + (i2 * 250) + (i3 * 300);

    document.getElementById("total").value = total;
}

ab=()=>
{
    let t = document.getElementById("a");
    if(t.type=="password")
    {
        t.type = "text";
    }
    else{
        t.type = "password";
    }
}

  </script>
</body>
</html>
