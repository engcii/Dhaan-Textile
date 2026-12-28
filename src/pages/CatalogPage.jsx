import { useOutletContext } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import CatalogSection from '../components/CatalogSection';

export default function CatalogPage() {
  const { priceVisible, setPriceVisible, openQuickView } = useOutletContext();

  return (
    <>
      <PageHeader
        eyebrow="Noocyada Dharka, Rinjiga, Dunta & Liishaha"
        title="Liiska Dharka Kariska, Rinjiga, Dunta & Liishaha"
        description="Daawo dhammaan noocyada Dharka Kariska (Sad Karis, Shaal & Garbasar, Go' Karis), Rinjiga dharka lagu kariyo, Dunta & Sinyeeriga, iyo Liishaha cusub. Dooro nooca aad rabto, kadibna si toos ah uga dalbo WhatsApp-ka."
        currentPage="Products"
      />
      <CatalogSection
        priceVisible={priceVisible}
        setPriceVisible={setPriceVisible}
        onQuickView={openQuickView}
      />
    </>
  );
}
