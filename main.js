let name = document.querySelector("#name");
let btn = document.querySelector("#btn");
let container = document.querySelector(".container");

btn.addEventListener("click", () => {
  let obj = {
    name: name.value,
    id: Date.now(),
  };
  let data = JSON.parse(localStorage.getItem("user")) || [];
  data.push(obj);
  localStorage.setItem("user", JSON.stringify(data));
  name.value = "";
  read();
});

function read() {
  container.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("user")) || [];

  data.forEach((el) => {
    console.log(el.name);

    let name1 = document.createElement("h2");
    let delBtn = document.createElement("button");

    name1.textContent = el.name;
    delBtn.textContent = "delete";

    container.append(name1, delBtn);

    delBtn.addEventListener("click", () => {
      deleteTask(el.id);
    });
  });
}

function deleteTask(id) {
  let data = JSON.parse(localStorage.getItem("user")) || [];
  data = data.filter((el) => el.id !== id);
  localStorage.setItem("user", JSON.stringify(data));
  read();
}

read();
