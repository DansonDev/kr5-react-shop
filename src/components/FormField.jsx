function FormField({ label, name, type = 'text', value, error, onChange, placeholder, multiline }) {
  const fieldProps = {
    id: 'order-' + name,
    name,
    value,
    onChange,
    placeholder,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? 'order-' + name + '-error' : undefined
  };

  return (
    <div className="form-field">
      <label htmlFor={fieldProps.id}>{label}</label>
      {multiline ? <textarea {...fieldProps} rows="4" /> : <input {...fieldProps} type={type} />}
      {error && <p id={fieldProps.id + '-error'} className="form-error">{error}</p>}
    </div>
  );
}

export default FormField;
