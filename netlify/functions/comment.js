process.env._HANDLER = process.env._HANDLER || 'comment.handler';

const http = require('http');
const Waline = require('@waline/vercel');
const serverless = require('serverless-http');

const app = Waline({ env: 'netlify' });

exports.handler = async function (event, context) {
  if (event.path && event.path.indexOf('__debug') >= 0) {
    let prefix = 'n/a';
    try { prefix = require('@waline/vercel/src/config/netlify.js').netlifyFunctionPrefix; } catch (e) { prefix = 'err:' + e.message; }
    return {
      statusCode: 200,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ handler: process.env._HANDLER, prefix, path: event.path })
    };
  }
  return serverless(http.createServer(app))(event, context);
};