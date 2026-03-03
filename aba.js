function sortear(){

  let nomes = document.getElementById("nomes").value
    .split("\n")
    .map(n => n.trim())
    .filter(n => n !== "");

  if(nomes.length < 1){
    alert("Adicione pelo menos 1 jogador.");
    return;
  }

  let qtdTimes = parseInt(document.getElementById("qtdTimes").value);

  if(nomes.length < qtdTimes){
    alert("Número de jogadores menor que o número de times!");
    return;
  }

  // Embaralhar jogadores
  nomes.sort(() => Math.random() - 0.5);

  let times = Array.from({length: qtdTimes}, () => []);

  nomes.forEach((nome, index) => {
    times[index % qtdTimes].push(nome);
  });

  let resultado = "";

  times.forEach((time, i) => {
    resultado += `
      <div class="time">
        <h3>⚽ Time ${i+1}</h3>
        ${time.join("<br>")}
      </div>
    `;
  });

  document.getElementById("resultado").innerHTML = resultado;
}
