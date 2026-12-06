import { useOutletContext } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import CatalogSection from '../components/CatalogSection';

export default function CatalogPage() {
  const { priceVisible, setPriceVisible, openQuickView } = useOutletContext();

  return (
    <>
      <PageHeader
        eyebrow="Noocyada Dharka Jumlada ah"
        title="Liiska Dharka Kariska Ah"
        description="Daawo dhammaan noocyada kala duwan ee Mulberry Silk (Xariirta), Diric Silk Voile, Korean Nida Abaya Crepe, Georgette Chiffon (Shifoon), Combed Cotton (Suuf tayo sare leh), iyo Couture Lace. Eeg cufnaanta iyo cabbirka marada (GSM specs), kadibna si toos ah WhatsApp-ka uga dalbo duubabka jumlada ah."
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
