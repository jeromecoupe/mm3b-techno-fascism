const textsToSplit = document.querySelectorAll("[data-split-text]");

function init() {
  textsToSplit.forEach((el) => {
    let characterIndex = 0;
    let text = el.innerText;
    let words = text.split(" ");

    el.innerText = "";

    words.forEach((word, index) => {
      let wordSpan = document.createElement("span");
      wordSpan.classList.add("word");
      wordSpan.style.setProperty("--wordindex", index);

      let characters = word.split("");

      characters.forEach((char) => {
        characterIndex++;
        let charSpan = document.createElement("span");
        charSpan.classList.add("char");
        charSpan.style.setProperty("--charIndex", characterIndex);
        charSpan.innerText = `${char}`;

        wordSpan.appendChild(charSpan);
      });

      el.appendChild(wordSpan);
      el.appendChild(document.createTextNode(" "));
    });
  });
}

export { init };
