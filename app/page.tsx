import {
  Actuality,
  Banner,
  BottomRules,
  HeroImage,
  KeyBanner,
  StrateParagraph
} from "./components";

export default function Home() {
  return (
    <div className="relative">
      <Banner/>
      <div className="relative h-[100dvh] w-full z-1">
        <div className="fixed h-full w-full">
          <HeroImage 
            text="Les meilleurs podcasts"
            boldText="de musique"
            alt="music time"
            src="/assets/images/hero.jpg"
          />
        </div>
      </div>
      <div className="relative z-2 bg-[#020017]">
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
        <KeyBanner title={"Nos Chiffre clés"} />
        <BottomRules 
          company="my.podcast 2022" 
          text="Maquette réalisé par Adveris dans le cadre d&apos;un exercice d&apos;intégration web"
        />
      </div>
    </div>
  );
}
