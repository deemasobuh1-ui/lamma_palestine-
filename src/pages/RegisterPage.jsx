import useRegisterForm from "../hooks/useRegisterForm";
import { cardClass, titleClass, textClass, labelClass, inputClass, errorClass, btnClass, backBtnClass } from "../classes";

function RegisterPage({ workShop, onSubmit, onBack }) {
  const { form, errors, setErrors, handleChange, validate } = useRegisterForm({
    fullName: "",
    age: "",
    phoneNumber: "",
    city: "",
  });

  function submit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    onSubmit(form);
  }

  if (!workShop) return <p className={textClass}>لم يتم اختيار ورشة</p>;

  return (
    <section className={cardClass}>
      <h2 className={titleClass}>للمشاركة في لَمّتنا</h2>
      <button type="button" className={backBtnClass} onClick={onBack}>رجوع</button>
      <p className={textClass}>{workShop.title} - {workShop.city}</p>

      <form onSubmit={submit}>
        <div className="mb-[18px]">
          <label className={labelClass} htmlFor="fullName">الأسم الثلاثي</label>
          <input className={inputClass} id="fullName" name="fullName" type="text" value={form.fullName} onChange={handleChange} />
          {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
        </div>

        <div className="mb-[18px]">
          <label className={labelClass} htmlFor="age">العمر</label>
          <input className={inputClass} id="age" name="age" type="number" value={form.age} onChange={handleChange} />
          {errors.age && <p className={errorClass}>{errors.age}</p>}
        </div>

        <div className="mb-[18px]">
          <label className={labelClass} htmlFor="phoneNumber">رقم الهاتف</label>
          <input className={inputClass} id="phoneNumber" name="phoneNumber" type="tel" maxLength={10} value={form.phoneNumber} onChange={handleChange} />
          {errors.phoneNumber && <p className={errorClass}>{errors.phoneNumber}</p>}
        </div>

        <div className="mb-[18px]">
          <label className={labelClass} htmlFor="city">البلدة</label>
          <input className={inputClass} id="city" name="city" type="text" value={form.city} onChange={handleChange} />
          {errors.city && <p className={errorClass}>{errors.city}</p>}
        </div>

        <div>
          <button className={`${btnClass} w-full`} type="submit">تأكيد الإنضمام</button>
        </div>
      </form>
    </section>
  );
}

export default RegisterPage;
