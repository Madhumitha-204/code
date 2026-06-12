async function getQuote() {
  const response = await fetch("/quote");
  const data = await response.json();

  document.getElementById("quote").innerText = data.quote;
  document.getElementById("author").innerText = data.author;

  loadHistory();
}

async function loadHistory() {
  const response = await fetch("/history");
  const quotes = await response.json();

  const history = document.getElementById("history");
  history.innerHTML = "";

  quotes.forEach(q => {
    history.innerHTML += `<li>${q.quote} - ${q.author}</li>`;
  });
}

loadHistory();