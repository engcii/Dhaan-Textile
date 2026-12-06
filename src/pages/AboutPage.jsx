import PageHeader from '../components/PageHeader';
import AboutAndProcessSection from '../components/AboutAndProcessSection';
import WhyChooseSection from '../components/WhyChooseSection';

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About DHAAN TEXTILE"
        title="Khibraddeena, Tayada Dharka & Sida Loo Dalbado"
        description="Ogow sida DHAAN TEXTILE ay si toos ah ula shaqeyso warshadaha caalamka si ay dharka kariska ah , tayadooduna joogto tahay ugu gaarsiiso dukaamada dharka (boutiques) iyo qaybiyeyaasha daafaha dunida."
        currentPage="About Us"
      />
      <AboutAndProcessSection />
      <WhyChooseSection />
    </>
  );
}
