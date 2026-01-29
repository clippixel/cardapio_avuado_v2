import { getMenuData, getSiteConfig } from './menu-core';
import { CartProvider, ProductCard, CartSheet } from './menu-components';
import MenuClientPage from './menu-client-page';

export default async function MenuPage() {
  const [menuData, siteConfig] = await Promise.all([
    getMenuData(),
    getSiteConfig()
  ]);

  return (
    <CartProvider>
      <MenuClientPage menuData={menuData} siteConfig={siteConfig} />
    </CartProvider>
  );
}
