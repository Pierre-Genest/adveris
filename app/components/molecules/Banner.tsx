import Image from "next/image";

export default function Banner() {
	return (
		<div className="absolute w-full flex items-center justify-center top-0 p-4 z-10">
			<Image src="/assets/logo/Logo.svg"
				alt="logo"
				width={250}
				height={50}
				style={{ width: "auto", height: "auto" }}
				loading="eager"
				priority
			/>
		</div>
	)
}