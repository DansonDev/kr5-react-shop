import { useEffect, useState } from 'react';
import { Alert, Button, Paper, Stack, Typography } from '@mui/material';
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
    <Stack component="section" spacing={2} aria-labelledby="order-title" sx={{ maxWidth: 600 }}>
      <Typography id="order-title" variant="h4" component="h1">Заявка на консультацию</Typography>
      <Typography>Данные сохраняются как черновик в браузере.</Typography>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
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
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Button type="submit" variant="contained">Отправить заявку</Button>
            <Button type="button" variant="outlined" onClick={clearDraft}>Очистить черновик</Button>
          </Stack>
          {message && <Alert severity={isSubmitted ? 'error' : 'success'}>{message}</Alert>}
        </Stack>
      </Paper>
    </Stack>
  );
}

export default OrderPage;
