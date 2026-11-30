const http = require('http');
const Waline = require('@waline/vercel');
const serverless = require('serverless-http');

const app = Waline({
  env: 'netlify',
});

const inner = serverless(http.createServer(app));

// Netlify 会把请求转成 /.netlify/functions/comment/<原路径>，这里去掉函数前缀，
// 让 Waline 的 /comment、/user、/token 等路由能正常匹配。
const PREFIX = '/.netlify/functions/comment';

exports.handler = async function (event, context) {
  if (event.path && event.path.indexOf(PREFIX) === 0) {
    event.path = event.path.slice(PREFIX.length) || '/';
  }
  return inner(event, context);
};