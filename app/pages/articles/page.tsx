import { Banner, BottomRules } from "../../components";

export default function Articles() {
  return (
    <div className="relative">
      <Banner />
      <div className="relative z-2 bg-[#020017] min-h-screen pt-[5rem]">
        <BottomRules
          company="my.podcast 2022"
          text="Maquette réalisé par Adveris dans le cadre d'un exercice d'intégration web"
        />
      </div>
    </div>
  );
}
