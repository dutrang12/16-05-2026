function mensalidadee(){
    let idade = Number(document.getElementById("idade").value);
    let mensalidade = Number(document.getElementById("mensalidade").value);
    let inf = document.getElementById("inf");
    let resultado;

    if (mensalidade<100) {
    inf.innerText = "sem desconto disponivel";
    }

    if (mensalidade>=100) {
        if(idade<18){
            resultado = mensalidade * 0.5;
            inf.innerText = "voce tem " + resultado + "R$ de desconto";
        }
         if(idade>=18){
            resultado = mensalidade * 0.2;
            inf.innerText = "voce vai pagar " + resultado + "R$ de descontp";
        }

    }
}

