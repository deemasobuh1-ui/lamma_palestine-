import { cardClass, titleClass, textClass, btnClass } from "../classes";

function ConfirmationPage({ workShop, booking, onBack }) {
  
  if (!booking) {
    return (
      <section className={cardClass}>
        <h2 className={titleClass}>أهلاً بك في لَمّتنا</h2>
        <p className={textClass}>
          تم تسجيلك بنجاح في {workShop.title} - {workShop.city}
        </p>
        <button className={btnClass} onClick={onBack}>
          العودة لتفاصيل الورشة
        </button>
      </section>
    );
  }

  return (
    <section className={cardClass}>
      <h2 className={titleClass}>تم تسجيلك بنجاح في لَمّتنا</h2>
      <p className={textClass}>
        {workShop.title} - {workShop.city}
      </p>
      <p className={textClass}>الإسم: {booking.fullName}</p>
      <p className={textClass}>العمر: {booking.age}</p>
      <p className={textClass}>رقم الهاتف: {booking.phoneNumber}</p>
      <p className={textClass}>البلدة: {booking.city}</p>
      <button className={btnClass} onClick={onBack}>
        العودة لتفاصيل الورشة
      </button>
    </section>
  );
}

export default ConfirmationPage;
