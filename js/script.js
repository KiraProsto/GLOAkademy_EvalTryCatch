const filterByType = (type, ...values) =>
    values.filter((value) => typeof value === type), // Собираем все значения после type в массив и оставляем только те, у которых нужный тип.
  hideAllResponseBlocks = () => {
    // Эта функция скрывает все блоки с ответами.
    const responseBlocksArray = Array.from(
      document.querySelectorAll('div.dialog__response-block'),
    ); // Находим блоки с ответами и превращаем найденную коллекцию в массив.
    responseBlocksArray.forEach((block) => (block.style.display = 'none')); // Проходим по массиву и скрываем каждый блок.
  }, // Закончили функцию скрытия блоков.
  showResponseBlock = (blockSelector, msgText, spanSelector) => {
    // Получаем селектор блока, текст сообщения и селектор места, куда нужно записать текст.
    hideAllResponseBlocks(); // Сначала скрываем предыдущий ответ.
    document.querySelector(blockSelector).style.display = 'block'; // Находим нужный блок по селектору и показываем его.
    if (spanSelector) {
      // Если нам передали селектор для текста, заполняем сообщение.
      document.querySelector(spanSelector).textContent = msgText; // Записываем текст в нужный элемент внутри блока.
    } // Закончили проверку селектора.
  }, // Закончили функцию показа блока.
  showError = (msgText) =>
    showResponseBlock('.dialog__response-block_error', msgText, '#error'), // Показываем блок ошибки и вставляем сообщение в элемент #error.
  showResults = (msgText) =>
    showResponseBlock('.dialog__response-block_ok', msgText, '#ok'), // Показываем блок результата и вставляем сообщение в элемент #ok.
  showNoResults = () => showResponseBlock('.dialog__response-block_no-results'), // Показываем готовый блок «Пока что нечего показать».
  tryFilterByType = (type, values) => {
    // Получаем выбранный тип и строку, которую ввёл пользователь.
    try {
      // Пробуем разобрать введённые данные и получить результат.
      const valuesArray = eval(`filterByType('${type}', ${values})`).join(', '); // Собираем вызов filterByType в виде строки, выполняем его через eval и соединяем найденные значения через запятую.
      const alertMsg = valuesArray.length // Проверяем, получилась ли после join непустая строка.
        ? `Данные с типом ${type}: ${valuesArray}` // Если строка непустая, показываем выбранный тип и найденные значения.
        : `Отсутствуют данные типа ${type}`; // Если строка пустая, сообщаем, что совпадений нет.
      showResults(alertMsg); // Выводим получившееся сообщение.
    } catch (e) {
      // Если в try возникла ошибка, например из-за незакрытой кавычки во вводе, получаем её в e.
      showError(`Ошибка: ${e}`); // Показываем пользователю сообщение об ошибке.
    } // Закончили обработку ошибки.
  }; // Закончили функцию фильтрации с обработкой ошибок.

const filterButton = document.querySelector('#filter-btn'); // Находим на странице кнопку «Фильтровать».

filterButton.addEventListener('click', (e) => {
  // Запускаем этот код при клике по кнопке. В e приходит объект события.
  const typeInput = document.querySelector('#type'); // Находим выпадающий список с типами данных.
  const dataInput = document.querySelector('#data'); // Находим поле, куда пользователь вводит значения.

  if (dataInput.value === '') {
    // Проверяем, оставил ли пользователь поле пустым.
    dataInput.setCustomValidity('Поле не должно быть пустым!'); // Задаём сообщение, которое браузер покажет при проверке формы.
    showNoResults(); // Показываем блок «Пока что нечего показать».
  } else {
    // Сюда попадаем, если в поле что-то ввели.
    dataInput.setCustomValidity(''); // Сбрасываем сообщение об ошибке пустого поля.
    e.preventDefault(); // Отменяем обычную отправку формы, чтобы страница не перезагрузилась.
    tryFilterByType(typeInput.value.trim(), dataInput.value.trim()); // Убираем пробелы с краёв обоих значений и передаём их в функцию фильтрации.
  } // Закончили проверку поля.
}); // Закончили обработчик клика и прикрепили его к кнопке.
