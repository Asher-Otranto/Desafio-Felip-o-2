








function getVictoriesAndDefeats(Victories,Defeats){
          let calculation = Victories - Defeats
          return calculation
}

function getNivel(result) {
    if (result === 10){
       return "Ferro"
    }
    else if((result > 11) && (result <20)){
        return "Bronze"
    }
    else if((result > 21) && (result <50)){
        return "Prata"
    }
    else if((result > 51) && (result < 80)){
        return "Ouro"
    }
    else if((result > 81) && (result <90)){
        return "Diamante"
    }
    else if((result > 91) && (result <100)){
        return "Lendário"
    }
    else if((result === 101) || (result > 101)){
        return "Imortal"
    }
 
}

let players = [
    {Victories: 50, Defeats: 20 },
    {Victories: 70, Defeats: 13 },
    {Victories: 90, Defeats: 30}
]

for (contador = 0; contador < players.length; contador++ ){
    let result = getVictoriesAndDefeats(players[contador].Victories, players[contador].Defeats)
    let nivel = getNivel(result) 

    console.log("O Herói tem saldo de " + result + " vitórias e está no nível " + nivel)
}
