var author = "";
var quote = "";
// Getting the quote and author elements
var authorText = document.getElementById("author");
var quoteText = document.getElementById("quote");

// Get a random quote from the api
const URL =
  // "https://randomfox.ca/floof/?ref=apilist.fun";
  "https://api.quotable.io/random";
fetch(URL, {
  method: "GET",
})
  .then((response) => response.json())
  .then((json) => {
    const data = json;
    // Assign the quote
    authorText.innerHTML = data.author;
    quoteText.innerHTML = data.content;
  });
