function ConfirmationPage({workShop , booking}) {
    return (
        <section>
            <h2>حجزناك مقعد في لَمّتنا</h2>
            <p>{workShop.title} - {workShop.city}</p>
            <p>الإسم: {booking.fullName}</p>
            <p>العمر: {booking.age}</p>
            <p>رقم الهاتف: {booking.phoneNumber}</p>
            <p>البلدة: {booking.city}</p>
        </section>
    )
}
export default ConfirmationPage;