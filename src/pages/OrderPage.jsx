import { useEffect, useState } from 'react';
import {
  Alert, Button, Checkbox, FormControl, FormControlLabel, FormHelperText, Paper, Stack, Typography
} from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { validateOrderForm } from '../utils/formValidation.js';

const draftKey = 'kr5-react-shop-order-draft';
const emptyForm = { name: '', email: '', phone: '', topic: '', comment: '', agreed: false };

function readDraft(topic) {
  try {
    const savedDraft = JSON.parse(localStorage.getItem(draftKey));
    const draft = { ...emptyForm };

    for (const field of Object.keys(emptyForm)) {
      if (typeof savedDraft?.[field] === typeof emptyForm[field]) {
        draft[field] = savedDraft[field];
      }
    }

    if (topic && savedDraft?.sourceTopic !== topic) {
      draft.topic = topic;
    }

    return draft;
  } catch {
    return { ...emptyForm, topic };
  }
}

function OrderPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const topic = searchParams.get('topic') || '';
  const [formData, setFormData] = useState(() => readDraft(topic));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const errors = isSubmitted ? validateOrderForm(formData) : {};

  useEffect(() => {
    try {
      if (Object.values(formData).some(Boolean)) {
        localStorage.setItem(draftKey, JSON.stringify({ ...formData, sourceTopic: topic }));
      } else {
        localStorage.removeItem(draftKey);
      }
    } catch {
      console.warn('Не удалось сохранить черновик.');
    }
  }, [formData, topic]);

  function handleFieldChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((previousForm) => ({ ...previousForm, [name]: type === 'checkbox' ? checked : value }));
    setMessage('');
  }

  function clearDraft() {
    setFormData(emptyForm);
    setIsSubmitted(false);
    setMessage('');
    if (searchParams.has('topic')) {
      setSearchParams({}, { replace: true });
    }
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
            required
          />
          <FormField
            label="E-mail"
            name="email"
            type="email"
            value={formData.email}
            error={errors.email}
            onChange={handleFieldChange}
            placeholder="example@mail.ru"
            required
          />
          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            value={formData.phone}
            error={errors.phone}
            onChange={handleFieldChange}
            placeholder="+7 999 000-00-00"
            required
          />
          <FormField
            label="Товар или тема заявки"
            name="topic"
            value={formData.topic}
            error={errors.topic}
            onChange={handleFieldChange}
            required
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
          <FormControl error={Boolean(errors.agreed)}>
            <FormControlLabel
              label="Согласен на обработку данных заявки"
              control={
                <Checkbox
                  name="agreed"
                  checked={formData.agreed}
                  onChange={handleFieldChange}
                  required
                  slotProps={{
                    input: {
                      'aria-invalid': Boolean(errors.agreed),
                      'aria-describedby': errors.agreed ? 'order-agreed-error' : undefined
                    }
                  }}
                />
              }
            />
            {errors.agreed && <FormHelperText id="order-agreed-error">{errors.agreed}</FormHelperText>}
          </FormControl>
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
