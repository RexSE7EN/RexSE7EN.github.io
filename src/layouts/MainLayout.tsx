import Navbar from '@/components/Navbar';
import type { ReactNode } from 'react';

type MainLayoutProps = {
  children: ReactNode;
};

function MainLayout ({ children }: MainLayoutProps) {
  return(
    <>
    <div className="flex flex-col min-h-dvh bg-slate-700 text-white">
      <Navbar />
      <div className='flex flex-1 flex-col'>{children}</div>
    </div>
    </>
  );
}

export default MainLayout;