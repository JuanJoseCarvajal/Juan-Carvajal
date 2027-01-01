import * as React from 'react';
import { Image, asset } from '../lib/media';

export default function ProjectVisual(props: { index?: number; image: string; alt?: string; eager?: boolean }) {
const {image,alt='',eager=false}=props;
return (
<>
<div className="project-visual" data-ark-media=""><Image src={asset(image)} alt={alt} widths={[480,960,1440]} sizes="(max-width:767px) 94vw, 65vw" format="webp" loading={eager?'eager':'lazy'} decoding="async"/></div>
</>
);
}
