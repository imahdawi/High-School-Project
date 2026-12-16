let outputs = [];
let filtered = [];
let activeFilter = "all";
let searchTerm = "";

const grid = document.getElementById("outputsGrid");
const emptyState = document.getElementById("emptyState");
const filterTabs = document.getElementById("filterTabs");
const searchInput = document.getElementById("searchInput");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const outputCount = document.getElementById("outputCount");
const lastUpdate = document.getElementById("lastUpdate");
const activityList = document.getElementById("activityList");

const modal = document.getElementById("outputModal");
const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalType = document.getElementById("modalType");
const modalTitle = document.getElementById("modalTitle");
const modalOwner = document.getElementById("modalOwner");
const modalDesc = document.getElementById("modalDesc");

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

async function loadOutputs() {
    try {
        const res = await fetch("../assets/data/outputs.json");
        outputs = await res.json();
        filtered = outputs;
        init();
    } catch (err) {
        console.error("Failed to load outputs:", err);
        grid.innerHTML = '<p class="empty-state">تعذر تحميل النواتج. شغّل الصفحة عبر Live Server.</p>';
    }
}

function init() {
    renderCards();
    updateProgress();
    renderActivity();
}

function renderCards() {
    grid.innerHTML = "";

    if (filtered.length === 0) {
        emptyState.hidden = false;
        return;
    }
    emptyState.hidden = true;

    filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = item.featured ? "output-card output-card-featured" : "output-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `عرض تفاصيل ${item.title}`);

        if (item.featured && item.incidents) {
            const incidentsHtml = item.incidents
                .map((inc) => `
                    <div class="incident">
                        <div class="incident-head">
                            <span class="incident-num">#${inc.id}</span>
                            <span class="incident-layer">${inc.layer}</span>
                        </div>
                        <h4 class="incident-attack">${inc.attack}</h4>
                        <div class="incident-row incident-danger">
                            <span class="incident-tag">لو مكنش فيه حماية</span>
                            <p>${inc.without}</p>
                        </div>
                        <div class="incident-row incident-safe">
                            <span class="incident-tag">إزاي اتحمينا</span>
                            <p>${inc.defense}</p>
                        </div>
                    </div>
                `)
                .join("");

            card.innerHTML = `
                <div class="incidents-top">
                    <span class="incidents-tag">● INCIDENT REPORT — THREAT ANALYSIS</span>
                    <span class="incidents-date">${item.date}</span>
                </div>
                <div class="incidents-grid">
                    ${incidentsHtml}
                </div>
                <div class="incidents-outcome">
                    <span class="outcome-label">النتيجة</span>
                    <p>كل سيناريو كان كفيل يكسر التطبيق — لكن تكامل الطبقات الثلاث + HTTPS + API + فصل قاعدة البيانات أقفل كل الثغرات دي.</p>
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="output-thumb">
                    <img src="${item.image}" alt="${item.title}" loading="lazy"
                         onerror="this.style.display='none'">
                    <span class="output-status">${item.statusLabel}</span>
                </div>
                <div class="output-body">
                    <span class="output-type">${item.typeLabel}</span>
                    <h3>${item.title}</h3>
                    <p class="output-owner">${item.owner}</p>
                </div>
            `;
        }

        card.addEventListener("click", () => openModal(item));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal(item);
            }
        });

        grid.appendChild(card);
    });
}

function updateProgress() {
    const total = outputs.length;
    const done = outputs.filter((o) => o.status === "done").length;
    const percent = total ? Math.round((done / total) * 100) : 0;

    progressBar.style.width = `${percent}%`;
    progressText.textContent = `${percent}%`;
    outputCount.textContent = `${done} / ${total}`;
}

function renderActivity() {
    activityList.innerHTML = "";
    outputs.forEach((o) => {
        const li = document.createElement("li");
        li.innerHTML = `<span>&gt; ${o.owner.split(" ")[0]}</span> — uploaded ${o.typeLabel}: ${o.title}`;
        activityList.appendChild(li);
    });

    if (outputs.length > 0) {
        const dates = outputs.map((o) => o.date).sort();
        lastUpdate.textContent = dates[dates.length - 1];
    }
}

filterTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    filterTabs.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    applyFilters();
});

searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    applyFilters();
});

function applyFilters() {
    filtered = outputs.filter((o) => {
        const matchType = activeFilter === "all" || o.type === activeFilter;
        const matchSearch = !searchTerm ||
            o.title.toLowerCase().includes(searchTerm) ||
            o.owner.toLowerCase().includes(searchTerm);
        return matchType && matchSearch;
    });
    renderCards();
}

function openModal(item) {
    modalImage.src = item.image;
    modalImage.alt = item.title;
    modalImage.onerror = function () { this.style.display = "none"; };
    modalType.textContent = item.typeLabel;
    modalTitle.textContent = item.title;
    modalOwner.textContent = item.owner;
    modalDesc.textContent = item.description;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
}

function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
});

loadOutputs();