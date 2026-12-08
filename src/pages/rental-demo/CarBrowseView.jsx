import { CarCard, Icon } from './Components.jsx'

export default function CarBrowseView({
  role,
  visibleCars,
  favoriteCars,
  toggleFavorite,
  beginBooking,
  search,
  setSearch,
  category,
  setCategory,
  setShowListingForm,
  setView,
  openConflict,
}) {
  return (
    <>
      <section className="hero-section m-4">
        <div className="hero-copy">
          <span className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> رحلتك تبدأ باتفاق واضح</span>
          <h1>استأجر بثقة.<br /><span>كل تفصيل موثّق.</span></h1>
          <p>سيارات موثوقة، شروط واضحة، واتفاق محفوظ للطرفين من أول صورة حتى تسليم المفتاح.</p>
          <div className="hero-actions">
            <button className="button button-lime" onClick={() => document.getElementById('car-list')?.scrollIntoView({ behavior: 'smooth' })}>استكشف السيارات <Icon name="arrow" size={16} /></button>
            <button className="hero-link" onClick={() => setView('booking')}>تابع رحلة الإيجار <Icon name="arrow" size={15} /></button>
          </div>
          <div className="hero-trust"><span><Icon name="shield" size={16} /> عقد واضح</span><span><Icon name="camera" size={16} /> توثيق الحالة</span><span><Icon name="message" size={16} /> تسوية موثقة</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1100&q=85" alt="" />
          <div className="hero-sticker"><span className="sticker-icon"><Icon name="shield" size={17} /></span><span><strong>اتفاقك محفوظ</strong><small>تفاصيل موثقة من البداية</small></span></div>
        </div>
      </section>

      <section className="quick-stats" aria-label="مميزات الخدمة">
        <div><span className="stat-icon green"><Icon name="file" size={19} /></span><span><strong>اتفاق واضح</strong><small>الرسوم والشروط قبل الحجز</small></span></div>
        <div><span className="stat-icon blue"><Icon name="camera" size={19} /></span><span><strong>حالة موثقة</strong><small>صور التسليم والإرجاع</small></span></div>
        <div><span className="stat-icon sand"><Icon name="message" size={19} /></span><span><strong>نزاع منظم</strong><small>محادثة وأدلة للطرفين</small></span></div>
        <div><span className="stat-icon purple"><Icon name="clock" size={19} /></span><span><strong>من البداية للنهاية</strong><small>كل خطوة في مكان واحد</small></span></div>
      </section>

      <section className="cars-section" id="car-list">
        <div className="section-heading">
          <div><span className="eyebrow">اختيارك يبدأ هنا</span><h2>سيارات متاحة للإيجار</h2><p>قارن السعر والشروط قبل أن ترسل طلبك.</p></div>
          {role === 'office' && <button className="button button-primary" onClick={() => setShowListingForm(true)}><Icon name="plus" size={17} /> أضف سيارة</button>}
        </div>
        <div className="filter-row">
          <label className="search-box"><Icon name="search" size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث بالموديل أو المنطقة" aria-label="ابحث بالموديل أو المنطقة" /></label>
          <div className="category-filters" role="group" aria-label="تصفية حسب فئة السيارة">
            {['الكل', 'سيدان', 'دفع رباعي', 'هاتشباك'].map((item) => <button key={item} className={category === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        {visibleCars.length > 0 ? (
          <div className="car-grid">{visibleCars.map((car) => <CarCard key={car.id} car={car} role={role} isFavorite={favoriteCars.has(car.id)} onToggleFavorite={toggleFavorite} onBook={beginBooking} />)}</div>
        ) : (
          <div className="empty-state"><Icon name="search" size={24} /><strong>لا توجد سيارات مطابقة</strong><span>جرّب تغيير البحث أو الفئة.</span></div>
        )}
      </section>

      <section className="conflict-promo">
        <div className="promo-icon"><Icon name="message" size={21} /></div>
        <div><span className="eyebrow">مسار تجريبي</span><h2>ماذا لو اختلف الطرفان؟</h2><p>شاهد كيف تُقارن صور الحالة ببنود الاتفاق، وكيف تُدار المحادثة وتوثّق نتيجة المراجعة.</p></div>
        <button className="button button-dark" onClick={openConflict}>استكشف مركز النزاع <Icon name="arrow" size={16} /></button>
      </section>
    </>
  )
}
