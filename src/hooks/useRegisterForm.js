import { useState } from "react";

export default function useRegisterForm(initialValues) {
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const newErrors = {};

    if (form.fullName.trim().length < 3) {
      newErrors.fullName = "يرجى كتابة إسمك الثلاثي كاملاً";
    }

    const ageNum = Number(form.age);
    if (!form.age || Number.isNaN(ageNum) || ageNum < 5 || ageNum > 99) {
      newErrors.age = "يرجى إدخال عمر صحيح (5-99)";
    }

    const phone = form.phoneNumber.replace(/\s/g, "");
    if (!/^0\d{9}$/.test(phone)) {
      newErrors.phoneNumber = "رقم الهاتف يجب أن يبدأ بـ 0 ويتكون من 10 أرقام";
    }

    if (form.city.trim().length < 2) {
      newErrors.city = "يرجى كتابة اسم البلدة";
    }

    return newErrors;
  }

  return { form, errors, setErrors, handleChange, validate, setForm };
}
