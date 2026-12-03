document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // SECTION 1 LOGIC (Exercise 1)
  // ==========================================
  const essenceCircle = document.getElementById("essence-circle");
  const greenBtn = document.getElementById("btn-green");
  const blueBtn = document.getElementById("btn-blue");
  const redBtn = document.getElementById("btn-red");

  if (essenceCircle && greenBtn && blueBtn && redBtn) {
    greenBtn.addEventListener("click", () => {
      essenceCircle.style.backgroundColor = "green";
      console.log("Se pulsó el botón verde");
    });

    blueBtn.addEventListener("click", () => {
      essenceCircle.style.backgroundColor = "blue";
      console.log("Se pulsó el botón azul");
    });

    redBtn.addEventListener("click", () => {
      essenceCircle.style.backgroundColor = "red";
      console.log("Se pulsó el botón rojo");
    });
  }

  // ==========================================
  // SECTION 2 LOGIC (Exercise 2)
  // ==========================================
  const fragrances = [
    { phrase: "El perfume es la forma más intensa del recuerdo", likes: 3 },
    { phrase: "Un buen aroma habla antes de que digas una palabra", likes: 2 },
    { phrase: "La elegancia invisible de Maison WM", likes: 5 }
  ];

  const listContainer = document.getElementById("fragrances-list");
  const fragranceForm = document.getElementById("fragrance-form");

  function renderFragrances() {
    if (!listContainer) return;
    listContainer.innerHTML = "";

    fragrances.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "fragrance-card";

      card.innerHTML = `
        <div class="card-text">
          <p>"${item.phrase}"</p>
          <p class="likes-count">(${item.likes} likes)</p>
        </div>
        <div>
          <button type="button" class="vote-btn" data-action="add" data-index="${index}">+</button>
          <button type="button" class="vote-btn" data-action="subtract" data-index="${index}">-</button>
        </div>
      `;

      listContainer.appendChild(card);
    });
  }

  if (listContainer) {
    listContainer.addEventListener("click", (event) => {
      if (event.target.classList.contains("vote-btn")) {
        const index = Number(event.target.dataset.index);
        const action = event.target.dataset.action;

        if (action === "add") {
          console.log(`Se pulsó el botón + de la frase ${index}`);
          fragrances[index].likes++;
        } else if (action === "subtract") {
          console.log(`Se pulsó el botón - de la frase ${index}`);
          if (fragrances[index].likes > 0) {
            fragrances[index].likes--;
          }
        }

        renderFragrances();
      }
    });
  }

  if (fragranceForm) {
    fragranceForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const phraseValue = document.getElementById("input-phrase").value.trim();
      const likesValue = document.getElementById("input-likes").value.trim();

      if (phraseValue === "" || likesValue === "") {
        console.log("Faltan datos");
        return;
      }

      fragrances.push({
        phrase: phraseValue,
        likes: Number(likesValue)
      });

      console.log(`Se ha añadido el elemento: ${phraseValue}`);
      fragranceForm.reset();
      renderFragrances();
    });
  }

  // Initial render
  renderFragrances();
});
