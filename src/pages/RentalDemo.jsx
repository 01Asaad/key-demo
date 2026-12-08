import { useMemo, useState } from 'react'
import './RentalDemo.css'
import { AppHeader, BookingSteps, Icon, ListingModal } from './rental-demo/Components.jsx'
import { initialCars, number, starterMessages } from './rental-demo/data.js'
import CarBrowseView from './rental-demo/CarBrowseView.jsx'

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

      <main className="mx-auto w-[calc(100%_-_60px)] max-w-[1440px] max-[1000px]:w-[calc(100%_-_36px)] max-[720px]:w-[calc(100%_-_26px)]">

        {view === 'cars' && (
          <CarBrowseView
            role={role}
            visibleCars={visibleCars}
            favoriteCars={favoriteCars}
            toggleFavorite={toggleFavorite}
            beginBooking={beginBooking}
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            setShowListingForm={setShowListingForm}
            setView={setView}
            openConflict={openConflict}
          />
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
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة 1 من 6</span><h2>راجع الاتفاق وحدد موعدك</h2></div><span className="panel-icon"><Icon name="file" /></span></div>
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
                      <div><span>الوديعة التأمينية</span><strong>200 وحدة</strong></div>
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
                      <p>مدة الإيجار: {number(booking.duration)} أيام · الأجرة اليومية: {number(booking.dailyPrice)} وحدة · الوديعة: 200 وحدة</p>
                      <p>الوقود: {booking.fuelCondition}. التأخير: {number(booking.delayFee)} وحدات لكل ساعة بعد الموعد. توثق حالة السيارة بصور عند التسليم والإرجاع.</p>
                      <p>يحق للطرفين الاطلاع على صور الحالة والاعتراض على المطالبات. تحفظ المبالغ المتنازع عليها قيد المراجعة البشرية ولا يبت النموذج في المسؤولية القانونية.</p>
                      <div className="print-signatures"><span>توقيع المستأجر: __________________</span><span>توقيع المكتب: __________________</span></div>
                      <small>نسخة توضيحية فقط — لا تمثل استشارة قانونية أو وثيقة تأمين.</small>
                    </div>
                  </div>
                )}

                {booking.stage === 'review' && (
                  <div className="panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة 2 من 6</span><h2>العقد بانتظار مراجعة المكتب</h2></div><span className="panel-icon"><Icon name="file" /></span></div>
                    <div className="review-document"><span className="document-icon"><Icon name="file" size={24} /></span><span><strong>{booking.signedFile}</strong><small>أرسله {booking.customer} · بانتظار مطابقة الشروط والتوقيع</small></span><span className="document-tag">للمراجعة</span></div>
                    <div className="review-checklist"><h3>قائمة تحقق المكتب</h3><p><Icon name="check" size={16} /> هوية الطرفين وبيانات السيارة مكتملة</p><p><Icon name="check" size={16} /> مدة الإيجار وموقع التسليم واضحان</p><p><Icon name="clock" size={16} /> طابق التوقيع مع نسخة العقد المعتمدة قبل القبول</p></div>
                    {role === 'office' ? <button className="button button-primary full-button" onClick={acceptReservation}>اعتماد العقد وتثبيت الحجز <Icon name="arrow" size={16} /></button> : <div className="waiting-callout"><Icon name="clock" size={18} /> أرسلنا العقد إلى المكتب. ستصبح السيارة محجوزة بعد مراجعته.</div>}
                  </div>
                )}

                {booking.stage === 'reserved' && (
                  <div className="panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة 3 من 6</span><h2>موعد التسليم: {booking.startDate} · {booking.deliveryTime}</h2></div><span className="panel-icon"><Icon name="calendar" /></span></div>
                    <div className="handoff-parties"><div className="party-card"><span className="party-avatar office-avatar">ش</span><span><strong>المكتب</strong><small>{booking.owner}</small></span><span className="party-ready"><Icon name="check" size={14} /> الموعد مؤكد</span></div><div className="party-card"><span className="party-avatar customer-avatar">ل</span><span><strong>المستأجر</strong><small>{booking.customer}</small></span><span className="party-ready"><Icon name="check" size={14} /> الموعد مؤكد</span></div></div>
                    <div className="inspection-box"><div className="inspection-top"><Icon name="camera" size={18} /><div><strong>توثيق الحالة قبل تسليم المفاتيح</strong><small>صوّر الخدوش والأضرار وقراءة العداد والوقود مع الطرف الآخر.</small></div></div><div className="inspection-thumbs"><div className="inspection-thumb"><img src={bookingCar?.image} alt={`صورة ${booking.car} قبل التسليم`} /><span>مرجع السيارة · قبل التسليم</span></div>{inspectionPhotos.map((photo) => <div className="inspection-thumb" key={photo.url}><img src={photo.url} alt={`صورة حالة السيارة: ${photo.name}`} /><span>{photo.name}</span></div>)}<label className="inspection-thumb placeholder-thumb"><Icon name="plus" size={22} /><span>إضافة صور حالة</span><input aria-label="إضافة صور الحالة" type="file" accept="image/*" multiple onChange={addInspectionPhotos} /></label></div><label className="check-row"><input type="checkbox" checked={evidenceAccepted} onChange={(event) => setEvidenceAccepted(event.target.checked)} /><span>أؤكد أن صور الحالة والعداد والوقود تعكس وضع السيارة عند التسليم.</span></label></div>
                    {role === 'office' ? <button className="button button-primary full-button" disabled={!evidenceAccepted || inspectionPhotos.length === 0} onClick={confirmHandoff}>اعتماد الصور وتسليم المفاتيح <Icon name="arrow" size={16} /></button> : <div className="waiting-callout"><Icon name="clock" size={18} /> ينتظر هذا الحجز حضور الطرفين واعتماد صور الحالة من المكتب.</div>}
                  </div>
                )}

                {booking.stage === 'handoff' && (
                  <div className="panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة 4 من 6</span><h2>المفاتيح جاهزة للاستلام</h2></div><span className="panel-icon"><Icon name="check" /></span></div>
                    <div className="handoff-success"><span><Icon name="car" size={25} /></span><div><strong>اعتمد المكتب صور الحالة وسلّم المفاتيح</strong><small>موقع التسليم: {booking.deliveryLocation} · {booking.startDate} الساعة {booking.deliveryTime}</small></div></div>
                    {role === 'customer' ? <button className="button button-primary full-button" onClick={confirmPickup}>أؤكد استلام السيارة والمفاتيح <Icon name="check" size={16} /></button> : <div className="waiting-callout"><Icon name="clock" size={18} /> على المستأجر تأكيد الاستلام لبدء مدة الإيجار.</div>}
                  </div>
                )}

                {booking.stage === 'active' && (
                  <div className="panel active-rental-panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة 5 من 6</span><h2>الإيجار جارٍ</h2></div><span className="active-badge"><span /> السيارة معك</span></div>
                    <div className="active-rental-card"><img src={bookingCar?.image} alt={`صورة ${booking.car}`} /><div><strong>{booking.car}</strong><span>{booking.startDate} · مدة {number(booking.duration)} أيام</span><span><Icon name="pin" size={15} />{booking.deliveryLocation}</span></div></div>
                    <div className="terms-banner"><Icon name="camera" size={18} /><span>عند الإرجاع، صوّر السيارة والوقود والعداد. أي اختلاف يراجعه الطرفان قبل التسوية.</span></div>
                    {role === 'customer' ? <button className="button button-dark full-button" onClick={startReturnReview}>تسجيل الإرجاع ومراجعة الحالة <Icon name="arrow" size={16} /></button> : <div className="waiting-callout"><Icon name="clock" size={18} /> الإيجار جارٍ. سجّلوا صور الإرجاع عند إعادة السيارة.</div>}
                  </div>
                )}

                {booking.stage === 'dispute' && (
                  <div className="panel">
                    <div className="panel-heading"><div><span className="eyebrow">الخطوة 6 من 6</span><h2>إرجاع موثق، وخلاف قيد المراجعة</h2></div><span className="status-pill status-warn"><span />{disputeStatus === 'resolved' ? 'تم توثيق القرار' : 'مبلغ الضرر مجمّد'}</span></div>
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
            <div className="conflict-banner"><span className="banner-symbol"><Icon name="shield" size={20} /></span><p><strong>{disputeStatus === 'resolved' ? 'تم توثيق نتيجة المراجعة' : disputeStatus === 'review_requested' ? 'طلب المراجعة البشرية مسجل' : disputeStatus === 'idle' ? 'لا يوجد نزاع مفتوح لهذا الحجز' : 'المطالبة قيد المراجعة'}</strong><span>{disputeStatus === 'resolved' ? 'احتُسبت الرسوم المتفق عليها منفصلة عن مبلغ الضرر المختلف عليه.' : `الوديعة المتفق عليها 200 وحدة. أُعيد ${number(initialRefund)} بعد خصم الرسوم المتفق عليها، وبقي ${number(disputedDamage)} وحدة قيد المراجعة.`}</span></p><span className={`status-pill ${disputeStatus === 'resolved' ? 'status-ok' : 'status-warn'}`}><span />{disputeStatus === 'resolved' ? 'مغلقة' : disputeStatus === 'idle' ? 'غير مفتوحة' : 'مفتوحة'}</span></div>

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
                      <div className="evidence-caption"><div><strong>الجانب الأيمن · خدش الباب</strong><span>18 نوفمبر · 10:12 ص · أضافه المستأجر</span></div><span className="evidence-check"><Icon name="check" size={14} /></span></div>
                    </article>
                    <article className="evidence-card">
                      <div className="evidence-photo return-photo"><img src={bookingCar?.image} alt={`صورة ${booking.car} عند الإرجاع`} /><span className="photo-tag"><Icon name="camera" size={13} /> عند الإرجاع</span><span className="damage-marker" /></div>
                      <div className="evidence-caption"><div><strong>الجانب الأيمن · موضع الاعتراض</strong><span>23 نوفمبر · 1:26 م · أضافه المكتب</span></div><span className="evidence-check"><Icon name="check" size={14} /></span></div>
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
                  <div className="amount-row"><span>الوديعة الأصلية</span><strong>200 <small>وحدة</small></strong></div>
                  <div className="amount-row agreed"><span><i /> رسوم متفق عليها</span><strong>− {number(agreedCharges)} <small>وحدة</small></strong></div>
                  <div className="fee-detail"><span>تأخير 3 ساعات · {number(booking.delayFee)} / ساعة</span><span>{number(lateCharge)} وحدة</span></div>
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
