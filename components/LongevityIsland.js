'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import PrpLongevitySection from '@/components/PrpLongevitySection';

const NaturmedizinModal = dynamic(() => import('@/components/NaturmedizinModal'), { ssr: false });

export default function LongevityIsland() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PrpLongevitySection onOpenModal={() => setOpen(true)} />
      {open && <NaturmedizinModal onClose={() => setOpen(false)} />}
    </>
  );
}
