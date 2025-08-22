let listTodo = [];

function validateForm() {
  const taskInput = document.getElementById("task-input");
  const dueDateInput = document.getElementById("due-date-input");

  if (taskInput.value === "" || dueDateInput.value === "") {
    alert("Please Enter your activity!");
    console.log("Please Enter your activity!");
    return;
  } else {
    addList(taskInput.value, dueDateInput.value);
    console.log("berhasil terkirim");
  }
}

function addList(task, dueDate) {
  const taskInput = document.getElementById("task-input");
  const dueDateInput = document.getElementById("due-date-input");
  listTodo.push({
    task: task,
    dueDate: dueDate,
    status: "Pending",
  });
  console.log("Task added:", task);
  console.log(listTodo);
  taskInput.value = "";
  dueDateInput.value = "";

  renderTable();
}

function deleteAll() {
  listTodo = [];
  renderTable();
}

function toggleStatus(index) {
  listTodo[index].status =
    listTodo[index].status === "Pending" ? "Done" : "Pending";
  renderTable();
}

function deleteTask(index) {
  listTodo.splice(index, 1);
  renderTable();
}

function renderTable() {
  const tbody = document.getElementById("task-list");
  tbody.innerHTML = "";

  if (listTodo.length === 0) {
    tbody.innerHTML = `
          <tr>
            <td colspan="4" class="p-4 text-gray-400">No task found</td>
          </tr>`;
    return;
  }

  listTodo.forEach((listTodo, index) => {
    tbody.innerHTML += `
          <tr class="border-b border-gray-700">
            <td class="p-2 text-white">${listTodo.task}</td>
            <td class="p-2 text-white">${listTodo.dueDate}</td>
            <td class="p-2">
              <span class="${
                listTodo.status === "Done"
                  ? "text-green-400"
                  : "text-yellow-400"
              }">
                ${listTodo.status}
              </span>
            </td>
            <td class="p-2 flex justify-center gap-2">
              <button onclick="toggleStatus(${index})" class="bg-green-500 px-2 py-1 rounded text-white text-sm">Done</button>
              <button onclick="deleteTask(${index})" class="bg-red-500 px-2 py-1 rounded text-white text-sm">Delete</button>
            </td>
          </tr>
        `;
  });
}

function filterForm(event) {
  event.stopPropagation();
  document.getElementById("filterMenu").classList.toggle("hidden");
}

// Tutup dropdown kalau klik di luar
window.onclick = function (event) {
  const menu = document.getElementById("filterMenu");
  if (
    !menu.classList.contains("hidden") &&
    !event.target.closest("#filterMenu") &&
    !event.target.closest("filterBtn")
  ) {
    menu.classList.add("hidden");
  }
};

function applyFilter(type) {
  if (type === "abjadA_Z") {
    console.log("anda tekan abjad A-Z lo");
    listTodo.sort((a, b) => a.task.localeCompare(b.task));
  }
  if (type === "abjadZ_A") {
    console.log("anda tekan abjad Z-A lo");
    listTodo.sort((a, b) => b.task.localeCompare(a.task));
  } else if (type === "status") {
    console.log("anda tekan status lo");
    listTodo.sort((a, b) => a.status.localeCompare(b.status));
  } else if (type === "oldest") {
    console.log("anda tekan oldest lo");
    listTodo.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  } else if (type === "newest") {
    console.log("anda tekan newest lo");
    listTodo.sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));
  }

  renderTable();
  document.getElementById("filterMenu").classList.add("hidden");
}
