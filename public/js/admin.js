const adminStatus = document.querySelector("#admin-status");
const addForm = document.querySelector("#add-form");

async function request(url, options) {
  const response = await fetch(url, options);
  if (response.status === 204) return null;
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

async function load() {
  const messages = await request("/api/messages");
  const destinations = await request("/api/destinations");

  document.querySelector("#messages").replaceChildren(...messages.map((m) => {
    const item = document.createElement("li");
    item.textContent = `${m.name} (${m.email}), ${m.topic}: ${m.message}`;
    return item;
  }));

  document.querySelector("#list").replaceChildren(...destinations.map((d) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = "Delete";
    button.addEventListener("click", () => run(() =>
      request(`/api/destinations/${d.id}`, { method: "DELETE" })));
    item.append(`${d.name} `, button);
    return item;
  }));
}

// Does an action, then refreshes both lists
async function run(action) {
  try {
    await action();
    await load();
    adminStatus.textContent = "";
  } catch (error) {
    adminStatus.textContent = error.message;
  }
}

addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  run(async () => {
    await request("/api/destinations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(addForm)))
    });
    addForm.reset();
  });
});

run(async () => {});
