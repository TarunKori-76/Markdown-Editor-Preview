const input = document.getElementById("markdownInput");
const preview = document.getElementById("preview");
const clearBtn = document.getElementById("clearBtn");
const pdfBtn = document.getElementById("pdfBtn");

// Initial content
input.value = `# Markdown Editor

This is a **classic Markdown editor**.

## Features
- Live preview
- Clean UI
- Export as PDF
- Responsive design

### Code Example
\`\`\`js
console.log("Hello Markdown!");
\`\`\`

> Write fast. Preview instantly.
`;

renderPreview();

// Live preview
input.addEventListener("input", renderPreview);

function renderPreview() {
  preview.innerHTML = marked.parse(input.value);
}

// Clear editor
clearBtn.addEventListener("click", () => {
  if (!confirm("Clear the editor?")) return;
  input.value = "";
  renderPreview();
});

// PDF Preview (Print)
pdfBtn.addEventListener("click", () => {
  window.print();
});
