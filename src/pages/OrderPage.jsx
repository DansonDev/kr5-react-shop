import { useEffect, useState } from 'react';
import FormField from '../components/FormField.jsx';
import { validateOrderForm } from '../utils/formValidation.js';

const draftKey = 'kr5-react-shop-order-draft';
const emptyForm = { name: '', email: '', phone: '', comment: '' };

function readDraft() {
  try {
    const savedDraft = JSON.parse(localStorage.getItem(draftKey));
    const draft = { ...emptyForm };

    for (const field of Object.keys(emptyForm)) {
      if (typeof savedDraft?.[field] === 'string') {
        draft[field] = savedDraft[field];
      }
    }

    return draft;
  } catch {
    return emptyForm;
  }
}

function OrderPage() {
  const [formData, setFormData] = useState(readDraft);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const errors = isSubmitted ? validateOrderForm(formData) : {};

  useEffect(() => {
    try {
      if (Object.values(formData).some((value) => value !== '')) {
        localStorage.setItem(draftKey, JSON.stringify(formData));
      } else {
        localStorage.removeItem(draftKey);
      }
    } catch {
      console.warn('Не удалось сохранить черновик.');
    }
  }, [formData]);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((previousForm) => ({ ...previousForm, [name]: value }));
    setMessage('');
  }

  function clearDraft() {
    setFormData(emptyForm);
    setIsSubmitted(false);
    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (Object.keys(validateOrderForm(formData)).length > 0) {
      setIsSubmitted(true);
      setMessage('Проверьте поля формы.');
      return;
    }

    console.info('Учебная заявка подготовлена.');
    clearDraft();
    setMessage('Заявка подготовлена.');
  }

  return (
    <section className="order-page" aria-labelledby="order-title">
      <h2 id="order-title">Заявка на консультацию</h2>
      <p>Данные сохраняются как черновик в браузере.</p>
      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Имя"
          name="name"
          value={formData.name}
          error={errors.name}
          onChange={handleFieldChange}
          placeholder="Введите имя"
        />
        <FormField
          label="E-mail"
          name="email"
          type="email"
          value={formData.email}
          error={errors.email}
          onChange={handleFieldChange}
          placeholder="example@mail.ru"
        />
        <FormField
          label="Телефон"
          name="phone"
          type="tel"
          value={formData.phone}
          error={errors.phone}
          onChange={handleFieldChange}
          placeholder="+7 999 000-00-00"
        />
        <FormField
          label="Комментарий"
          name="comment"
          value={formData.comment}
          error={errors.comment}
          onChange={handleFieldChange}
          placeholder="Кратко опишите задачу"
          multiline
        />
        <div className="order-form__actions">
          <button type="submit" className="product-card__button">Отправить заявку</button>
          <button type="button" className="order-form__reset" onClick={clearDraft}>Очистить черновик</button>
        </div>
        <p className="form-message" aria-live="polite">{message}</p>
      </form>
    </section>
  );
}

export default OrderPage;
