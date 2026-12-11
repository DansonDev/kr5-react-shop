import { TextField } from '@mui/material';

function FormField({ label, name, type = 'text', value, error, onChange, placeholder, multiline, required }) {
  return (
    <TextField
      id={'order-' + name}
      name={name}
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={Boolean(error)}
      helperText={error}
      multiline={multiline}
      rows={multiline ? 4 : undefined}
      required={required}
      fullWidth
    />
  );
}

export default FormField;
