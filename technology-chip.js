let chips = [
  // Frontend & Styling
  { name: "typescript", color: "#3178c6" },
  { name: "javascript", color: "#f7df1e" },
  { name: "react", color: "#58c4dc" },
  { name: "svelte", color: "#ff001b" },
  { name: "css", color: "#264de4" },
  { name: "tailwind", color: "#2445ea" },
  { name: "phaser.js", color: "#ff2bd6" },

  // Backend & Languages
  { name: "python", color: "#3776ab" },
  { name: "django", color: "#095a20" },
  { name: "java", color: "#b07219" },
  { name: "springboot", color: "#6db33f" },
  { name: "node.js", color: "#499542" },

  // Desktop & Mobile
  { name: "tauri", color: "#ffc13b" },
  { name: "android", color: "#3ddc84" },

  // Database
  { name: "sql", color: "#e38c00" },
  { name: "postgres", color: "#336791" },

  // DevOps & Systems
  { name: "docker", color: "#2496ed" },
  { name: "linux", color: "#fcc624" },
];

let element = document.getElementById("chip-holder");
let html = "";

chips.forEach((c) => {
  html += `<div class="chip" style="--chip-color: ${c.color}">${c.name}</div>`;
});

if (element) {
  element.innerHTML = html;
}
