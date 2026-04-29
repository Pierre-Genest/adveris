import { IconCta, ImageBlur } from "../atoms";

type Props = {
	src: string;
	date: string;
	tag: string;
	title: string;
	descritption: string;
};

export default function Cards({
	src,
	date,
	tag,
	title,
	descritption,
}: Props) {
	return (
		<div className="relative flex flex-col gap-4 min-w-[19.125rem] max-w-[100%] h-fit">
			<div className="h-[26.25rem] w-full">
				<ImageBlur src={src} alt="card image" />
			</div>
			<div className="w-full flex flex-col items-end">
				<div>{date} - {tag}</div>
				<div>{title}</div>
				<div>{descritption}</div>
			</div>
			<div className="relative w-[5rem] h-[5rem] flex items-center justify-center">
				<IconCta />
			</div>
		</div>
	)
}