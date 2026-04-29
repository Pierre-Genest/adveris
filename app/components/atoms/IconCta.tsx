"use client";

import Image from "next/image";
import { useState } from "react";

export default function IconCta() {
	const [active, setActive] = useState(false);
	
	return (
		<div className="group relative w-full h-full flex items-center justify-center "
			onTouchStart={() => setActive(true)}
			onTouchEnd={() => setActive(false)}
		>
			<Image
				className={`
					absolute z-10 transition-transform
					group-hover:animate-[spin_2s_linear_infinite]
					${active ? 'animate-[spin_2s_linear_infinite]' : ''}
				`}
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