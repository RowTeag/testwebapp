const tg = window.Telegram?.WebApp;

if (tg) {
  tg.expand(); // разворачиваем на весь экран
}

const pin = [];
const dots = document.querySelectorAll(".dot");
const digitButtons = document.querySelectorAll(".key[data-digit]");
const backspaceButton = document.querySelector('.key[data-action="backspace"]');

function updateDots() {
  dots.forEach((dot, index) => {
    if (index < pin.length) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function handleDigit(d) {
  if (pin.length >= 4) return;
  pin.push(d);
  updateDots();

  if (pin.length === 4) {
    const pinCode = pin.join("");

    // отправляем PIN обратно в бота
    if (tg) {
      tg.sendData(JSON.stringify({ pin: pinCode }));
      // по желанию можно сразу закрыть мини-апп
      // tg.close();
    }
  }
}

function handleBackspace() {
  if (!pin.length) return;
  pin.pop();
  updateDots();
}

digitButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    handleDigit(btn.dataset.digit);
  });
});

if (backspaceButton) {
  backspaceButton.addEventListener("click", handleBackspace);
}
