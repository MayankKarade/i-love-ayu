import AboutHero from "./AboutHero";
import AboutLearnFromMasters from "./AboutLearnFromMasters";
import BringYourJourney from "./BringYourJourney";
import OurPhilosophy from "./OurPhilosophy";

const AboutPage = () => {
  return (
    <>
      <AboutHero />
      <div className="px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20 w-full">
        <OurPhilosophy />
        <AboutLearnFromMasters />
        <BringYourJourney />
      </div>
    </>
  );
};

export default AboutPage;
