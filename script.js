const form = document.getElementById("signalForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  lane: document.getElementById("lane"),
  hold: document.getElementById("hold"),
  riskSummary: document.getElementById("riskSummary"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Launch support retainer",
  goal: "Ship the highest-impact launch assets this week",
  items: [
    "Finalize landing page hero",
    "Approve ad copy",
    "Resize social images",
    "Check analytics tags",
    "Polish internal notes",
  ].join("\n"),
  constraint: "Only one review window remains before launch",
  risk: "Launch slips and low-value tasks eat execution time",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildSignal(values) {
  const items = toItems(values.items);
  const active = items.slice(0, 3);
  const hold = items.slice(3);

  outputs.lane.textContent =
    active.length > 0
      ? active.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add delivery items to generate the active lane.";

  outputs.hold.textContent =
    hold.length > 0
      ? hold.map((item) => `- ${item}`).join("\n")
      : "- No hold items yet.";

  outputs.riskSummary.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `Delivery goal: ${values.goal || "No delivery goal entered yet."}`,
    `Constraint: ${values.constraint || "No constraint entered yet."}`,
    `If delivery stays spread out, ${values.risk || "execution quality will drop"}.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, I am narrowing the current delivery queue into one active lane.`,
    ``,
    `Active lane: ${active.join(", ") || "no active delivery items yet"}.`,
    `Hold queue: ${hold.join(", ") || "nothing on hold yet"}.`,
    ``,
    `Given ${values.constraint || "current constraints"}, this is the cleanest path to protect ${values.goal || "the delivery goal"} and avoid ${values.risk || "avoidable delivery churn"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    items: String(data.get("items") || "").trim(),
    constraint: String(data.get("constraint") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildSignal(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildSignal(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildSignal(sampleData);
