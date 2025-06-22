
import { Outlet } from 'react-router-dom';
import { EcommerceHeader } from './EcommerceHeader';
import { EcommerceFooter } from './EcommerceFooter';

const EcommerceLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <EcommerceHeader />
      <main className="pt-16">
        <Outlet />
      </main>
      <EcommerceFooter />
    </div>
  );
};

export default EcommerceLayout;
