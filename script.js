
fetch("devices.json")

.then(res=>res.json())

.then(data=>{


let box=document.getElementById("brands");


data.forEach(b=>{


let html=`


<div class="brand">


<button onclick="toggle('${b.name}')">


${b.name}


</button>


<div class="models"
id="${b.name}">



${b.models.map(x=>

`<span class='model'>${x}</span>`

).join("")}


</div>


</div>

`;

box.innerHTML+=html;

});


});




function toggle(id){

let x=document.getElementById(id);

x.style.display=

x.style.display=="block"

?

"none"

:

"block";


}





document.getElementById("search")

.onclick=function(){


let os=

document.getElementById("os").value;



let dpi='';



if(os=="Android"){

dpi=`


<tr>

<td>DPI</td>

<td>600</td>

</tr>

`;

}



document.getElementById("result")

.innerHTML=`


<table>


<tr>

<td>Tổng quát</td>

<td>180</td>

</tr>


<tr>

<td>Red Dot</td>

<td>150</td>

</tr>


<tr>

<td>2x</td>

<td>140</td>

</tr>


<tr>

<td>4x</td>

<td>120</td>

</tr>


<tr>

<td>Sniper</td>

<td>80</td>

</tr>


<tr>

<td>Free Look</td>

<td>100</td>

</tr>



${dpi}



<tr>

<td>Nút bắn</td>

<td>50%</td>

</tr>


</table>

`;


};