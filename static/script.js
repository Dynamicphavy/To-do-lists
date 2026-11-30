const input = document.querySelector("#to_do_name");
const addButton = document.querySelector("#to_do_add_btn");
const taskList = document.querySelector("#to_do_list");

async function addTask(task) {
  const response = await fetch("/api/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task, done: false }),
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}

// Display one task
function renderTask(task) {
  const li = document.createElement("li");

  const item = document.createElement("div");
  item.className = "to-do-item";

  const text = document.createElement("div");
  text.className = "to-do";
  text.textContent = task.task;

  item.append(text);
  li.append(item);
  taskList.append(li);
}

addButton.addEventListener("click", async () => {
  const originalValue = input.value;
  const task = originalValue.trim();
  if (!task) return;

  addButton.disabled = true;
  try {
    renderTask(await addTask(task));
    if (input.value === originalValue) input.value = "";
  } catch (error) {
    alert(`Could not add task: ${error.message}`);
  } finally {
    addButton.disabled = false;
  }
});
