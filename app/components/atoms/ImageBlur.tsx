import Image from "next/image";

type Props = {
  src: string;
	alt: string;
};

export default function ImageBlur({ src, alt }: Props) {
	return (
		<div className="relative h-full w-full">
			<Image
				className="object-cover"
				src={src}
				alt={alt}
				fill
			/>
			<div className="absolute inset-0 bg-[linear-gradient(270deg,#B551D9_18.63%,#D50A95_50%)] opacity-60" />
		</div>
		)
}