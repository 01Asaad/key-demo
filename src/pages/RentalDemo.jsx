import { useMemo, useState } from 'react'
import './RentalDemo.css'

const initialCars = [
  {
    id: 'camry',
    name: 'تويوتا كامري',
    year: 2023,
    category: 'سيدان',
    transmission: 'أوتوماتيك',
    seats: 5,
    price: 42,
    fuel: 'إعادة بنفس المستوى',
    delayFee: 10,
    location: 'دمشق · المزة',
    owner: 'مكتب الشام لتأجير السيارات',
    rating: '4.9',
    available: true,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tucson',
    name: 'هيونداي توسان',
    year: 2024,
    category: 'دفع رباعي',
    transmission: 'أوتوماتيك',
    seats: 5,
    price: 58,
    fuel: 'خزان ممتلئ',
    delayFee: 10,
    location: 'دمشق · أبو رمانة',
    owner: 'مكتب المسار',
    rating: '4.8',
    available: true,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'golf',
    name: 'فولكسفاغن غولف',
    year: 2022,
    category: 'هاتشباك',
    transmission: 'أوتوماتيك',
    seats: 5,
    price: 35,
    fuel: 'إعادة بنفس المستوى',
    delayFee: 6,
    location: 'ريف دمشق · جرمانا',
    owner: 'مكتب الشام لتأجير السيارات',
    rating: '4.7',
    available: true,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85',
  },
]

const starterMessages = [
  {
    id: 1,
    role: 'office',
    author: 'مكتب الشام',
    time: '١١:٣٨',
    text: 'عند الإرجاع لاحظنا خدشاً في الباب الأيمن. أضفنا صورة التسليم وصورة الإرجاع إلى ملف الحالة، ونطلب مراجعة ١٢٠ وحدة.',
  },
  {
    id: 2,
    role: 'customer',
    author: 'ليان أحمد',
    time: '١١:٥١',
    text: 'الخدش ظاهر في صورة التسليم قبل استلامي للسيارة. أوافق على رسوم التأخير والوقود المتفق عليها، لكن أعترض على تحميلها هذا الضرر.',
  },
]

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
  sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" /><path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z" /></>,
}

function Icon({ name, size = 18, className = '' }) {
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

function number(value) {
  return new Intl.NumberFormat('ar-SY').format(value)
}

function AppHeader({ role, setRole, view, setView, openListingForm, openConflict, conflictStatus }) {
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

function CarCard({ car, role, isFavorite, onToggleFavorite, onBook }) {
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

function ListingModal({ onClose, onSave }) {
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

function BookingSteps({ stage }) {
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

function RentalDemo() {
  const [role, setRole] = useState('customer')
  const [view, setView] = useState('cars')
  const [cars, setCars] = useState(initialCars)
  const [favoriteCars, setFavoriteCars] = useState(() => new Set())
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('الكل')
  const [showListingForm, setShowListingForm] = useState(false)
  const [toast, setToast] = useState('')
  const [booking, setBooking] = useState({
    stage: 'dispute',
    car: 'تويوتا كامري 2023',
    owner: 'مكتب الشام لتأجير السيارات',
    customer: 'ليان أحمد',
    startDate: '2025-11-18',
    deliveryTime: '10:00',
    duration: 5,
    deliveryLocation: 'دمشق · المزة',
    dailyPrice: 42,
    fuelCondition: 'إعادة بنفس المستوى',
    delayFee: 10,
    contractSigned: true,
    signedFile: 'عقد_الإيجار_الموقع.pdf',
    conditionAccepted: true,
  })
  const [messages, setMessages] = useState(starterMessages)
  const [chatDraft, setChatDraft] = useState('')
  const [pendingEvidence, setPendingEvidence] = useState([])
  const [disputeStatus, setDisputeStatus] = useState('open')
  const [selectedSettlement, setSelectedSettlement] = useState(80)
  const [settlement, setSettlement] = useState(null)
  const [evidenceAccepted, setEvidenceAccepted] = useState(true)
  const [inspectionPhotos, setInspectionPhotos] = useState([])

  const visibleCars = useMemo(() => cars.filter((car) => (
    car.available &&
    (category === 'الكل' || car.category === category) &&
    `${car.name} ${car.location} ${car.category}`.toLowerCase().includes(search.trim().toLowerCase())
  )), [cars, category, search])
  const bookingCar = cars.find((car) => booking.car.startsWith(car.name)) || cars[0]
  const lateCharge = booking.delayFee * 3
  const fuelDifference = 20
  const agreedCharges = lateCharge + fuelDifference
  const disputedDamage = 120
  const initialRefund = Math.max(0, 200 - agreedCharges - disputedDamage)
  const refundAfterSettlement = (amount) => Math.max(0, 200 - agreedCharges - amount)

  function notify(message) {
    setToast(message)
  }

  function toggleFavorite(carId) {
    setFavoriteCars((current) => {
      const next = new Set(current)
      if (next.has(carId)) next.delete(carId)
      else next.add(carId)
      return next
    })
  }

  function beginBooking(car) {
    if (role !== 'customer') {
      notify('بدّل إلى حساب المستأجر لإرسال طلب حجز.')
      return
    }
    setBooking({
      stage: 'contract',
      car: `${car.name} ${car.year}`,
      owner: car.owner,
      customer: 'ليان أحمد',
      startDate: '2026-12-10',
      deliveryTime: '10:00',
      duration: 3,
      deliveryLocation: car.location,
      dailyPrice: car.price,
      fuelCondition: car.fuel,
      delayFee: car.delayFee,
      contractSigned: false,
      signedFile: '',
      conditionAccepted: false,
    })
    setDisputeStatus('idle')
    setSettlement(null)
    setMessages([])
    setPendingEvidence([])
    setEvidenceAccepted(false)
    setInspectionPhotos([])
    setView('booking')
    setToast('تم اختيار السيارة. راجع الشروط وأكمل طلبك.')
  }

  function saveListing(form) {
    const newCar = {
      id: `car-${Date.now()}`,
      name: form.name.trim(),
      year: Number(form.year),
      category: form.category,
      transmission: 'أوتوماتيك',
      seats: 5,
      price: Number(form.price),
      fuel: form.fuel,
      delayFee: Number(form.delayFee),
      location: form.location.trim(),
      owner: 'مكتبك لتأجير السيارات',
      rating: 'جديد',
      available: true,
      image: form.image || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85',
    }
    setCars((current) => [newCar, ...current])
    setShowListingForm(false)
    setCategory('الكل')
    setSearch('')
    setView('cars')
    notify('تم نشر السيارة، وأصبحت ظاهرة في قائمة السيارات.')
  }

  function signContract(file) {
    setBooking((current) => ({ ...current, stage: 'review', contractSigned: true, signedFile: file || 'توقيع إلكتروني معتمد بالعرض' }))
    notify('تم إرسال العقد إلى المكتب للمراجعة.')
  }

  function acceptReservation() {
    setBooking((current) => ({ ...current, stage: 'reserved' }))
    notify('قبل المكتب العقد. السيارة محجوزة للموعد المحدد.')
  }

  function confirmHandoff() {
    setBooking((current) => ({ ...current, stage: 'handoff', conditionAccepted: true }))
    setEvidenceAccepted(true)
    notify('اعتمد المكتب صور الحالة وسلّم المفاتيح. بانتظار تأكيد المستأجر.')
  }

  function addInspectionPhotos(event) {
    const files = Array.from(event.target.files || [])
    const photos = files.map((file) => ({ name: file.name, url: URL.createObjectURL(file) }))
    setInspectionPhotos((current) => [...current, ...photos])
    event.target.value = ''
  }

  function confirmPickup() {
    setBooking((current) => ({ ...current, stage: 'active' }))
    notify('أكدت استلام السيارة. بدأ الإيجار.')
  }

  function startReturnReview() {
    setBooking((current) => ({ ...current, stage: 'dispute' }))
    setDisputeStatus('open')
    setSettlement(null)
    setMessages([
      { id: Date.now(), role: 'office', author: 'مكتب التأجير', time: 'الآن', text: 'تم تسجيل الإرجاع. لاحظنا اختلافاً في حالة السيارة ونطلب مراجعة الأدلة قبل إغلاق الحجز.' },
      { id: Date.now() + 1, role: 'customer', author: 'ليان أحمد', time: 'الآن', text: 'أعترض على بند الضرر. أرجو مقارنة صور التسليم والإرجاع وإبقاء المبلغ المختلف عليه قيد المراجعة.' },
    ])
    setView('conflict')
    notify('فُتح ملف النزاع ومحادثة خاصة بين الطرفين.')
  }

  function submitMessage(event) {
    event.preventDefault()
    const text = chatDraft.trim()
    if (!text && pendingEvidence.length === 0) return
    const newMessage = {
      id: Date.now(),
      role,
      author: role === 'office' ? 'مكتب الشام' : 'ليان أحمد',
      time: 'الآن',
      text,
      attachments: pendingEvidence.map((item) => item.name),
    }
    setMessages((current) => [...current, newMessage])
    setChatDraft('')
    setPendingEvidence([])
  }

  function addEvidence(event) {
    const files = Array.from(event.target.files || [])
    const newEvidence = files.map((file) => ({ name: file.name, url: URL.createObjectURL(file) }))
    setPendingEvidence((current) => [...current, ...newEvidence])
    event.target.value = ''
  }

  function requestHumanReview() {
    setDisputeStatus('review_requested')
    setMessages((current) => [...current, {
      id: Date.now(),
      role: 'system',
      author: 'سجل الحالة',
      time: 'الآن',
      text: 'طلب المستأجر مراجعة بشرية. بقي المبلغ المختلف عليه مجمداً إلى حين توثيق قرار الطرفين.',
    }])
    notify('تم توثيق طلب المراجعة. لا يغيّر هذا القرار البنود المتفق عليها.')
  }

  function resolveDispute() {
    const amount = selectedSettlement
    const refund = refundAfterSettlement(amount)
    setSettlement({ amount, refund })
    setDisputeStatus('resolved')
    setMessages((current) => [...current, {
      id: Date.now(),
      role: 'system',
      author: 'سجل الحالة',
      time: 'الآن',
      text: `وثّق المكتب نتيجة المراجعة: اعتماد ${number(amount)} وحدة من مطالبة الضرر وإعادة ${number(refund)} وحدة للمستأجر. يمكن للطرفين الرجوع إلى الأدلة والاعتراض عبر الجهات المختصة.`,
    }])
    notify('تم تسجيل نتيجة المراجعة التجريبية وحساب المبلغ المعاد.')
  }

  const openListing = () => {
    if (role !== 'office') {
      setRole('office')
      setShowListingForm(true)
      return
    }
    setShowListingForm(true)
  }

  const openConflict = () => {
    setView('conflict')
    if (disputeStatus === 'idle') notify('لا يوجد نزاع على هذا الحجز حتى الآن.')
  }

  return (
    <div className="rental-app" dir="rtl">
      <AppHeader
        role={role}
        setRole={setRole}
        view={view}
        setView={setView}
        openListingForm={openListing}
        openConflict={openConflict}
        conflictStatus={disputeStatus}
      />

      <main className="page-shell">
        <div className="demo-strip">
          <span className="demo-strip-icon"><Icon name="sparkle" size={17} /></span>
          <span><strong>نسخة تجريبية تفاعلية</strong> · بدّل الدور من الأعلى لتجربة رحلة المستأجر والمكتب على الحجز نفسه.</span>
          <button onClick={openConflict}>جرّب حل النزاع <Icon name="arrow" size={14} /></button>
        </div>

        {view === 'cars' && (
          <>
            <section className="hero-section">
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
              <div className="marketplace-note"><Icon name="shield" size={18} /><span>راجع شروط كل سيارة بعناية. العقد الذي يولّده هذا النموذج للتوضيح فقط وليس مستنداً قانونياً.</span></div>
            </section>

            <section className="conflict-promo">
              <div className="promo-icon"><Icon name="message" size={21} /></div>
              <div><span className="eyebrow">مسار تجريبي</span><h2>ماذا لو اختلف الطرفان؟</h2><p>شاهد كيف تُقارن صور الحالة ببنود الاتفاق، وكيف تُدار المحادثة وتوثّق نتيجة المراجعة.</p></div>
              <button className="button button-dark" onClick={openConflict}>استكشف مركز النزاع <Icon name="arrow" size={16} /></button>
            </section>
          </>
        )}

        {view === 'booking' && (
          <section className="workspace-view">
            <div className="workspace-heading">
              <div><span className="eyebrow">رحلة الإيجار</span><h1>{booking.stage === 'contract' ? 'اتفاق واضح، قبل الانطلاق.' : 'كل خطوة محفوظة في سجل واحد.'}</h1><p>حجز {booking.car} · {booking.owner}</p></div>
              <span className={`status-pill ${booking.stage === 'dispute' ? 'status-warn' : 'status-ok'}`}><span />{booking.stage === 'dispute' ? 'إرجاع قيد المراجعة' : booking.stage === 'contract' ? 'مسودة طلب' : 'الحجز قيد التنفيذ'}</span>
            </div>
            <BookingSteps stage={booking.stage} />
            <div className="booking-layout">
              <div className="booking-main">
                {booking.stage === 'contract' && (
                  <div className="panel contract-panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة ١ من ٦</span><h2>راجع الاتفاق وحدد موعدك</h2></div><span className="panel-icon"><Icon name="file" /></span></div>
                    <div className="terms-banner"><Icon name="shield" size={18} /><span>لا يتم تأكيد الحجز قبل موافقة المكتب على العقد الموقّع.</span></div>
                    <div className="form-grid booking-fields">
                      <label>موعد التسليم<input type="date" value={booking.startDate} onChange={(event) => setBooking((current) => ({ ...current, startDate: event.target.value }))} /></label>
                      <label>وقت التسليم<input type="time" value={booking.deliveryTime} onChange={(event) => setBooking((current) => ({ ...current, deliveryTime: event.target.value }))} /></label>
                      <label>مدة الإيجار (أيام)<input type="number" min="1" value={booking.duration} onChange={(event) => setBooking((current) => ({ ...current, duration: Math.max(1, Number(event.target.value)) }))} /></label>
                      <label>موقع التسليم<input value={booking.deliveryLocation} onChange={(event) => setBooking((current) => ({ ...current, deliveryLocation: event.target.value }))} /></label>
                    </div>
                    <div className="contract-terms">
                      <h3>الشروط التي ستظهر في العقد</h3>
                      <div><span>الأجرة اليومية</span><strong>{number(booking.dailyPrice)} وحدة</strong></div>
                      <div><span>الوديعة التأمينية</span><strong>٢٠٠ وحدة</strong></div>
                      <div><span>الوقود عند الإرجاع</span><strong>{booking.fuelCondition}</strong></div>
                      <div><span>التأخير بعد الموعد</span><strong>{number(booking.delayFee)} وحدات / ساعة</strong></div>
                      <div><span>حالة السيارة</span><strong>صور مشتركة عند التسليم والإرجاع</strong></div>
                    </div>
                    <div className="contract-actions">
                      <button className="button button-light" onClick={() => window.print()}><Icon name="download" size={16} /> طباعة / حفظ العقد PDF</button>
                      <div className="sign-actions">
                        <label className="button button-light upload-signed"><Icon name="file" size={16} /> رفع نسخة موقّعة<input type="file" accept=".pdf,image/*" onChange={(event) => { if (event.target.files?.[0]) signContract(event.target.files[0].name) }} /></label>
                        <button className="button button-primary" onClick={() => signContract('توقيع إلكتروني بالعرض')}><Icon name="check" size={16} /> وقّع إلكترونياً</button>
                      </div>
                    </div>
                    <p className="fine-print">عند المتابعة، يؤكد الطرفان مراجعة الشروط. التوقيع والملف في هذا العرض محاكاة ولا ينشئان عقداً ملزماً.</p>
                    <div className="print-contract">
                      <div className="print-brand">مِفتاح · نموذج عقد إيجار سيارة</div><h1>اتفاقية إيجار سيارة تجريبية</h1>
                      <p>المستأجر: {booking.customer} · المكتب: {booking.owner}</p><p>السيارة: {booking.car}</p>
                      <p>تاريخ ووقت التسليم: {booking.startDate} · {booking.deliveryTime} · الموقع: {booking.deliveryLocation}</p>
                      <p>مدة الإيجار: {number(booking.duration)} أيام · الأجرة اليومية: {number(booking.dailyPrice)} وحدة · الوديعة: ٢٠٠ وحدة</p>
                      <p>الوقود: {booking.fuelCondition}. التأخير: {number(booking.delayFee)} وحدات لكل ساعة بعد الموعد. توثق حالة السيارة بصور عند التسليم والإرجاع.</p>
                      <p>يحق للطرفين الاطلاع على صور الحالة والاعتراض على المطالبات. تحفظ المبالغ المتنازع عليها قيد المراجعة البشرية ولا يبت النموذج في المسؤولية القانونية.</p>
                      <div className="print-signatures"><span>توقيع المستأجر: __________________</span><span>توقيع المكتب: __________________</span></div>
                      <small>نسخة توضيحية فقط — لا تمثل استشارة قانونية أو وثيقة تأمين.</small>
                    </div>
                  </div>
                )}

                {booking.stage === 'review' && (
                  <div className="panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة ٢ من ٦</span><h2>العقد بانتظار مراجعة المكتب</h2></div><span className="panel-icon"><Icon name="file" /></span></div>
                    <div className="review-document"><span className="document-icon"><Icon name="file" size={24} /></span><span><strong>{booking.signedFile}</strong><small>أرسله {booking.customer} · بانتظار مطابقة الشروط والتوقيع</small></span><span className="document-tag">للمراجعة</span></div>
                    <div className="review-checklist"><h3>قائمة تحقق المكتب</h3><p><Icon name="check" size={16} /> هوية الطرفين وبيانات السيارة مكتملة</p><p><Icon name="check" size={16} /> مدة الإيجار وموقع التسليم واضحان</p><p><Icon name="clock" size={16} /> طابق التوقيع مع نسخة العقد المعتمدة قبل القبول</p></div>
                    {role === 'office' ? <button className="button button-primary full-button" onClick={acceptReservation}>اعتماد العقد وتثبيت الحجز <Icon name="arrow" size={16} /></button> : <div className="waiting-callout"><Icon name="clock" size={18} /> أرسلنا العقد إلى المكتب. ستصبح السيارة محجوزة بعد مراجعته.</div>}
                  </div>
                )}

                {booking.stage === 'reserved' && (
                  <div className="panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة ٣ من ٦</span><h2>موعد التسليم: {booking.startDate} · {booking.deliveryTime}</h2></div><span className="panel-icon"><Icon name="calendar" /></span></div>
                    <div className="handoff-parties"><div className="party-card"><span className="party-avatar office-avatar">ش</span><span><strong>المكتب</strong><small>{booking.owner}</small></span><span className="party-ready"><Icon name="check" size={14} /> الموعد مؤكد</span></div><div className="party-card"><span className="party-avatar customer-avatar">ل</span><span><strong>المستأجر</strong><small>{booking.customer}</small></span><span className="party-ready"><Icon name="check" size={14} /> الموعد مؤكد</span></div></div>
                    <div className="inspection-box"><div className="inspection-top"><Icon name="camera" size={18} /><div><strong>توثيق الحالة قبل تسليم المفاتيح</strong><small>صوّر الخدوش والأضرار وقراءة العداد والوقود مع الطرف الآخر.</small></div></div><div className="inspection-thumbs"><div className="inspection-thumb"><img src={bookingCar?.image} alt={`صورة ${booking.car} قبل التسليم`} /><span>مرجع السيارة · قبل التسليم</span></div>{inspectionPhotos.map((photo) => <div className="inspection-thumb" key={photo.url}><img src={photo.url} alt={`صورة حالة السيارة: ${photo.name}`} /><span>{photo.name}</span></div>)}<label className="inspection-thumb placeholder-thumb"><Icon name="plus" size={22} /><span>إضافة صور حالة</span><input aria-label="إضافة صور الحالة" type="file" accept="image/*" multiple onChange={addInspectionPhotos} /></label></div><label className="check-row"><input type="checkbox" checked={evidenceAccepted} onChange={(event) => setEvidenceAccepted(event.target.checked)} /><span>أؤكد أن صور الحالة والعداد والوقود تعكس وضع السيارة عند التسليم.</span></label></div>
                    {role === 'office' ? <button className="button button-primary full-button" disabled={!evidenceAccepted || inspectionPhotos.length === 0} onClick={confirmHandoff}>اعتماد الصور وتسليم المفاتيح <Icon name="arrow" size={16} /></button> : <div className="waiting-callout"><Icon name="clock" size={18} /> ينتظر هذا الحجز حضور الطرفين واعتماد صور الحالة من المكتب.</div>}
                  </div>
                )}

                {booking.stage === 'handoff' && (
                  <div className="panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة ٤ من ٦</span><h2>المفاتيح جاهزة للاستلام</h2></div><span className="panel-icon"><Icon name="check" /></span></div>
                    <div className="handoff-success"><span><Icon name="car" size={25} /></span><div><strong>اعتمد المكتب صور الحالة وسلّم المفاتيح</strong><small>موقع التسليم: {booking.deliveryLocation} · {booking.startDate} الساعة {booking.deliveryTime}</small></div></div>
                    {role === 'customer' ? <button className="button button-primary full-button" onClick={confirmPickup}>أؤكد استلام السيارة والمفاتيح <Icon name="check" size={16} /></button> : <div className="waiting-callout"><Icon name="clock" size={18} /> على المستأجر تأكيد الاستلام لبدء مدة الإيجار.</div>}
                  </div>
                )}

                {booking.stage === 'active' && (
                  <div className="panel active-rental-panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة ٥ من ٦</span><h2>الإيجار جارٍ</h2></div><span className="active-badge"><span /> السيارة معك</span></div>
                    <div className="active-rental-card"><img src={bookingCar?.image} alt={`صورة ${booking.car}`} /><div><strong>{booking.car}</strong><span>{booking.startDate} · مدة {number(booking.duration)} أيام</span><span><Icon name="pin" size={15} />{booking.deliveryLocation}</span></div></div>
                    <div className="terms-banner"><Icon name="camera" size={18} /><span>عند الإرجاع، صوّر السيارة والوقود والعداد. أي اختلاف يراجعه الطرفان قبل التسوية.</span></div>
                    {role === 'customer' ? <button className="button button-dark full-button" onClick={startReturnReview}>تسجيل الإرجاع ومراجعة الحالة <Icon name="arrow" size={16} /></button> : <div className="waiting-callout"><Icon name="clock" size={18} /> الإيجار جارٍ. سجّلوا صور الإرجاع عند إعادة السيارة.</div>}
                  </div>
                )}

                {booking.stage === 'dispute' && (
                  <div className="panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة ٦ من ٦</span><h2>إرجاع موثق، وخلاف قيد المراجعة</h2></div><span className="status-pill status-warn"><span />{disputeStatus === 'resolved' ? 'تم توثيق القرار' : 'مبلغ الضرر مجمّد'}</span></div>
                    <p className="panel-intro">وثّق الطرفان قراءة العداد والوقود وصور السيارة. يستطيع كل طرف الاعتراض والرد قبل اعتماد أي مبلغ مختلف عليه.</p>
                    <div className="return-checks"><div><Icon name="check" size={16} /><span>تم توثيق صور التسليم والإرجاع</span><strong>مكتمل</strong></div><div><Icon name="check" size={16} /><span>رسوم متفق عليها: تأخير + فرق وقود</span><strong>{number(agreedCharges)} وحدة</strong></div><div><Icon name="clock" size={16} /><span>مطالبة ضرر مختلف عليها</span><strong>{number(disputedDamage)} وحدة مجمّدة</strong></div></div>
                    <div className="dispute-actions"><button className="button button-primary" onClick={() => setView('conflict')}><Icon name="message" size={16} /> افتح محادثة النزاع</button><span>القرار النهائي يبقى للأطراف والمراجعة المختصة.</span></div>
                  </div>
                )}

                <div className="panel timeline-panel">
                  <div className="panel-heading"><div><span className="eyebrow">سجل الحجز</span><h2>خطوات موثقة للطرفين</h2></div><span className="panel-icon"><Icon name="clock" /></span></div>
                  <div className="timeline">
                    <div className="timeline-item done"><span className="timeline-mark"><Icon name="check" size={13} /></span><div><strong>اتفاق على الشروط</strong><small>الأجرة والوديعة والوقود ورسوم التأخير</small></div></div>
                    <div className="timeline-item done"><span className="timeline-mark"><Icon name="check" size={13} /></span><div><strong>توقيع ومراجعة العقد</strong><small>اطّلع الطرفان على النسخة نفسها</small></div></div>
                    <div className="timeline-item done"><span className="timeline-mark"><Icon name="check" size={13} /></span><div><strong>صور التسليم والإرجاع</strong><small>أدلة زمنية مرتبطة بالحجز</small></div></div>
                    <div className={`timeline-item ${disputeStatus === 'resolved' ? 'done' : 'current'}`}><span className="timeline-mark">{disputeStatus === 'resolved' ? <Icon name="check" size={13} /> : <Icon name="message" size={13} />}</span><div><strong>{disputeStatus === 'resolved' ? 'تم تسجيل نتيجة المراجعة' : 'مراجعة اعتراض الضرر'}</strong><small>محادثة خاصة وقرار موثق للطرفين</small></div></div>
                  </div>
                </div>
              </div>

              <aside className="booking-aside">
                <div className="panel aside-panel">
                  <span className="eyebrow">ملخص الحجز</span><h3>{booking.car}</h3>
                  <div className="aside-line"><span>المكتب</span><strong>{booking.owner}</strong></div>
                  <div className="aside-line"><span>المستأجر</span><strong>{booking.customer}</strong></div>
                  <div className="aside-line"><span>موعد التسليم</span><strong>{booking.startDate} · {booking.deliveryTime}</strong></div>
                  <div className="aside-line"><span>مدة الإيجار</span><strong>{number(booking.duration)} أيام</strong></div>
                  <div className="aside-line"><span>موقع التسليم</span><strong>{booking.deliveryLocation}</strong></div>
                  <button className="aside-dispute-link" onClick={() => setView('conflict')}><span><Icon name="message" size={16} /> مركز النزاع</span><Icon name="arrow" size={15} /></button>
                </div>
                <div className="privacy-note"><Icon name="shield" size={19} /><p><strong>أدلتك لا تغيّر العقد بأثر رجعي.</strong><br />احفظ النسخ الأصلية، واطّلع فقط على المعلومات اللازمة لحل الخلاف.</p></div>
              </aside>
            </div>
          </section>
        )}

        {view === 'conflict' && (
          <section className="workspace-view conflict-view">
            <div className="workspace-heading conflict-heading">
              <div><span className="eyebrow"><span className="eyebrow-dot" /> مساحة خاصة للطرفين</span><h1>حلّ الخلاف يبدأ <span>بالدليل.</span></h1><p>كل رسالة وصورة مرتبطة بالحجز. لا يُحسم المبلغ المختلف عليه تلقائياً.</p></div>
              <div className="case-id-card"><span>رقم الحالة</span><strong>MK-2048</strong><small>حجز · {booking.car}</small></div>
            </div>
            <div className="conflict-banner"><span className="banner-symbol"><Icon name="shield" size={20} /></span><p><strong>{disputeStatus === 'resolved' ? 'تم توثيق نتيجة المراجعة' : disputeStatus === 'review_requested' ? 'طلب المراجعة البشرية مسجل' : disputeStatus === 'idle' ? 'لا يوجد نزاع مفتوح لهذا الحجز' : 'المطالبة قيد المراجعة'}</strong><span>{disputeStatus === 'resolved' ? 'احتُسبت الرسوم المتفق عليها منفصلة عن مبلغ الضرر المختلف عليه.' : `الوديعة المتفق عليها ٢٠٠ وحدة. أُعيد ${number(initialRefund)} بعد خصم الرسوم المتفق عليها، وبقي ${number(disputedDamage)} وحدة قيد المراجعة.`}</span></p><span className={`status-pill ${disputeStatus === 'resolved' ? 'status-ok' : 'status-warn'}`}><span />{disputeStatus === 'resolved' ? 'مغلقة' : disputeStatus === 'idle' ? 'غير مفتوحة' : 'مفتوحة'}</span></div>

            {disputeStatus === 'idle' ? (
              <div className="panel no-dispute">
                <span className="resolution-icon"><Icon name="shield" size={20} /></span>
                <span className="eyebrow">لا توجد مطالبة مفتوحة</span>
                <h2>يبدأ سجل النزاع عند تسجيل الإرجاع</h2>
                <p>أكمل خطوات الاتفاق والتسليم أولاً. إذا اختلف الطرفان عند الإرجاع، تُفتح محادثة خاصة وتُرفق بها صور الحالة.</p>
                <button className="button button-primary" onClick={() => setView('booking')}>متابعة رحلة الإيجار <Icon name="arrow" size={15} /></button>
              </div>
            ) : (
            <div className="conflict-grid">
              <div className="conflict-main">
                <section className="panel evidence-panel">
                  <div className="panel-heading"><div><span className="eyebrow">الأدلة المرتبطة بالحجز</span><h2>قارن الحالة قبل التسليم وبعد الإرجاع</h2></div><span className="panel-icon"><Icon name="camera" /></span></div>
                  <div className="evidence-grid">
                    <article className="evidence-card">
                      <div className="evidence-photo"><img src={bookingCar?.image} alt={`صورة ${booking.car} قبل التسليم`} /><span className="photo-tag"><Icon name="camera" size={13} /> قبل التسليم</span></div>
                      <div className="evidence-caption"><div><strong>الجانب الأيمن · خدش الباب</strong><span>١٨ نوفمبر · ١٠:١٢ ص · أضافه المستأجر</span></div><span className="evidence-check"><Icon name="check" size={14} /></span></div>
                    </article>
                    <article className="evidence-card">
                      <div className="evidence-photo return-photo"><img src={bookingCar?.image} alt={`صورة ${booking.car} عند الإرجاع`} /><span className="photo-tag"><Icon name="camera" size={13} /> عند الإرجاع</span><span className="damage-marker" /></div>
                      <div className="evidence-caption"><div><strong>الجانب الأيمن · موضع الاعتراض</strong><span>٢٣ نوفمبر · ١:٢٦ م · أضافه المكتب</span></div><span className="evidence-check"><Icon name="check" size={14} /></span></div>
                    </article>
                  </div>
                  <div className="evidence-privacy"><Icon name="shield" size={15} /> النسخ الأصلية مرتبطة بالحجز؛ تعديل الملف لا يمحو سجل الرفع في هذا النموذج.</div>
                  {pendingEvidence.length > 0 && <div className="pending-files">{pendingEvidence.map((item) => <span key={item.url}><Icon name="camera" size={14} />{item.name}<button aria-label={`إزالة ${item.name}`} onClick={() => setPendingEvidence((current) => current.filter((entry) => entry.url !== item.url))}><Icon name="close" size={13} /></button></span>)}</div>}
                </section>

                <section className="panel chat-panel">
                  <div className="chat-heading">
                    <div className="chat-heading-icon"><Icon name="message" size={19} /></div>
                    <div><h2>محادثة الحالة</h2><span><i /> خاصة بين المستأجر ومكتب التأجير</span></div>
                    <span className="message-count">{number(messages.length)} رسائل</span>
                  </div>
                  <div className="chat-messages" aria-live="polite">
                    {messages.length === 0 && <div className="empty-chat"><Icon name="message" size={23} /><strong>لا توجد رسائل بعد</strong><span>ابدأ محادثة عند فتح نزاع حول حالة السيارة.</span></div>}
                    {messages.map((message) => message.role === 'system' ? (
                      <div className="system-message" key={message.id}><span>{message.text}</span><small>{message.time}</small></div>
                    ) : (
                      <article key={message.id} className={`message ${message.role === role ? 'mine' : 'theirs'}`}>
                        <div className="message-avatar">{message.role === 'office' ? 'ش' : 'ل'}</div>
                        <div className="message-body"><div className="message-meta"><strong>{message.author}</strong><time>{message.time}</time></div><p>{message.text}</p>{message.attachments?.length > 0 && <div className="message-attachments">{message.attachments.map((file) => <span key={file}><Icon name="file" size={13} />{file}</span>)}</div>}</div>
                      </article>
                    ))}
                  </div>
                  {disputeStatus !== 'resolved' && (
                    <form className="chat-compose" onSubmit={submitMessage}>
                      <textarea value={chatDraft} onChange={(event) => setChatDraft(event.target.value)} placeholder={`اكتب ردك بصفتك ${role === 'office' ? 'المكتب' : 'المستأجر'}...`} aria-label="اكتب رسالة إلى الطرف الآخر" rows="2" />
                      <div className="compose-toolbar">
                        <label className="attach-button"><Icon name="camera" size={16} /> إرفاق صورة<input type="file" accept="image/*,.pdf" multiple onChange={addEvidence} /></label>
                        <button className="button button-primary button-small" type="submit">إرسال الرد <Icon name="arrow" size={14} /></button>
                      </div>
                    </form>
                  )}
                  {role === 'customer' && disputeStatus !== 'resolved' && disputeStatus !== 'review_requested' && (
                    <button className="request-review" onClick={requestHumanReview}>أطلب مراجعة بشرية للمبلغ المختلف عليه</button>
                  )}
                </section>
              </div>

              <aside className="conflict-aside">
                <section className="panel amount-panel">
                  <div className="panel-heading"><div><span className="eyebrow">حساب الوديعة</span><h2>الأرقام واضحة للطرفين</h2></div><span className="panel-icon"><Icon name="file" /></span></div>
                  <div className="amount-row"><span>الوديعة الأصلية</span><strong>٢٠٠ <small>وحدة</small></strong></div>
                  <div className="amount-row agreed"><span><i /> رسوم متفق عليها</span><strong>− {number(agreedCharges)} <small>وحدة</small></strong></div>
                  <div className="fee-detail"><span>تأخير ٣ ساعات · {number(booking.delayFee)} / ساعة</span><span>{number(lateCharge)} وحدة</span></div>
                  <div className="fee-detail"><span>فرق الوقود</span><span>{number(fuelDifference)} وحدة</span></div>
                  <div className="amount-row disputed-amount"><span><i /> ضرر مختلف عليه</span><strong>{settlement ? number(settlement.amount) : number(disputedDamage)} <small>وحدة</small></strong></div>
                  <div className="amount-row refund-row"><span>{settlement ? 'إجمالي ما يعاد للمستأجر' : 'أعيد أولاً · والباقي قيد المراجعة'}</span><strong>{settlement ? number(settlement.refund) : number(initialRefund)} <small>وحدة</small></strong></div>
                  <div className="amount-footnote"><Icon name="shield" size={15} /><span>لا يُخصم مبلغ الضرر قبل قرار موثق. الرسوم أعلاه منفصلة عن المطالبة.</span></div>
                </section>

                {disputeStatus !== 'resolved' ? (
                  <section className="panel decision-panel">
                    <div className="panel-heading"><div><span className="eyebrow">مراجعة بشرية</span><h2>قرار المكتب بعد سماع الطرفين</h2></div></div>
                    {role === 'office' ? (
                      <>
                        <p>اختر المبلغ الذي تؤيده الأدلة. لا يعني الاختيار إقراراً قانونياً أو قرار تأمين.</p>
                        <div className="settlement-options" role="group" aria-label="مبلغ الضرر المقبول">
                          {[0, 80, 120].map((amount) => <button key={amount} className={selectedSettlement === amount ? 'settlement-option selected' : 'settlement-option'} onClick={() => setSelectedSettlement(amount)}><span>{amount === 0 ? 'رفض المطالبة' : amount === 120 ? 'قبول المطالبة كاملة' : 'قبول جزء من المطالبة'}</span><strong>{number(amount)} <small>وحدة</small></strong></button>)}
                        </div>
                        <div className="settlement-preview"><span>يعاد للمستأجر بعد التسوية</span><strong>{number(refundAfterSettlement(selectedSettlement))} وحدة</strong></div>
                        <button className="button button-primary full-button" onClick={resolveDispute}>توثيق نتيجة المراجعة <Icon name="check" size={16} /></button>
                      </>
                    ) : (
                      <div className="waiting-callout review-callout"><Icon name="clock" size={18} /><span>يستطيع المكتب تسجيل قرار مسبب بعد الاطلاع على النسخ الأصلية وردك. المبلغ يبقى مجمداً إلى حين المراجعة.</span></div>
                    )}
                  </section>
                ) : (
                  <section className="panel resolution-panel">
                    <span className="resolution-icon"><Icon name="check" size={20} /></span><span className="eyebrow">النتيجة الموثقة</span><h2>المبلغ المقبول {number(settlement.amount)} وحدة</h2>
                    <p>أُعيد للمستأجر {number(settlement.refund)} وحدة من الوديعة بعد خصم الرسوم المتفق عليها. القرار محفوظ ضمن سجل الحالة.</p>
                    <button className="button button-light full-button" onClick={() => { setSettlement(null); setDisputeStatus('open'); notify('أعيد فتح الحالة لمتابعة الحوار.') }}>إعادة فتح الحالة</button>
                  </section>
                )}

                <div className="neutral-note"><Icon name="shield" size={17} /><p><strong>دور المنصة توثيقي فقط</strong><br />المكتب يراجع المطالبة العقدية، وشركة التأمين تتحقق من التغطية وفق وثيقة فعلية، والجهات المختصة تتولى أي نزاع رسمي. لا تمثل هذه المحاكاة تأميناً أو استشارة قانونية أو تحكيماً.</p></div>
              </aside>
            </div>
            )}
          </section>
        )}

        <footer className="app-footer"><a href="#home" onClick={(event) => { event.preventDefault(); setView('cars') }} className="footer-brand"><span className="brand-mark"><Icon name="car" size={17} /></span>مِفتاح</a><span>نموذج تجريبي لتوثيق تجربة إيجار شفافة · سوريا</span><button onClick={() => setView('booking')}>كيف تعمل الرحلة؟ <Icon name="arrow" size={14} /></button></footer>
      </main>

      {showListingForm && <ListingModal onClose={() => setShowListingForm(false)} onSave={saveListing} />}
      {toast && <div className="toast-message" role="status"><Icon name="check" size={17} />{toast}<button aria-label="إغلاق التنبيه" onClick={() => setToast('')}><Icon name="close" size={14} /></button></div>}
    </div>
  )
}

export default RentalDemo
