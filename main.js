const inputText = document.getElementById("inputText");
const searchWord = document.getElementById("searchWord");
const replaceWord = document.getElementById("replaceWord");
const searchBtn = document.getElementById("searchBtn");
const replaceBtn = document.getElementById("replaceBtn");
const result = document.getElementById("result");
const highlightedText = document.getElementById("highlightedText");

let globalRegex; 

searchBtn.addEventListener("click", () => {
  const text = inputText.value;
  const word = searchWord.value.trim();

  if (!text || !word) {
    result.textContent = "Por favor, ingresa texto y palabra a buscar.";
    highlightedText.innerHTML = "";
    return;
  }

  globalRegex = new RegExp(word, "gi");

  const matches = text.match(globalRegex);
  const count = matches ? matches.length : 0;

  result.textContent = `La palabra "${word}" aparece ${count} veces.`;

  const highlighted = text.replace(globalRegex, match =>
    `<span class="highlight">${match}</span>`
  );

  highlightedText.innerHTML = highlighted;
});

replaceBtn.addEventListener("click", () => {
  const newWord = replaceWord.value.trim();

  if (!globalRegex) {
    result.textContent = "Primero realiza una búsqueda.";
    return;
  }
  if (!newWord) {
    result.textContent = "Ingresa la palabra de reemplazo.";
    return;
  }

  inputText.value = inputText.value.replace(globalRegex, newWord);

  searchBtn.click();
  result.textContent += " ✅ (Reemplazo realizado)";
});
