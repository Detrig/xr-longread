const demo = document.querySelector("[data-demo]");
const tabs = Array.from(demo.querySelectorAll("[role=tab]"));
const viewLabel = document.getElementById("view-label");
const markerLabel = document.getElementById("marker-label");

const modes = {
  vr: { view: "Виртуальный стенд", marker: "Точка осмотра" },
  ar: { view: "Реальный стенд с подсказкой", marker: "Корпус насоса" },
  mr: { view: "Реальный стенд с цифровой моделью", marker: "Модель узла" }
};

function activateTab(activeTab) {
  const mode = activeTab.dataset.mode;
  demo.dataset.mode = mode;
  viewLabel.textContent = modes[mode].view;
  markerLabel.textContent = modes[mode].marker;
  for (const tab of tabs) {
    const selected = tab === activeTab;
    tab.setAttribute("aria-selected", selected);
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", event => {
    const positions = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    const next = tabs[positions[event.key]];
    activateTab(next);
    next.focus();
  });
});

const form = document.getElementById("roi-form");
const costInput = document.getElementById("roi-cost");
const benefitInput = document.getElementById("roi-return");
const netValue = document.getElementById("net-value");
const roiValue = document.getElementById("roi-value");
const calcMessage = document.getElementById("calc-message");
const number = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 2,
  signDisplay: "exceptZero"
});

function updateRoi() {
  if (!costInput.validity.valid || !benefitInput.validity.valid) {
    netValue.textContent = "—";
    roiValue.textContent = "—";
    calcMessage.textContent = "Введите положительные затраты и выгоду от 0 до 10 000 000 тыс. ₽.";
    return;
  }
  const cost = costInput.valueAsNumber;
  const net = benefitInput.valueAsNumber - cost;
  netValue.textContent = number.format(net) + " тыс. ₽";
  roiValue.textContent = number.format(net / cost * 100) + "%";
  if (net > 0) calcMessage.textContent = "При этих вводных выгода покрывает затраты.";
  else if (net < 0) calcMessage.textContent = "При этих вводных выгода ниже затрат.";
  else calcMessage.textContent = "Выгода равна затратам.";
}

form.addEventListener("input", updateRoi);
form.addEventListener("submit", event => event.preventDefault());
updateRoi();

