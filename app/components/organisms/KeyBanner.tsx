import { 
  NumericKey,
  Title
} from "../atoms"

type Props = {
  title: string
}

export default function KeyBanner ({ title }: Props) {
  return (
    <div className="max-h-[34rem] w-full bg-gradient-to-r from-pink-500 to-purple-500 flex flex-col items-center justify-center py-32 px-8">
      <Title text={title} />
      <div className="flex gap-8">
        <NumericKey numeric={2012} text="lorem ipsum dolor" duration={1500} />
      </div>
    </div>
  )
}