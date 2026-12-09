const bookForm = document.forms.addBook;
const yearField = bookForm.elements.year;

// Ошибки формы показываем через SweetAlert2.
bookForm.noValidate = true;

bookForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const book = Object.fromEntries(new FormData(bookForm));
  book.title = book.title.trim();
  book.author = book.author.trim();

  if (!book.title || !book.author) {
    Swal.fire({
      icon: 'error',
      title: 'Заполните обязательные поля',
      text: 'Введите название книги и имя автора.',
    });
    return;
  }

  if (!yearField.validity.valid) {
    Swal.fire({
      icon: 'error',
      title: 'Проверьте год издания',
      text: `Введите целый год от ${yearField.min} до ${yearField.max} или оставьте поле пустым.`,
    });
    return;
  }

  console.log('Данные книги:', book);

  Swal.fire({
    icon: 'success',
    title: 'Данные книги записаны',
    text: 'Запись можно посмотреть в консоли разработчика.',
  });
});
