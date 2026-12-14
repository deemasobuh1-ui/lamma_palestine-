function WorkShopDetails({workShop, onRegister}) {
return (
<section className="details-card">
    
    {workShop.image && (
    <div className="workshop-image-box">
    <img className="workshop-image" src={workShop.image} alt={workShop.title} />
    </div>)}

    <h2>{workShop.title}</h2>
    {workShop.description && <p>التفاصيل: {workShop.description}</p>}
    <p>المدينة: {workShop.city}</p>
    <p>اليوم: {workShop.date}</p>
    <p>المدة: {workShop.duration}</p>
    <p>السعر: {workShop.price}₪</p>
    <p>عدد المقاعد: {workShop.seats}</p>
    <p>التقييم: {workShop.rating}★</p>
    <button onClick={onRegister}>انضمّي للمّتنا</button>
</section>
);
}
export default WorkShopDetails;