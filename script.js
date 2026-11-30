// Uppgift 4 – Hämta element med olika DOM-funktioner
const styleCheckbox = document.getElementById("divStyle"); 
const textFields = document.getElementsByClassName("textfield"); 
const removeButton = document.querySelector("button"); 
const box = document.querySelector("#box"); 

// Uppgift 5 – Funktionsdeklaration som eventlyssnare till textfälten
function handleTextFieldEvent(event) {
  // Skriv ut avsändaren (target) till konsolen
  console.log(event.target);

  // Om avsändaren är fältet med id "content", skriv dess värde i div-elementet
  if (event.target.id === "content") {
    box.textContent = event.target.value;
  }
}

// Uppgift 6 – Koppla eventlyssnare

// Textfälten: "input" körs när man skriver, "blur" när man lämnar fältet
for (const field of textFields) {
  field.addEventListener("input", handleTextFieldEvent);
  field.addEventListener("blur", handleTextFieldEvent);
}

// Checkboxen: anonym funktion som ändrar div-elementets bakgrundsfärg
styleCheckbox.addEventListener("change", function () {
  const colorValue = document.getElementById("color").value;
  box.style.backgroundColor = colorValue;
});

// Knappen: anonym funktion som tar bort div-elementet ur DOM-trädet
removeButton.addEventListener("click", function () {
  box.remove();
});
