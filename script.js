const API="https://jsonplaceholder.typicode.com/posts"

// =======================
// CARRINHO
// =======================

function adicionarCarrinho(nome){

let carrinho=JSON.parse(localStorage.getItem("carrinho"))||[]

carrinho.push(nome)

localStorage.setItem("carrinho",JSON.stringify(carrinho))

alert("Item adicionado ao carrinho")

}

// =======================
// MOSTRAR CARRINHO
// =======================

function mostrarCarrinho(){

let carrinho=JSON.parse(localStorage.getItem("carrinho"))||[]

let lista=document.getElementById("listaCarrinho")

if(!lista) return

lista.innerHTML=""

carrinho.forEach(item=>{

let li=document.createElement("li")

li.innerText=item

lista.appendChild(li)

})

}

mostrarCarrinho()

// =======================
// FINALIZAR COMPRA (POST)
// =======================

function finalizarCompra(){

let carrinho=JSON.parse(localStorage.getItem("carrinho"))||[]

fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:"Compra",
body:carrinho,
userId:1
})
})
.then(res=>res.json())
.then(()=>{

alert("Compra finalizada!")

localStorage.removeItem("carrinho")

location.reload()

})

}

// =======================
// GET
// =======================

function listarPedidos(){

fetch(API)
.then(res=>res.json())
.then(dados=>{

let lista=document.getElementById("lista")

lista.innerHTML=""

dados.slice(0,5).forEach(pedido=>{

let li=document.createElement("li")

li.innerText="Pedido "+pedido.id+" - "+pedido.title

lista.appendChild(li)

})

})

}

// =======================
// PUT
// =======================

function atualizarPedido(){

let id=document.getElementById("idAtualizar").value
let nome=document.getElementById("novoNome").value

fetch(API+"/"+id,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
id:id,
title:nome,
body:"pedido atualizado",
userId:1
})
})
.then(res=>res.json())
.then(()=>{

alert("Pedido atualizado")

})

}

// =======================
// DELETE
// =======================

function deletarPedido(){

let id=document.getElementById("idDeletar").value

fetch(API+"/"+id,{
method:"DELETE"
})
.then(()=>{

alert("Pedido cancelado")

})

}