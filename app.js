const dbName = "RecipeLogDB";
const storeName = "logs";

let db;
const request = indexedDB.open(dbName, 1);

request.onupgradeneeded = function (e) {
  db = e.target.result;
  db.createObjectStore(storeName, { keyPath: "id", autoIncrement: true });
};

request.onsuccess = function (e) {
  db = e.target.result;
  loadLogs();
};

document.getElementById("recipeForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const memo = document.getElementById("memo").value;

  const tx = db.transaction(storeName, "readwrite");
  tx.objectStore(storeName).add({ title, date, memo });
  tx.oncomplete = () => {
    e.target.reset();
    loadLogs();
  };
});

function loadLogs() {
  const tx = db.transaction(storeName, "readonly");
  const store = tx.objectStore(storeName);
  const request = store.getAll();

  request.onsuccess = function () {
    const list = document.getElementById("logList");
    list.innerHTML = "";
    request.result.forEach(log => {
      const li = document.createElement("li");
      li.textContent = `${log.date} - ${log.title}：${log.memo}`;
      list.appendChild(li);
    });
  };
}