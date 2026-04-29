import { 
	Description, 
	Title 
} from "../atoms";
import { 
	Cards 
} from "../molecules";

type Props = {
  title: string;
	description: string;
};

type Actualities = {
	top?: boolean,
	src: string,
	date: string,
	tag: string,
	title: string,
	descritption: string
}

export default function Actuality({ title, description }: Props) {

	const actualities: Actualities[] = [
		{
			src: "/assets/images/image02.jpg",
			date: "20.01.2022",
			tag: "TAG",
			title: "Lorem ipsum dolor\ndonec sed odio.",
			descritption: "Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris..."
		},
		{
			top: true,
			src: "/assets/images/image03.jpg",
			date: "20.01.2022",
			tag: "TAG",
			title: "Lorem ipsum dolor\ndonec sed odio.",
			descritption: "Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris..."
		},
		{
			src: "/assets/images/image04.jpg",
			date: "20.01.2022",
			tag: "TAG",
			title: "Lorem ipsum dolor\ndonec sed odio.",
			descritption: "Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris..."
		},
	]

	return (
		<div className="flex flex-col items-center pt-16 gap-4">
			<div className="flex flex-col text-center max-w-[38rem] px-4">
				<Title text={title} />
				<Description text={description} />
			</div>
			<div className="flex flex-wrap justify-center gap-32">
				{actualities.map((item, index) => (
					<div key={index} className="h-fit w-fit">
						<Cards src={item.src} 
							date={item.date} 
							tag={[item.tag]} 
							title={item.title} 
							descritption={item.descritption} 
						/>
					</div>	
				))}
			</div>
		</div>
	)
}