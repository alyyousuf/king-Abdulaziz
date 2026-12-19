'use client';
import Link from 'next/link';
import { usePortal } from '@/components/provider';
import { Arrow, Empty } from '@/components/ui';
export default function NotFound() {
  const { t } = usePortal();
  return (
    <div className="wrap body-section">
      <Empty title={t('لم نجد هذه الصفحة', 'Page not found')}>
        <Link className="btn btn-green" href="/">
          {t('الصفحة الرئيسية', 'Back to home')}
          <Arrow />
        </Link>
      </Empty>
    </div>
  );
}
