import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { CrmAnalytics } from './components/crm/CrmAnalytics';
import { CrmCustomers } from './components/crm/CrmCustomers';
import { CrmDashboard } from './components/crm/CrmDashboard';
import { CrmInventory } from './components/crm/CrmInventory';
import { CrmLayout } from './components/crm/CrmLayout';
import { CrmMarketing } from './components/crm/CrmMarketing';
import { CrmOrders } from './components/crm/CrmOrders';
import { CrmProducts } from './components/crm/CrmProducts';
import { CrmSettings } from './components/crm/CrmSettings';
import { StorefrontView } from './components/storefront/StorefrontView';

function MainRouter() {
  const { appMode, crmPage } = useApp();

  if (appMode === 'storefront') {
    return <StorefrontView />;
  }

  return (
    <CrmLayout>
      {crmPage === 'dashboard' && <CrmDashboard />}
      {crmPage === 'orders' && <CrmOrders />}
      {crmPage === 'customers' && <CrmCustomers />}
      {crmPage === 'products' && <CrmProducts />}
      {crmPage === 'inventory' && <CrmInventory />}
      {crmPage === 'marketing' && <CrmMarketing />}
      {crmPage === 'analytics' && <CrmAnalytics />}
      {crmPage === 'settings' && <CrmSettings />}
    </CrmLayout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}
