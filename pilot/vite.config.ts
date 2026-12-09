import { defineConfig } from 'vite';
export default defineConfig({base:'/piloto-react/',esbuild:{jsx:'automatic'},build:{sourcemap:false},ssr:{noExternal:['@arkansds/react','@arkansds/tokens']}});
