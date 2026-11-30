// Netlify 的函数环境不保证 _HANDLER 存在，而 @waline/vercel 用它推算前缀，
// 这里先兜底设上，再加载 Waline。
process.env._HANDLER = process.env._HANDLER || 'comment.handler';

const http = require('http');
const Waline = require('@waline/vercel');
const serverless = require('serverless-http');

const app = Waline({
  env: 'netlify',
});

module.exports.handler = serverless(http.createServer(app));