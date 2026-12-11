export function validateOrderForm(formData) {
  const errors = {};
  const name = formData.name.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();
  const topic = formData.topic.trim();
  const comment = formData.comment.trim();

  if (name.length < 2) {
    errors.name = 'Введите имя не короче 2 символов.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Введите корректный e-mail.';
  }
  if (!/^[0-9+\-()\s]+$/.test(phone) || phone.replace(/\D/g, '').length < 6) {
    errors.phone = 'Введите корректный номер телефона.';
  }
  if (topic.length < 3 || !/[\p{L}\p{N}]/u.test(topic)) {
    errors.topic = 'Укажите товар или тему заявки.';
  }
  if (formData.agreed !== true) {
    errors.agreed = 'Подтвердите согласие на обработку данных.';
  }
  if (comment.length > 0 && comment.length < 10) {
    errors.comment = 'Введите не менее 10 символов или оставьте поле пустым.';
  }

  return errors;
}
