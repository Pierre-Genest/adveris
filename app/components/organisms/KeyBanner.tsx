import {
  NumericKey,
  Title
} from "../atoms"

type KeyFigure = {
  numeric: number;
  text: string;
}

type Props = {
  title: string
}

async function getKeyFigures(): Promise<KeyFigure[]> {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const res = await fetch(`${base}/api/key-figures`, {
    next: { 
      revalidate: 3600 
    },
  });
  return res.json();
}

export default async function KeyBanner({ title }: Props) {
  const numerics = await getKeyFigures();

  return (
    <div className="min-h-[34rem] w-full bg-gradient-to-r from-pink-500 to-purple-500 flex flex-col items-center justify-center gap-16 py-32 px-8 text-center">
      <Title text={title} />
      <div className="flex items-center justify-center flex-wrap gap-32 px-8">
        {numerics.map((item, index) => (
          <div key={index}>
            <NumericKey
              numeric={item.numeric}
              text={item.text}
              duration={1500}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
