interface Idea {
  title: string;
  description: string;
  author: string;
  date: string;
}

const STORAGE_KEY = "ideas";
let ideas: Idea[] = [];

function loadIdeas(): Idea[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    const parsed = JSON.parse(stored) as Idea[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveIdeas(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
}

window.addEventListener("DOMContentLoaded", () => {
  const ideaForm = document.getElementById("ideaForm") as HTMLFormElement | null;
  const ideaList = document.getElementById("ideaList") as HTMLUListElement | null;

  if (!ideaForm || !ideaList) {
    console.error("Elementele formularului sau listei nu au fost găsite.");
    return;
  }

  // ✅ Load from localStorage when the page opens (persistent storage requirement)
  ideas = loadIdeas();
  renderIdeas(ideaList);

  ideaForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const titleInput = document.getElementById("title") as HTMLInputElement | null;
    const descInput = document.getElementById("description") as HTMLTextAreaElement | null;
    const authorInput = document.getElementById("author") as HTMLInputElement | null;

    if (!titleInput || !descInput || !authorInput) {
      console.error("Nu s-au gasit input-urile pentru idee");
      return;
    }

    const newIdea: Idea = {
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

function renderIdeas(ideaList: HTMLUListElement): void {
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
