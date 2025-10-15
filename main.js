const inputText = document.getElementById("inputText");
const searchWord = document.getElementById("searchWord");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");
const highlightedText = document.getElementById("highlightedText");

searchBtn.addEventListener("click", () => {
  const text = inputText.value;
  const word = searchWord.value.trim();

  if (!text || !word) {
    result.textContent = "Por favor, ingresa texto y palabra a buscar.";
    highlightedText.innerHTML = "";
    return;
  }

  
  const regex = new RegExp(`\\b(${word})\\b`, "gi");

  const matches = text.match(regex);
  const count = matches ? matches.length : 0;
  result.textContent = `La palabra "${word}" aparece ${count} veces.`;


  const highlighted = text.replace(regex, '<span class="highlight">$1</span>');
  highlightedText.innerHTML = highlighted;
});
