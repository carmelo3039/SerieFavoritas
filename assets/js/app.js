/* =========================================================
   EXERCÍCIO
   - Constante com as 3 séries favoritas
   - Frase montada com destructuring (sem array[index])
   - Frase exibida no console
========================================================= */

const my3FavoriteTVShows = ["Breaking Bad", "The Wire", "Chernobyl"];

const [serie01, serie02, serie03] = my3FavoriteTVShows;

const sentence = `Minhas 3 séries favoritas são: ${serie01}, ${serie02} e ${serie03}.`;

console.log(sentence);

/* =========================================================
   PARTE INTERATIVA
   Permite digitar/ajustar as 3 séries no campo e gerar
   a frase novamente, usando a mesma técnica (destructuring).
========================================================= */

const form = document.getElementById("shows-form");

const inputs = [
  document.getElementById("show1"),
  document.getElementById("show2"),
  document.getElementById("show3"),
];

const errorEls = [
  document.getElementById("error1"),
  document.getElementById("error2"),
  document.getElementById("error3"),
];

const marqueeOutput = document.getElementById("marquee-output");
const terminalBody = document.getElementById("terminal-body");

// Monta a frase a partir de um array de 3 séries, sem usar array[index]
function buildSentence(showsArray) {
  const [s1, s2, s3] = showsArray;
  return `Minhas 3 séries favoritas são: ${s1}, ${s2} e ${s3}.`;
}

// Renderiza o "código" no painel de terminal, refletindo o estado atual
function renderTerminal(showsArray, generatedSentence) {
  const [a, b, c] = showsArray;

  terminalBody.innerHTML =
    '<span class="tok-comment">// constante com as 3 séries favoritas</span>\n' +
    '<span class="tok-keyword">const</span> <span class="tok-var">my3FavoriteTVShows</span> = ["' +
    escapeHtml(a) + '", "' + escapeHtml(b) + '", "' + escapeHtml(c) + '"];\n\n' +
    '<span class="tok-comment">// destructuring — sem array[index]</span>\n' +
    '<span class="tok-keyword">const</span> [serie01, serie02, serie03] = my3FavoriteTVShows;\n\n' +
    '<span class="tok-keyword">const</span> <span class="tok-var">sentence</span> = <span class="tok-string">`Minhas 3 séries favoritas são: ${serie01}, ${serie02} e ${serie03}.`</span>;\n\n' +
    '<span class="tok-comment">console.log(sentence);</span>\n' +
    '<span class="tok-output">"' + escapeHtml(generatedSentence) + '"</span><span class="cursor"></span>';
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function clearErrors() {
  errorEls.forEach((el) => { el.textContent = ""; });
  inputs.forEach((input) => input.classList.remove("field-input-error"));
}

// Estado inicial: usa a constante do exercício para preencher tela e console visual
function setInitialState() {
  inputs.forEach((input, i) => {
    input.value = my3FavoriteTVShows[i];
  });
  marqueeOutput.textContent = sentence;
  renderTerminal(my3FavoriteTVShows, sentence);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const values = inputs.map((input) => input.value.trim());
  let hasError = false;

  values.forEach((value, i) => {
    if (!value) {
      errorEls[i].textContent = "Preencha esta série para continuar.";
      inputs[i].classList.add("field-input-error");
      hasError = true;
    }
  });

  if (hasError) {
    marqueeOutput.textContent = "Preencha as 3 séries para gerar a frase.";
    return;
  }

  const generatedSentence = buildSentence(values);

  marqueeOutput.textContent = generatedSentence;
  renderTerminal(values, generatedSentence);
  console.log(generatedSentence);
});

setInitialState();