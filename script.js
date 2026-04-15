const questions =[
    {
      category: "musica",
      text: "Você bateria em 10 homens?",
      options: ["Funk","Rap","Modão","Sertanejo"],
 },
    {
category: "comida",
      text: "Você comeria merda?",
      options: ["Sim", "Não", "Talvez",],
    },
    {
    category: "animal",
    text: "Qual animal seria você?",
    options: ["Cachorro", "Gato", "Cavalo", "Jumento"],
   },
  ];

//função para deixar os botoes mudando ao passar do mouse etc.
const botoes = document.querySelectorAll(".btiniciar");

botoes.forEach(botao => {
  botao.addEventListener('mouseenter', () => {
    botao.style.backgroundColor = '#555';
    botao.style.color = '#fff';
  });
  botao.addEventListener('mouseleave', () => {
    botao.style.backgroundColor = '';
    botao.style.color = '';
  });

});
botaoefeitos();



