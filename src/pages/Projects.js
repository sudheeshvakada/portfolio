import React from "react";

function Projects() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>My Projects</h1>

      <div style={{ marginBottom: "20px" }}>
        <h3>Memory Game</h3>
        <p>
          Developed an interactive Memory Game using HTML, CSS, and JavaScript.
          Implemented card flipping logic to match pairs based on memory.
          Used state management to track selected cards and matched pairs.
          Designed a shuffle algorithm to randomize cards every game.
          Added timer and score tracking for better user engagement.
          Implemented win condition logic to detect when all pairs are matched.
        </p>
        <a href="https://github.com/sudheeshvakada/memory-game">
          View on GitHub
        </a>
      </div>

      <div style={{ marginBottom: "20px" }}>
  <h3>Natural Language Processing Project</h3>
  <p>
    Developed an NLP-based application to process and analyze textual data.
    Implemented techniques such as text preprocessing, tokenization, and
    feature extraction. Applied machine learning/NLP models to derive
    meaningful insights from text data.
  </p>
  <a href="https://github.com/sudheeshvakada/nlp-project">
    View on GitHub
  </a>
</div>
    </div>
  );
}

export default Projects;