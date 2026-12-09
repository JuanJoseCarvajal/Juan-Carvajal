import React from 'react';
import {renderToString} from 'react-dom/server';
import {App} from './App';
export {projects} from './data/projects';
export {copy} from './data/i18n';
export const render=(lang:'es'|'en',slug?:string)=>renderToString(<App lang={lang} slug={slug}/>);
