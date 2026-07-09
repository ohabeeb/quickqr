const validateFields = (fields, values) => {
  const errors = {};

  fields.forEach((field) => {
    const value = (values[field.key] || '').trim();

    if (field.required && value.length === 0) {
      errors[field.key] = `${field.label.replace(
        ' (optional)',
        ''
      )} is required`;
      return;
    }

    // Skip pattern check entirely if the field is empty and optional
    if (value.length === 0) return;

    if (field.pattern && !field.pattern.test(value)) {
      errors[field.key] = field.errorMessage || 'Invalid value';
    }
  });

  return errors;
};

export default validateFields;
