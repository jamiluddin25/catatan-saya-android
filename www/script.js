const addBtn = document.getElementById("addBtn");
const formOverlay = document.getElementById("formOverlay");
const noteForm = document.getElementById("noteForm");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const closeFormBtn = document.getElementById("closeFormBtn");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const notesContainer = document.getElementById("notes");
const searchInput = document.getElementById("search");
const searchPanel = document.getElementById("searchPanel");
const searchToggle = document.getElementById("searchToggle");
const noteCount = document.getElementById("noteCount");
const monthHeading = document.getElementById("monthHeading");
const menuBtn = document.getElementById("menuBtn");
const moreBtn = document.getElementById("moreBtn");
const menuPanel = document.getElementById("menuPanel");
const themeBtn = document.getElementById("themeBtn");
const sortBtn = document.getElementById("sortBtn");
const themeMeta = document.querySelector('meta[name="theme-color"]');

let notes = [];
try {
    const storedNotes = JSON.parse(localStorage.getItem("catatan") || "[]");
    notes = Array.isArray(storedNotes) ? storedNotes : [];
} catch (error) {
    notes = [];
}

let editIndex = null;
let newestFirst = true;

function saveNotes() {
    try {
        localStorage.setItem("catatan", JSON.stringify(notes));
    } catch (error) {
        alert("Catatan tidak dapat disimpan. Penyimpanan browser mungkin penuh.");
    }
}

function formatDate(dateValue) {
    if (!dateValue) return "Tanggal tidak tersedia";
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return "Tanggal tidak tersedia";
    return date.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}

function updateCount() {
    noteCount.textContent = `${notes.length} catatan`;
    const dates = notes.map(note => new Date(note.date)).filter(date => !Number.isNaN(date.getTime()));
    if (dates.length) {
        const latest = dates.sort((a, b) => b - a)[0];
        monthHeading.textContent = latest.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
        monthHeading.textContent = monthHeading.textContent.charAt(0).toUpperCase() + monthHeading.textContent.slice(1);
    } else {
        monthHeading.textContent = "Catatan";
    }
}

function showNotes(keyword = "") {
    notesContainer.innerHTML = "";
    updateCount();

    const term = keyword.trim().toLowerCase();
    const visibleNotes = notes
        .map((note, index) => ({ ...note, index }))
        .filter(note => `${note.title || ""} ${note.content || ""}`.toLowerCase().includes(term))
        .sort((a, b) => {
            const aDate = new Date(a.date || 0).getTime() || 0;
            const bDate = new Date(b.date || 0).getTime() || 0;
            return newestFirst ? bDate - aDate : aDate - bDate;
        });

    if (!visibleNotes.length) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = term ? "Catatan tidak ditemukan." : "Belum ada catatan. Tekan tombol + untuk membuat catatan.";
        notesContainer.appendChild(empty);
        return;
    }

    visibleNotes.forEach(note => {
        const card = document.createElement("article");
        card.className = "note-card";

        const title = document.createElement("h3");
        title.textContent = note.title || "(Tanpa judul)";

        const content = document.createElement("p");
        content.textContent = note.content || "";

        const date = document.createElement("small");
        date.textContent = formatDate(note.date);

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => openForm(note.index));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Hapus";
        deleteBtn.addEventListener("click", () => {
            if (confirm("Yakin ingin menghapus catatan ini?")) {
                notes.splice(note.index, 1);
                saveNotes();
                showNotes(searchInput.value);
            }
        });

        actions.append(editBtn, deleteBtn);
        card.append(title, content, date, actions);
        notesContainer.appendChild(card);
    });
}

function openForm(index = null) {
    editIndex = index;
    const editing = index !== null;
    noteTitle.value = editing ? (notes[index].title || "") : "";
    noteContent.value = editing ? (notes[index].content || "") : "";
    document.getElementById("formHeading").textContent = editing ? "Edit Catatan" : "Catatan Baru";
    saveBtn.textContent = editing ? "Simpan Perubahan" : "Simpan Catatan";
    formOverlay.hidden = false;
    setTimeout(() => noteTitle.focus(), 50);
}

function closeForm() {
    formOverlay.hidden = true;
    noteTitle.value = "";
    noteContent.value = "";
    editIndex = null;
}

addBtn.addEventListener("click", () => openForm());
saveBtn.addEventListener("click", () => {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (!title || !content) {
        alert("Judul dan isi catatan harus diisi!");
        return;
    }

    if (editIndex === null) {
        notes.push({ title, content, date: new Date().toISOString() });
    } else {
        notes[editIndex] = { ...notes[editIndex], title, content };
    }

    saveNotes();
    closeForm();
    showNotes(searchInput.value);
});
cancelBtn.addEventListener("click", closeForm);
closeFormBtn.addEventListener("click", closeForm);
formOverlay.addEventListener("click", event => {
    if (event.target === formOverlay) closeForm();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeForm();
        menuPanel.hidden = true;
    }
});

searchToggle.addEventListener("click", () => {
    searchPanel.hidden = !searchPanel.hidden;
    if (!searchPanel.hidden) searchInput.focus();
    else {
        searchInput.value = "";
        showNotes();
    }
});
searchInput.addEventListener("input", () => showNotes(searchInput.value));

function toggleMenu() {
    menuPanel.hidden = !menuPanel.hidden;
    menuBtn.setAttribute("aria-expanded", String(!menuPanel.hidden));
}
menuBtn.addEventListener("click", toggleMenu);
moreBtn.addEventListener("click", toggleMenu);

let currentTheme = "dark";
try {
    currentTheme = localStorage.getItem("theme") ||
        localStorage.getItem("catatan-theme") || "dark";
} catch (error) {}

function applyTheme() {
    const isLight = currentTheme === "light";
    document.body.classList.toggle("light-mode", isLight);
    document.body.classList.toggle("dark-mode", !isLight);
    themeBtn.innerHTML = isLight ? "🌙 <span>Mode gelap</span>" : "☀️ <span>Mode terang</span>";
    if (themeMeta) themeMeta.content = isLight ? "#f4f4f6" : "#050505";
}
themeBtn.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    try {
        localStorage.setItem("theme", currentTheme);
        localStorage.setItem("catatan-theme", currentTheme);
    } catch (error) {}
    applyTheme();
});
sortBtn.addEventListener("click", () => {
    newestFirst = !newestFirst;
    sortBtn.innerHTML = newestFirst ? "↕ <span>Urutkan: terbaru</span>" : "↕ <span>Urutkan: terlama</span>";
    showNotes(searchInput.value);
});

applyTheme();
showNotes();
