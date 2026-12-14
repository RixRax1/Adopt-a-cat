// Find all cat cards that open a dialog.
const catCards = document.querySelectorAll("[data-dialog]");

catCards.forEach((card) => {
  card.addEventListener("click", () => {
    // Read the ID of the dialog linked to this card.
    const dialogId = card.dataset.dialog;
    const dialog = document.getElementById(dialogId);

    // Open the dialog.
    dialog.showModal();
  });
});

// Connect each close button to its dialog.
const closeButtons = document.querySelectorAll(".dialog-close");

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = button.closest("dialog");
    dialog.close();
  });
});
