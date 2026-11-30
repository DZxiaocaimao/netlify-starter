const http = require('http');
const Waline = require('@waline/vercel');
const serverless = require('serverless-http');

const app = Waline({
  env: 'netlify',
});

// Netlify 会把函数请求路径原样传进来（含 /.netlify/functions/comment 前缀），
// @waline/vercel 的 netlify 适配器会自己去掉这个前缀。
module.exports.handler = serverless(http.createServer(app));