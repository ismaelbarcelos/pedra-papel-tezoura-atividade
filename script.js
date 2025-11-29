
let pegarPedra = "Pedra"
let pegarPapel = "Papel"
let pegarTezoura = "Tezoura"
let pc = ""
// função para gerar a escolha do computador
function ramdom(){ 
let numRamdom = Math.floor((Math.random()*3)+1)
if (numRamdom == 1){
  pc = "Pedra"
}else if (numRamdom == 2){
  pc = "Papel"
}else {
  pc = "Tezoura"
}
 }
function Pedra(){
  ramdom()
//logica de escolher escolheer Pedra 
 if(pegarPedra ==  "Pedra" && pc == "Pedra"){
  alert("voce escolheu: "+pegarPedra+ " E o computador escolheu: " + pc + ".Jogo deu Empate")
}else if (pegarPedra == "Pedra" && pc == "Papel" ){
 alert("voce escolheu: "+pegarPedra+ " E o computador escolheu: " + pc + ". Você perdeu")
}else if(pegarPedra && pc == "Tezoura"){
  alert("voce escolheu: "+pegarPedra+ " E o computador escolheu:" + pc + ". Você ganhou")
}
 }
// logica de escolher Papel 
function Papel(){ 
  ramdom()
 if(pegarPapel && pc == "Pedra"){
  alert("voce escolheu: "+pegarPapel+ " E o computador escolheu: " + pc + ".VocÊ Ganhou!!")
}else if (pegarPapel && pc == "Papel" ){
 alert("voce escolheu: "+pegarPapel+ " E o computador escolheu: " + pc + ". Jogo deu Empate")
}else if(pegarPapel && pc == "Tezoura"){
  alert("voce escolheu: "+pegarPapel+ " E o computador escolheu:" + pc + ". Você Perdeu")
}
} 
// logica de escolher Tezoura 
function Tezoura(){
  ramdom()
  if(pegarTezoura && pc == "Pedra"){
  alert("voce escolheu: "+pegarTezoura+ " E o computador escolheu: " + pc + ". Você Perdeu!!")
}else if (pegarTezoura && pc == "Papel" ){
 alert("voce escolheu: "+pegarTezoura+ " E o computador escolheu: " + pc + ". Você Ganhou!!")
}else if(pegarTezoura && pc == "Tezoura"){
  alert("voce escolheu: "+pegarTezoura+ " E o computador escolheu:" + pc + ". Jogo deu Empate")
}

}



