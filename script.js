let total=0;

function addToCart(product,price){

const cart=document.getElementById("cart");

const li=document.createElement("li");

li.innerHTML=`${product} - $${price}`;

const btn=document.createElement("button");

btn.innerHTML="Remove";

btn.className="delete";

btn.onclick=function(){

li.remove();

total-=price;

document.getElementById("total").innerHTML=total;

}

li.appendChild(btn);

cart.appendChild(li);

total+=price;

document.getElementById("total").innerHTML=total;

}