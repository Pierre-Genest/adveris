import { IconCta, ImageBlur } from "../atoms";

type Props = {
	src: string;
	date: string;
	tag: string;
	title: string;
	descritption: string;
	active: boolean
};

export default function Cards({
	src,
	date,
	tag,
	title,
	descritption,
	active
}: Props) {
	return (
		<div className="relative flex flex-col gap-4 w-[19.125rem] max-w-[100%] h-fit">
			<div className={`h-[26.25rem] w-full transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-[40%]'}`}>
				<ImageBlur src={src} alt="card image" />
			</div>
			<div className="w-full flex flex-col items-start gap-2">
				<div className="font-light text-[0.875rem] leading-[1.5rem] tracking-[2px]">{date} - {tag}</div>
				<div className="font-medium text-[2rem] leading-[2.25rem] bg-gradient-to-t from-pink-500 to-purple-500 bg-clip-text text-transparent">{title}</div>
				<div className=" font-light text-[1rem] leading-[1.5rem] tracking-[0px]">{descritption}</div>
			</div>
			<div className="relative w-[5rem] h-[5rem] flex items-center justify-center">
				<IconCta />
			</div>
		</div>
	)
}