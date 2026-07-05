# ✍️ Live String Metrics Engine & Character Counter

A real-time text validation utility that hooks directly into user input streams to monitor character counts, compute length limitations dynamically, and update state typography on the fly.

### 🔗 Links
- **Live Demo URL:** https://alexandredark-glitch.github.io/Simple-real-time-character-counting-App-with-tailwind-and-js
- **Source Code:** https://github.com/Alexandredark-glitch/Simple-real-time-character-counting-App-with-tailwind-and-js

### 🛠️ Built With
<div align="left">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
</div>

### 🚀 Key Technical Highlights

- **Asynchronous Input Stream Monitoring:** Capitalized on the lightweight HTML5 `input` event listener strategy to capture character changes immediately as text blocks are modified, offering a superior UX compared to outdated legacy triggers like `keyup`.
- **Hybrid Input Constraint System:** Implemented defensive design mechanics by combining structural native validation limits (`maxlength="50"`) directly with runtime script operations to reliably protect the state pipeline from string overflows.
- **Dynamic Conditional Rendering:** Programmed a swift variable comparison routine (`input >= 50`) that leverages inline ternary expressions to automatically switch layout color variables when boundary thresholds are saturated.
- **Semantic Textarea Interactivity:** Styled interactive text collection environments cleanly via modular Tailwind configuration tools, leveraging pseudo-selectors such as `placeholder-shown:` to optimize standard reading alignments gracefully.
