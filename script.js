function askQuestion() {
  const query = document.getElementById('user-query').value.trim();

  if (!query) {
    alert("Please enter a question.");
    return;
  }

 
  const response = {
    answer: "The AI response to your question is: 'This is a sample answer to your query.'",
    source: "https://example.com/terms#7.3"
  };

  document.getElementById('ai-response').textContent = response.answer;
  document.getElementById('source-info').textContent = "📄 Source: " + response.source;
}