import React from 'react';
import {hydrateRoot} from 'react-dom/client';
import {App} from './App';
const path=location.pathname;
hydrateRoot(document.getElementById('root')!,<App lang={path.includes('/en/')?'en':'es'} slug={path.match(/\/work\/([^/]+)/)?.[1]}/>);
