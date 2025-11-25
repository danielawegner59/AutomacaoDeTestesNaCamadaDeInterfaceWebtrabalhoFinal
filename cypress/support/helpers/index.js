// helpers.js
// Funções auxiliares para Cypress

export function saudacao(nome) {
  return `Olá, ${nome}!`;
}
export function getRandomNumber() {
  return Math.floor(Math.random() * 10000);
}
// Adicione outras funções conforme necessário
