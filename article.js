const demo = document.querySelector("[data-demo]");
const tabs = Array.from(demo.querySelectorAll("[role=tab]"));
const markerLabel = document.getElementById("marker-label");

const markers = {
  vr: "Точка осмотра",
  ar: "Корпус насоса",
  mr: "Модель узла"
};

function activateTab(activeTab) {
  const mode = activeTab.dataset.mode;
  demo.dataset.mode = mode;
  markerLabel.textContent = markers[mode];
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
  calcMessage.textContent = "";
}

form.addEventListener("input", updateRoi);
form.addEventListener("submit", event => event.preventDefault());
updateRoi();

