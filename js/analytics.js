// Year in Footer
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Placeholder for future analytics integration:
// - fetch("../assets/data/stats.json")
// - render KPI values
// - initialize charts (Chart.js)
console.log("Analytics module: UI ready, data integration pending.");