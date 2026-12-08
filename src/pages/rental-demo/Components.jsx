import { useState } from 'react'
import { number } from './data.js'

const iconContent = {
  car: <><path d="m5 11 1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" /><path d="M3 11h18v7H3zM6 18v2m12-2v2M6 14h.01M18 14h.01" /></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  fuel: <><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M3 21h14M7 7h6v5H7zM16 9h2l2 2v6a2 2 0 0 1-4 0v-4" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></>,
  camera: <><path d="M14 5h-4L8 8H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-3z" /><circle cx="12" cy="14" r="3" /></>,
  plus: <path d="M12 5v14m-7-7h14" />,
  arrow: <><path d="M19 12H5m7 7-7-7 7-7" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5m-5 5V3" /></>,
  close: <path d="m18 6-12 12M6 6l12 12" />,
}

export function Icon({ name, size = 18, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconContent[name]}
    </svg>
  )
}

export function AppHeader({ role, setRole, view, setView, openListingForm, openConflict, conflictStatus }) {
  return (
    <header className="app-header">
      <a href="#home" className="brand" onClick={(event) => { event.preventDefault(); setView('cars') }}>
        <span className="brand-mark"><Icon name="car" size={22} /></span>
        <span>مِفتاح<span className="brand-dot">.</span></span>
      </a>
      <nav className="main-nav" aria-label="التنقل الرئيسي">
        <button className={view === 'cars' ? 'nav-link active' : 'nav-link'} onClick={() => setView('cars')}>السيارات</button>
        <button className={view === 'booking' ? 'nav-link active' : 'nav-link'} onClick={() => setView('booking')}>رحلتي</button>
        <button className={view === 'conflict' ? 'nav-link active' : 'nav-link'} onClick={openConflict}>
          مركز النزاع
          {conflictStatus === 'open' && <span className="nav-indicator" aria-label="نزاع مفتوح" />}
        </button>
      </nav>
      <div className="header-actions">
        <div className="role-switch" role="group" aria-label="التبديل بين طرفي العرض">
          <button className={role === 'customer' ? 'role-option selected' : 'role-option'} aria-pressed={role === 'customer'} onClick={() => setRole('customer')}>مستأجر</button>
          <button className={role === 'office' ? 'role-option selected' : 'role-option'} aria-pressed={role === 'office'} onClick={() => setRole('office')}>مكتب</button>
        </div>
        {role === 'office' && (
          <button className="header-add" onClick={openListingForm}>
            <Icon name="plus" size={16} /><span>أضف سيارة</span>
          </button>
        )}
        <span className="avatar">{role === 'office' ? 'ش' : 'ل'}</span>
      </div>
    </header>
  )
}

export function CarCard({ car, role, isFavorite, onToggleFavorite, onBook }) {
  return (
    <article className="car-card">
      <div className="car-image-wrap">
        <img className="car-image" src={car.image} alt={`سيارة ${car.name}`} loading="lazy" />
        <span className="available-pill"><span /> متاحة الآن</span>
        <button className={isFavorite ? 'favorite-button favorite-selected' : 'favorite-button'} aria-label={`${isFavorite ? 'إزالة' : 'إضافة'} ${car.name} ${isFavorite ? 'من' : 'إلى'} المفضلة`} aria-pressed={isFavorite} onClick={() => onToggleFavorite(car.id)}>♡</button>
      </div>
      <div className="car-card-content">
        <div className="car-card-title-row">
          <div><h3>{car.name}</h3><span className="car-year">{car.year} · {car.category}</span></div>
          <span className="rating">★ {car.rating}</span>
        </div>
        <div className="car-specs">
          <span><Icon name="car" size={15} />{car.transmission}</span>
          <span><span className="seat-icon">♙</span>{number(car.seats)} مقاعد</span>
          <span><Icon name="pin" size={15} />{car.location}</span>
        </div>
        <div className="car-terms">
          <span><Icon name="fuel" size={15} />{car.fuel}</span>
          <span><Icon name="clock" size={15} />رسوم التأخير {number(car.delayFee)} / ساعة</span>
        </div>
        <div className="car-card-footer">
          <div className="price"><strong>{number(car.price)}</strong><span>وحدة / يوم</span></div>
          <button className="button button-dark button-small" onClick={() => onBook(car)} disabled={role !== 'customer'}>
            {role === 'customer' ? 'عرض التفاصيل' : 'عرض السيارة'} <Icon name="arrow" size={15} />
          </button>
        </div>
      </div>
    </article>
  )
}

export function ListingModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    name: '',
    year: '2024',
    category: 'سيدان',
    price: '',
    fuel: 'إعادة بنفس المستوى',
    delayFee: '',
    location: '',
    image: '',
  })

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function submit(event) {
    event.preventDefault()
    onSave(form)
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="listing-modal" role="dialog" aria-modal="true" aria-labelledby="listing-title">
        <div className="modal-heading">
          <div><span className="eyebrow">حساب المكتب</span><h2 id="listing-title">أضف سيارة للإيجار</h2></div>
          <button className="icon-button" aria-label="إغلاق" onClick={onClose}><Icon name="close" /></button>
        </div>
        <form className="listing-form" onSubmit={submit}>
          <label>الموديل<input required value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="مثال: تويوتا كورولا" /></label>
          <div className="form-grid">
            <label>سنة الصنع<input required type="number" min="1990" max="2035" value={form.year} onChange={(event) => update('year', event.target.value)} /></label>
            <label>الفئة<select value={form.category} onChange={(event) => update('category', event.target.value)}><option>سيدان</option><option>دفع رباعي</option><option>هاتشباك</option><option>عائلية</option></select></label>
            <label>الأجرة اليومية<input required type="number" min="1" value={form.price} onChange={(event) => update('price', event.target.value)} placeholder="وحدة / يوم" /></label>
            <label>رسم التأخير لكل ساعة<input required type="number" min="0" max="20" value={form.delayFee} onChange={(event) => update('delayFee', event.target.value)} placeholder="وحدة" /></label>
          </div>
          <label>شرط الوقود<select value={form.fuel} onChange={(event) => update('fuel', event.target.value)}><option>إعادة بنفس المستوى</option><option>خزان ممتلئ</option><option>لا يوجد شرط وقود</option></select></label>
          <label>موقع التسليم<input required value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="المدينة، المنطقة" /></label>
          <label className="upload-field"><Icon name="camera" size={18} /><span>صورة السيارة <small>{form.image ? 'تم اختيار صورة' : 'اختر صورة من جهازك'}</small></span><input type="file" accept="image/*" onChange={(event) => update('image', event.target.files?.[0] ? URL.createObjectURL(event.target.files[0]) : '')} /></label>
          <p className="form-note"><Icon name="shield" size={16} /> سيشاهد المستأجر الشروط والرسوم قبل إرسال طلب الحجز.</p>
          <div className="modal-actions"><button type="button" className="button button-light" onClick={onClose}>إلغاء</button><button type="submit" className="button button-primary">نشر السيارة <Icon name="arrow" size={16} /></button></div>
        </form>
      </section>
    </div>
  )
}

export function BookingSteps({ stage }) {
  const stages = [
    { id: 'contract', label: 'الاتفاق' },
    { id: 'review', label: 'مراجعة المكتب' },
    { id: 'reserved', label: 'محجوزة' },
    { id: 'handoff', label: 'التسليم' },
    { id: 'active', label: 'الإيجار' },
    { id: 'dispute', label: 'الإرجاع' },
  ]
  const current = stages.findIndex((step) => step.id === stage)
  return (
    <ol className="booking-steps" aria-label="مراحل الإيجار">
      {stages.map((step, index) => (
        <li key={step.id} className={`${index < current ? 'complete' : ''} ${index === current ? 'current' : ''}`}>
          <span className="step-dot">{index < current ? <Icon name="check" size={13} /> : number(index + 1)}</span>
          <span>{step.label}</span>
        </li>
      ))}
    </ol>
  )
}
