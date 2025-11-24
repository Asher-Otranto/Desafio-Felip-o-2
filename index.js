








function getVictoriesAndDefeats(Victories,Defeats){
          let calculation = Victories - Defeats
          return calculation
}

let nivel = 0

if (result === 10){
    nivel = "ferro"   
}
else if((result > 11) && (result <20)){
    nivel = "Bronze"
}
else if((result > 21) && (result <50)){
    nivel = "Prata"
}
else if((result > 51) && (result < 80)){
    nivel = "Ouro"
}
else if((result > 81) && (result <90)){
    nivel = "Diamante"
}
else if((result > 91) && (result <100)){
    nivel = "Lendário"
}
else if((result === 101) || (result > 101)){
    nivel = "Imortal"
}

let players = [
    {Victories: 50, Defeats: 20 },
    {Victories: 70, Defeats: 13 },
    {Victories: 90, Defeats: 30}
]

for (contador = 0; contador < players.length; contador++ ){
    let result = getVictoriesAndDefeats(players[contador].Victories, players[contador].Defeats)

    console.log("O Herói tem saldo de " + result + " vitórias e está no nível " + nivel)
}
