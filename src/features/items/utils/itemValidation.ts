export type ItemFormValues = {
  name: string;
  password: string;
  description: string;
  tagIds: string[];
};

export type ItemFormErrors = Partial<Record<keyof ItemFormValues, string>>;

export function validateItemForm(values: ItemFormValues): ItemFormErrors {
  const errors: ItemFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Ad alanı zorunludur.";
  } else if (values.name.trim().length > 50) {
    errors.name = "Ad en fazla 50 karakter olabilir.";
  }

  if (!values.password.trim()) {
    errors.password = "Şifre alanı zorunludur.";
  } else if (values.password.trim().length > 250) {
    errors.password = "Şifre en fazla 250 karakter olabilir.";
  } else if (!/^[a-zA-Z0-9]+$/.test(values.password.trim())) {
    errors.password = "Şifre yalnızca harf ve rakamlardan oluşmalıdır.";
  }

  if (values.description.length > 5000) {
    errors.description = "Açıklama en fazla 5000 karakter olabilir.";
  }

  return errors;
}

export function hasErrors(errors: ItemFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
