const flashcards = [

{
pergunta:"O que é Robótica?",
resposta:"É a área da tecnologia que desenvolve robôs capazes de executar tarefas automaticamente."
},

{
pergunta:"O que é um robô?",
resposta:"É uma máquina programável capaz de realizar ações de forma automática ou controlada."
},

{
pergunta:"O que faz um sensor?",
resposta:"Os sensores coletam informações do ambiente, como luz, temperatura, distância e movimento."
},

{
pergunta:"O que é um atuador?",
resposta:"É o componente responsável por executar movimentos, como motores e servos."
},

{
pergunta:"Para que serve o Arduino?",
resposta:"É uma plataforma de prototipagem utilizada para criar projetos eletrônicos e robóticos."
},

{
pergunta:"O que é programação em robótica?",
resposta:"É escrever instruções para controlar o funcionamento de um robô."
},

{
pergunta:"O que é um motor DC?",
resposta:"É um motor elétrico de corrente contínua utilizado para movimentar robôs."
},

{
pergunta:"O que faz um sensor ultrassônico?",
resposta:"Mede a distância entre o robô e um objeto utilizando ondas sonoras."
},

{
pergunta:"O que é Inteligência Artificial na robótica?",
resposta:"Permite que robôs aprendam, tomem decisões e realizem tarefas de forma inteligente."
},

{
pergunta:"Onde a robótica é utilizada?",
resposta:"Na indústria, medicina, agricultura, educação, exploração espacial e em residências."
},

{
pergunta:"O que é automação?",
resposta:"É o uso de máquinas e sistemas para executar tarefas com pouca ou nenhuma intervenção humana."
},

{
pergunta:"Qual a importância da robótica?",
resposta:"Ela aumenta a produtividade, melhora a segurança e auxilia na realização de tarefas complexas."
}

];

const container = document.getElementById("container");

flashcards.forEach(card => {

const div = document.createElement("div");

div.className = "card";

div.innerHTML = `
<div class="card-inner">

<div class="face frente">
<h2>${card.pergunta}</h2>
</div>

<div class="face verso">
<p>${card.resposta}</p>
</div>

</div>
`;

div.addEventListener("click", () => {
div.classList.toggle("virado");
});

container.appendChild(div);

});