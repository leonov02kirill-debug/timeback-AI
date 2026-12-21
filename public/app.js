const photoInput = document.getElementById("photo");
const previewBox = document.getElementById("preview");
const colorizeBtn = document.getElementById("colorize");
const statusText = document.getElementById("status");

let selectedFile = null;

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  if (!file) {
    selectedFile = null;
    previewBox.innerHTML = "";
    colorizeBtn.disabled = true;
    statusText.textContent = "";
    return;
  }

  selectedFile = file;
  const reader = new FileReader();

  reader.onload = (event) => {
    previewBox.innerHTML = `<img src="${event.target.result}" alt="Предпросмотр фото">`;
    colorizeBtn.disabled = false;
    statusText.textContent = `Выбрано: ${file.name}`;
  };

  reader.readAsDataURL(file);
});

colorizeBtn.addEventListener("click", async () => {
  if (!selectedFile) return;

  colorizeBtn.disabled = true;
  statusText.textContent = "Готовим фотографию к обработке...";

  try {
    const formData = new FormData();
    formData.append("photo", selectedFile);

    const response = await fetch("/api/colorize", {
      method: "POST",
      body: formData
    });

    if (response.ok) {
      statusText.textContent = "Фото отправлено на сервер. Готово!";
    } else {
      statusText.textContent = "Интерфейс готов, но маршрут /api/colorize на сервере ещё не подключён.";
    }
  } catch (error) {
    statusText.textContent = "Интерфейс готов, но сервер пока не запущен или маршрут /api/colorize ещё не настроен.";
  } finally {
    colorizeBtn.disabled = false;
  }
});
