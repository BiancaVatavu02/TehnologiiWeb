"use strict";
const STORAGE_KEY = "ideas";
let ideas = [];
function loadIdeas() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored)
        return [];
    try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    }
    catch (_a) {
        return [];
    }
}
function saveIdeas() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
}
window.addEventListener("DOMContentLoaded", () => {
    const ideaForm = document.getElementById("ideaForm");
    const ideaList = document.getElementById("ideaList");
    if (!ideaForm || !ideaList) {
        console.error("Elementele formularului sau listei nu au fost găsite.");
        return;
    }
    // ✅ Load from localStorage when the page opens (persistent storage requirement)
    ideas = loadIdeas();
    renderIdeas(ideaList);
    ideaForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const titleInput = document.getElementById("title");
        const descInput = document.getElementById("description");
        const authorInput = document.getElementById("author");
        if (!titleInput || !descInput || !authorInput) {
            console.error("Nu s-au gasit input-urile pentru idee");
            return;
        }
        const newIdea = {
            title: titleInput.value.trim(),
            description: descInput.value.trim(),
            author: authorInput.value.trim(),
            date: new Date().toLocaleString(),
        };
        if (!newIdea.title || !newIdea.description || !newIdea.author) {
            alert("Toate câmpurile sunt obligatorii!");
            return;
        }
        ideas.push(newIdea);
        saveIdeas();
        renderIdeas(ideaList);
        ideaForm.reset();
    });
});
function renderIdeas(ideaList) {
    ideaList.innerHTML = "";
    ideas.forEach((idea) => {
        const li = document.createElement("li");
        li.innerHTML = `
      <strong>${idea.title}</strong>
      <p>${idea.description}</p>
      <small>Propus de: <em>${idea.author}</em> – ${idea.date}</small>
    `;
        ideaList.appendChild(li);
    });
}
