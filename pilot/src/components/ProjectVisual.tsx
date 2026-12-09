import React from 'react';
import {Image,asset} from './Image';
export default function ProjectVisual({image,alt='',eager=false}:{image:string;alt?:string;eager?:boolean;index?:number}){return <div className="project-visual"><Image src={asset(image)} alt={alt} sizes="(max-width:760px) 94vw, 65vw" loading={eager?'eager':'lazy'}/></div>;}
