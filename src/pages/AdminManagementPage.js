import { useMemo, useState } from 'react';
import AuthTopNav from '../components/auth/AuthTopNav';

import AdminManagementPageHeader from '../components/admin-management/AdminManagementPageHeader';
import DoctorsManagementSection from '../components/admin-management/DoctorsManagementSection';
import SlotsManagementSection from '../components/admin-management/SlotsManagementSection';
import AdminHelperInfoBlock from '../components/admin-management/AdminHelperInfoBlock';
import './AdminManagementPage.css';

function AdminManagementPage() {
  const initialDoctors = useMemo(
    () => [
      {
        id: 1,
        name: 'د. ليانا ناصر',
        specialty: 'طب عام',
        workDays: ['السبت', 'الإثنين', 'الأربعاء'],
        status: 'متاح',
      },
      {
        id: 2,
        name: 'د. سارة حداد',
        specialty: 'أمراض القلب',
        workDays: ['الأحد', 'الثلاثاء'],
        status: 'مشغول',
      },
      {
        id: 3,
        name: 'د. آدم خليل',
        specialty: 'طب الأسنان',
        workDays: ['السبت', 'الأحد', 'الثلاثاء'],
        status: 'متاح',
      },
      {
        id: 4,
        name: 'د. رانيا منصور',
        specialty: 'الجلدية',
        workDays: ['الإثنين', 'الأربعاء', 'الخميس'],
        status: 'غير متوفر',
      },
    ],
    []
  );

  const initialSlots = useMemo(
    () => [
      { id: 1, day: 'السبت', time: '09:00 ص', status: 'متاح' },
      { id: 2, day: 'السبت', time: '10:30 ص', status: 'محجوز' },
      { id: 3, day: 'الإثنين', time: '11:00 ص', status: 'متاح' },
      { id: 4, day: 'الأربعاء', time: '01:00 م', status: 'محجوز' },
      { id: 5, day: 'الخميس', time: '03:30 م', status: 'متاح' },
    ],
    []
  );

  const [doctors, setDoctors] = useState(initialDoctors);
  const [slots, setSlots] = useState(initialSlots);

  return (
    <div className="admin-management-page">
      <AuthTopNav />


      <main className="admin-management-main">
        <section className="container">
          <AdminManagementPageHeader />

          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              <DoctorsManagementSection doctors={doctors} setDoctors={setDoctors} />
              <SlotsManagementSection slots={slots} setSlots={setSlots} />
            </div>

            <div className="col-lg-4">
              <AdminHelperInfoBlock
                title="ملاحظات تشغيلية"
                items={[
                  {
                    icon: '✓',
                    title: 'تحديث الحالة بدقة',
                    message: 'الحالة الحالية للأطباء والوقت المتاح تساعد المرضى على حجز موعد مناسب بدون انتظار طويل.'
                  },
                  {
                    icon: '⏱',
                    title: 'توازن الجدول',
                    message: 'يفضل تحديد أوقات جديدة عند الضغط المتوقع، وترك فترات محجوزة عند الحاجة لضمان جودة الخدمة.'
                  },
                  {
                    icon: '🧾',
                    title: 'تنظيم العمل اليومي',
                    message: 'استخدم نموذج الإضافة والتحقق من الحقول قبل الحفظ لضمان بيانات صحيحة.'
                  },
                ]}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminManagementPage;

