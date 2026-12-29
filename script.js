const projects = [
  {
    title: "Terrain",
    category: "01 / Концепт интерфейса",
    text: "Исследование тёмного интерфейса для аналитической платформы. Контрастные данные, компактная сетка и тёплые акценты помогают выделить важные показатели."
  },
  {
    title: "Forma",
    category: "02 / Типографическая система",
    text: "Типографический этюд о форме и ритме. Буквы выстраиваются по модульной сетке, а выразительный масштаб создаёт основу для плакатов и цифровых носителей."
  },
  {
    title: "Field",
    category: "03 / Визуальная идентичность",
    text: "Концепция визуального языка на основе концентрических линий. Геометрический мотив меняет масштаб и сохраняет узнаваемость в статичных и движущихся композициях."
  }
];

const services = [
  { name: "WEB", color: "#bd783f", text: "Промосайты и портфолио с выразительной типографикой, адаптивной сеткой и понятной навигацией." },
  { name: "UI / UX", color: "#d3c7b5", text: "Проектирование пользовательских сценариев, прототипы и интерфейсы для веба и мобильных устройств." },
  { name: "BRAND", color: "#a88972", text: "Визуальный язык бренда: типографика, композиция и правила применения на цифровых носителях." },
  { name: "SYSTEM", color: "#b5b3ac", text: "Библиотеки компонентов и состояний, которые помогают сохранять последовательность интерфейса при росте продукта." }
];

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  navigation.classList.remove("open");
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", event => {
  if (!navigation.contains(event.target) && !menu.contains(event.target)) closeMenu();
});
window.matchMedia("(min-width: 1101px)").addEventListener("change", closeMenu);

const options = [...document.querySelectorAll("[data-service]")];
function selectService(index) {
  const service = services[index];
  if (!service) return;
  options.forEach((option, i) => {
    option.classList.toggle("active", i === index);
    option.setAttribute("aria-pressed", String(i === index));
  });
  document.querySelector("#visual-name").textContent = service.name;
  document.querySelector("#visual-code").textContent = "0" + (index + 1) + " / 04";
  document.querySelector("#service-visual-card").style.backgroundColor = service.color;
  document.querySelector("#service-description").textContent = service.text;
}
options.forEach((option, index) => {
  option.addEventListener("click", () => selectService(index));
  option.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") selectService(index);
  });
});

const projectDialog = document.querySelector("#project-dialog");
const briefDialog = document.querySelector("#brief-dialog");
let lastTrigger;
function showDialog(dialog, trigger) {
  lastTrigger = trigger;
  dialog.showModal();
}
document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[Number(button.dataset.project)];
    document.querySelector("#project-dialog-title").textContent = project.title;
    document.querySelector("#project-dialog-category").textContent = project.category;
    document.querySelector("#project-dialog-text").textContent = project.text;
    const art = button.querySelector(".project-art").cloneNode(true);
    document.querySelector("#project-dialog-art").replaceChildren(art);
    showDialog(projectDialog, button);
  });
});
document.querySelectorAll("[data-brief]").forEach(button => {
  button.addEventListener("click", () => {
    closeMenu();
    showDialog(briefDialog, button);
  });
});
document.querySelectorAll("dialog").forEach(dialog => {
  function closeAnimated() {
    if (dialog.classList.contains("is-closing")) return;
    dialog.classList.add("is-closing");
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 240;
    window.setTimeout(() => {
      dialog.close();
      dialog.classList.remove("is-closing");
    }, delay);
  }
  dialog.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", closeAnimated));
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    closeAnimated();
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeAnimated();
  });
  dialog.addEventListener("close", () => {
    if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus();
  });
});

document.querySelector("#brief-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const brief = "Бриф для Timorim Studio\nИмя: " + data.get("name").trim() +
    "\nНаправление: " + data.get("type") + "\nО проекте: " + data.get("details").trim();
  const status = document.querySelector("#form-status");
  const link = document.querySelector("#telegram-link");
  link.href = "https://t.me/timorimstud?text=" + encodeURIComponent(brief);
  link.hidden = false;
  status.textContent = "Сообщение готово. Откройте Telegram и отправьте его в чате.";
  link.focus();
});

const preview = document.querySelector(".hero-preview");
preview.addEventListener("click", () => {
  preview.setAttribute("aria-pressed", String(preview.getAttribute("aria-pressed") !== "true"));
});
preview.addEventListener("pointerleave", event => {
  if (event.pointerType === "mouse") preview.setAttribute("aria-pressed", "false");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") preview.setAttribute("aria-pressed", "false");
});
document.addEventListener("pointerdown", event => {
  if (!preview.contains(event.target)) preview.setAttribute("aria-pressed", "false");
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const elements = [...document.querySelectorAll(".reveal")];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.documentElement.classList.add("motion-ready");
  elements.forEach((element, index) => {
    element.style.setProperty("--delay", (index % 3) * 50 + "ms");
    observer.observe(element);
  });
}
