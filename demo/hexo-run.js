'use strict';
const Hexo = require('hexo');
const command = process.argv[2] || 'generate';
const hexo = new Hexo(process.cwd(), {});
hexo.env.init = true;
(async () => {
  await hexo.init();
  await hexo.load();
  if (command === 'generate') {
    await hexo.call('generate', { watch: false });
    console.log('Demo built: public/');
  } else {
    await hexo.call('server', { port: 4000, open: false });
    console.log('Demo: http://localhost:4000');
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
