function login(){

let usuario = document.getElementById("usuario").value
let senha = document.getElementById("senha").value

if(usuario === "rapunzel" && senha === "123"){

localStorage.setItem("logado", true)

window.location.href = "index.html"

}else{

alert("Usuário ou senha incorretos")

}

}