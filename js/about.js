const members = [
    { id: 1, name: "مهاب أحمد علي", question: "من خلال صفحة ويب يشرح الطبقات الثلاث لتطبيق الويب ودور كل منها وأين تُخزن البيانات الحساسة مع رسم مخطط يوضح الطبقات ومسار البيانات بينها." },
    { id: 2, name: "علي محمود علي", question: "من خلال صفحة ويب يشرح دورة الطلب والاستجابة في نموذج العميل/الخادم وطريقتي GET و POST وأين تظهر البيانات في كل منها." },
    { id: 3, name: "معتز عبد الباقي محجوب", question: "من خلال صفحة ويب يصف كيف يحمي HTTPS البيانات أثناء الانتقال ودور API وفصل قاعدة البيانات في منع الوصول المباشر." },
    { id: 4, name: "مؤمن وائل الفولي", question: "من خلال صفحة ويب يوضح الفرق بين HTTP و HTTPS." },
    { id: 5, name: "مهدي أحمد مهدي", question: "من خلال صفحة ويب يقيم إلى أي مدى يكفي التشفير وفصل قاعدة البيانات مبيناً حدودها ويصوغ خلاصة موجزة تجيب عن السؤال الرئيسي." }
];

let currentIndex = 0;
const tabs = document.querySelectorAll(".tab-btn");
const panelContent = document.getElementById("panelContent");

function renderPanel(index) {
    const member = members[index];
    panelContent.innerHTML = `<h3>${member.name}</h3><p>${member.question}</p>`;
    updateActive(index);
}

function updateActive(index) {
    tabs.forEach((tab, i) => {
        const isActive = i === index;
        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-selected", isActive);
    });
    history.replaceState(null, "", `#member-${members[index].id}`);
}

tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
        currentIndex = i;
        renderPanel(currentIndex);
    });
});

// Keyboard Navigation
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && currentIndex < members.length - 1) {
        currentIndex++;
        renderPanel(currentIndex);
    } else if (e.key === "ArrowRight" && currentIndex > 0) {
        currentIndex--;
        renderPanel(currentIndex);
    }
});

// Timeline Observer
const steps = document.querySelectorAll(".tl-step");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

steps.forEach((step) => observer.observe(step));

renderPanel(currentIndex);

// Year in Footer
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}