import React from 'react';
import {hydrateRoot} from 'react-dom/client';
import {App} from './App';
import '@arkansds/tokens/fonts.css';
import '@arkansds/react/styles.css';
import './styles.css';
const path=location.pathname;
hydrateRoot(document.getElementById('root')!,<App lang={path.includes('/en/')?'en':'es'} page={path.includes('/work/')?'case':'experience'}/>);
