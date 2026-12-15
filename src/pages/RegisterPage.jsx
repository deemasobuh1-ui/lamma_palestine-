import { useState } from "react";

function RegisterPage({workShop , onSubmit , onBack}) {
    const [form , setForm] = useState({
        fullName: "",
        age: "",
        phoneNumber: "",
        city: "",
    });
    const [errors,setErrors] = useState({});

    function userInformation(event) {
        const { name , value } = event.target;
        setForm({...form, [name]: value});
    }

    function validate() {
        const newErrors = {};

        if(form.fullName.trim().length < 3) {
            newErrors.fullName = "يرجى كتابة إسمك الثلاثي كاملا"
        }

       if(form.age === "") {
            newErrors.age = "يرجى كتابة عمرك"
        }

        if(form.phoneNumber.length !== 10) {
            newErrors.phoneNumber = "يرجى كتابة رقم هاتفك"
        }

        if(form.city.trim() === "") {
            newErrors.city = "يرجى كتابة بلدتك"
        }

       return newErrors;

    }

    function submit(event) {
        event.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;
        onSubmit(form);
    }

    return (
        <section>
            <h2>للمشاركة في لَمّتنا</h2>
            <button type="button" className="back-button" onClick={onBack}>رجوع</button>
            <p>{workShop.title} - {workShop.city}</p>
            <form onSubmit={submit}>
                <div>
                <label htmlFor="fullName">الأسم الثلاثي </label>
                <input id="fullName" name="fullName" type="text" value={form.fullName} onChange={userInformation} />
                {errors.fullName && <p className="error-text">{errors.fullName}</p>}
                </div>

                <div>
                <label htmlFor="age">العمر </label>
                <input id="age" name="age" type="number" value={form.age} onChange={userInformation} />
                {errors.age && <p className="error-text">{errors.age}</p>}
                </div>

                <div>
                <label htmlFor="phoneNumber">رقم الهاتف </label>
                <input id="phoneNumber" name="phoneNumber" type="tel" value={form.phoneNumber} onChange={userInformation} />
                {errors.phoneNumber && <p className="error-text">{errors.phoneNumber}</p>}
                </div>

                <div>
                <label htmlFor="city">البلدة </label>
                <input id="city" name="city" type="text" value={form.city} onChange={userInformation} />
                 {errors.city && <p className="error-text">{errors.city}</p>}
                </div>

                <div>
                <button type="submit">تأكيد الإنضمام</button>
                </div>
            </form>
        </section>
    );
}
export default RegisterPage;