// Função para calcular o valor final da compra após descontos
function calcularTotalCompra (totalCompra, totalDescontos) {
const valorFinal = totalCompra - totalDescontos;
return valorFinal;

}

module.exports = {
    calcularTotalCompra
}