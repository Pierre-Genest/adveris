import { 
  BottomRules, 
  PostList, 
  Title
} from "../../components";

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function Articles({ searchParams }: Props) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page ?? "1", 10));

  return (
    <div className="relative">
      <div className="relative z-2 bg-[#020017] min-h-screen py-[2rem]">
        <div className="flex flex-col items-center gap-4 px-4 pb-8 text-center text-white">
          <Title text="Articles" />
        </div>
        <PostList page={currentPage} />
        <BottomRules
          company="my.podcast 2022"
          text="Maquette réalisé par Adveris dans le cadre d'un exercice d'intégration web"
        />
      </div>
    </div>
  );
}
