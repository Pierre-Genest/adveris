import { 
  Actuality,
  Banner, 
  HeroImage,
  StrateParagraph
} from "./components";

export default function Home() {
  return (
    <div className="">
      <Banner/>
      <HeroImage 
        text={"Les meilleurs podcasts\nde musique"}
        alt="music time"
        src="/assets/images/hero.jpg"
      />
      <StrateParagraph 
        title={"Lorem ipsum dolor\ndonec sed odio."}
        text="Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Nullam quis risus eget urna mollis ornare vel eu leo."
        cta="DÉCOUVRIR"
        src="/assets/images/image01.jpg"
        alt="happy music"
      />
      <Actuality 
        title={"Lorem ipsum dolor\ndonec sed odio."}
        description="Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus."
      />
    </div>
  );
}
