import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Showroom & Wholesale Desk"
        title="Contact DHAAN TEXTILE"
        description="Kaalay oo booqo dukaanka, ogoow saacadaha aan furanahay, ama WhatsApp-ka noogala soo xiriir si aan isla markiiba kuugu adeegno."
        currentPage="Contact"
      />
      <ContactSection />
    </>
  );
}
