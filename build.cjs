const esbuild = require('esbuild');
const fs = require('fs');

esbuild.build({
    entryPoints: ['server.js'],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    outfile: 'bundle.cjs',
    plugins: [{
    name: 'fix-dirname',
    setup(build) {
        build.onLoad({ filter: /node_modules.*\.(js|mjs|cjs)$/ }, async (args) => {
            let contents = await fs.promises.readFile(args.path, 'utf8');
            if (contents.includes('__dirname')) {
                contents = contents.replace(/\b(const|let|var)\s+__dirname\b/g, '$1 _pkg_dirname');
                return { contents, loader: 'js' };
            }
        });
        }
    }]
});
