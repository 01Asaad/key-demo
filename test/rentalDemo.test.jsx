import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import RentalDemo from '../src/pages/RentalDemo.jsx'

describe('RentalDemo', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('uses Western digits throughout Arabic RTL content', async () => {
    const user = userEvent.setup()
    render(<RentalDemo />)

    expect(document.querySelector('.rental-app').textContent).not.toMatch(/[٠-٩]/)
    await user.click(screen.getAllByRole('button', { name: /مركز النزاع/ })[0])
    expect(document.querySelector('.rental-app').textContent).not.toMatch(/[٠-٩]/)
  })

  it('lets an office publish a car with its rental terms', async () => {
    const user = userEvent.setup()
    render(<RentalDemo />)

    await user.click(screen.getByRole('button', { name: 'مكتب' }))
    await user.click(screen.getAllByRole('button', { name: 'أضف سيارة' })[0])
    await user.type(screen.getByLabelText('الموديل'), 'تويوتا كورولا')
    await user.clear(screen.getByLabelText('الأجرة اليومية'))
    await user.type(screen.getByLabelText('الأجرة اليومية'), '45')
    await user.clear(screen.getByLabelText('رسم التأخير لكل ساعة'))
    await user.type(screen.getByLabelText('رسم التأخير لكل ساعة'), '7')
    await user.type(screen.getByLabelText('موقع التسليم'), 'دمشق · كفرسوسة')
    await user.click(screen.getByRole('button', { name: 'نشر السيارة' }))

    expect(await screen.findByRole('heading', { name: 'تويوتا كورولا' })).toBeInTheDocument()
    expect(screen.getByText('45', { selector: 'strong' })).toBeInTheDocument()
    expect(screen.getByText('رسوم التأخير 7 / ساعة')).toBeInTheDocument()
  })

  it('opens the browser print dialog for the generated Arabic contract', async () => {
    const print = vi.fn()
    vi.stubGlobal('print', print)
    const user = userEvent.setup()
    render(<RentalDemo />)

    await user.click(screen.getAllByRole('button', { name: 'عرض التفاصيل' })[0])
    await user.click(screen.getByRole('button', { name: /طباعة \/ حفظ العقد PDF/ }))

    expect(window.print).toHaveBeenCalledOnce()
    expect(screen.getByText('اتفاقية إيجار سيارة تجريبية')).toBeInTheDocument()
  })

  it('carries a booking through office review, photo evidence, pickup, and a documented dispute settlement', async () => {
    vi.stubGlobal('URL', { createObjectURL: vi.fn().mockReturnValue('blob:inspection-photo') })
    const user = userEvent.setup()
    render(<RentalDemo />)

    await user.click(screen.getAllByRole('button', { name: 'عرض التفاصيل' })[0])
    expect(screen.getByRole('heading', { name: 'راجع الاتفاق وحدد موعدك' })).toBeInTheDocument()
    expect(screen.getByText('الأجرة اليومية')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /وقّع إلكترونياً/ }))
    await user.click(screen.getByRole('button', { name: 'مكتب' }))
    await user.click(screen.getByRole('button', { name: /اعتماد العقد وتثبيت الحجز/ }))

    const inspectionPhoto = new File(['photo'], 'side-condition.jpg', { type: 'image/jpeg' })
    fireEvent.change(screen.getByLabelText('إضافة صور الحالة'), { target: { files: [inspectionPhoto] } })
    await user.click(screen.getByLabelText(/أؤكد أن صور الحالة/))
    await user.click(screen.getByRole('button', { name: /اعتماد الصور وتسليم المفاتيح/ }))

    await user.click(screen.getByRole('button', { name: 'مستأجر' }))
    await user.click(screen.getByRole('button', { name: /أؤكد استلام السيارة والمفاتيح/ }))
    await user.click(screen.getByRole('button', { name: /تسجيل الإرجاع ومراجعة الحالة/ }))

    expect(screen.getByRole('heading', { name: 'محادثة الحالة' })).toBeInTheDocument()
    expect(screen.getByText(/فُتح ملف النزاع ومحادثة خاصة/)).toBeInTheDocument()
    await user.type(screen.getByRole('textbox', { name: 'اكتب رسالة إلى الطرف الآخر' }), 'أعترض على مبلغ الضرر')
    await user.click(screen.getByRole('button', { name: /إرسال الرد/ }))
    expect(screen.getByText('أعترض على مبلغ الضرر')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /أطلب مراجعة بشرية/ }))
    await user.click(screen.getByRole('button', { name: 'مكتب' }))
    await user.click(screen.getByRole('button', { name: /قبول جزء من المطالبة/ }))
    await user.click(screen.getByRole('button', { name: /توثيق نتيجة المراجعة/ }))

    expect(screen.getByText('النتيجة الموثقة')).toBeInTheDocument()
    expect(screen.getByText(/المبلغ المقبول 80 وحدة/)).toBeInTheDocument()
    expect(screen.getByText(/أُعيد للمستأجر 70 وحدة/)).toBeInTheDocument()
  })

  it('releases the full disputed amount when the office rejects the damage claim', async () => {
    const user = userEvent.setup()
    render(<RentalDemo />)

    await user.click(screen.getByRole('button', { name: 'مكتب' }))
    await user.click(screen.getAllByRole('button', { name: /مركز النزاع/ })[0])
    await user.click(screen.getByRole('button', { name: /رفض المطالبة/ }))
    await user.click(screen.getByRole('button', { name: /توثيق نتيجة المراجعة/ }))

    expect(screen.getByText(/المبلغ المقبول 0 وحدة/)).toBeInTheDocument()
    expect(screen.getByText(/أُعيد للمستأجر 150 وحدة/)).toBeInTheDocument()
  })
})
