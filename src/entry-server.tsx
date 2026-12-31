import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
export { PAGES, ORIGIN, schemaFor } from './seo';
export const render = (path: string) => renderToString(<App initialPath={path} />);
