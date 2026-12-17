let text = document.getElementById("text");
let wordCount = document.getElementById("wordCount");
let charCount = document.getElementById("charCount");

text.addEventListener("input", function() {
    let value = text.value;
    charCount.innerText = value.length;

    let words = value.trim().split(/\s+/);

    if (value.trim() == "") {
        wordCount.innerText = 0;
    } else {
        wordCount.innerText = words.length;
    }
});
