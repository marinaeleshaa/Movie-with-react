import HeroSection from "../component/HeroSection";
import SlideShow from "../component/SlideShow";

type IProps = object;
// eslint-disable-next-line no-empty-pattern
const HomePage = ({}: IProps) => {
  return (
    <div>
        <HeroSection title="Your Movie Will Be Here"/>
        <SlideShow/>
    </div>
  );
};

export default HomePage;
