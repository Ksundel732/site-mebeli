// Кнопка "Купить"
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Товар добавлен в корзину!");
    });
});

// Форма
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // отменяет перезагрузку
    alert("Сообщение отправлено!");
});