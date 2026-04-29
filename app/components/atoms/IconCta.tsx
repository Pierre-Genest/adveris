import Image from "next/image";

export default function Banner() {
	return (
		<div className="relative w-full h-full flex items-center justify-center ">
			<Image
				className="absolute z-1"
				src="/assets/icons/Music_shape.svg"
				alt="discover icon background"
				fill
			/>
			<div className="absolute z-2 w-1/3 h-1/3">
				<Image 
					src="/assets/icons/Long-arrow.svg"
					alt="discover icon"
					fill
				/>
			</div>
		</div>
	)
}