import inputs_js from 'readline-sync';

console.log("Calculo de divida em atraso.");

//entrada de dados
let valor_total = inputs_js.question("Informe o valor devido: ");
if(valor_total > 0){
let dias = inputs_js.question("Informe quantos dias passaram desde o vencimento do boleto: ");
let valor_juros = 0
let total_pagar

//Saida de dados
console.log("Valor devido: " + valor_total);
console.log("Total de dias em atraso: " + dias);

//processamento e saida de dados
    if(dias <= 15){
        console.log("Juros: 5%");
        valor_juros = (valor_total / 100) * 5;
        valor_total = Number(valor_total) + Number(valor_juros);
        console.log("Voce vai pagar: " + "R$" +valor_total);
    }
    else if(dias > 15){
        console.log("Juros: 10%");
        valor_juros = (valor_total / 100) * 10;
        valor_total = Number(valor_total) + Number(valor_juros);
        console.log("Voce vai pagar: " + "R$" +valor_total);
    }
    else{
         console.log("Voce vai pagar sem juros.");
    }
}
else{
console.log("Voçê esta em dia.")
}





