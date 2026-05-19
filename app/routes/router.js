 /*3) As organizações CSM resolveram dar um aumento de salário aos seus colaboradores e lhe
contrataram para desenvolver o programa que calculará os reajustes.  
a. Faça um programa que recebe o salário de um colaborador e o reajuste segundo o seguinte
critério, baseado no salário atual;
b. Salários até R$ 1.400,00: aumento de 15%;
c. Salários acima de R$ 1.400,00 até R$4.500,00: aumento de 10%;
d. Salários acima de R$ 4.500,00 até R$ 10.000,00: aumento de 7,5%;
e. Salários acima de R$ 10.000,00: aumento de 5%.
Exibir na página;
a. O salário antes do reajuste;
b. O percentual de aumento aplicado;
c. O valor do aumento;
d. O novo salário, após o aumento.  
 */
 
 function calcularReajuste(salarioAnterior) {
    let percentual;
 
    if (salarioAnterior <= 1400) {
        percentual = 15;
    } else if (salarioAnterior <= 4500) {
        percentual = 10;
    } else if (salarioAnterior <= 10000) {
        percentual = 7.5;
    } else {
        percentual = 5;
    }
 
    let valorAumento = salarioAnterior * (percentual / 100);
    let novoSalario = salarioAnterior + valorAumento;
 
   
    console.log(`a. Salário antes do reajuste: R$ ${salarioAnterior.toFixed(2)}`);
    console.log(`b. Percentual de aumento aplicado: ${percentual}%`);
    console.log(`c. Valor do aumento: R$ ${valorAumento.toFixed(2)}`);
    console.log(`d. Novo salário: R$ ${novoSalario.toFixed(2)}`);
}
 
 
module.exports = router;
const express = require("express");
const router = express.Router();






module.exports = router;