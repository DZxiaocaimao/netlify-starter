process.env._HANDLER = process.env._HANDLER || 'comment.handler';

const http = require('http');
const Waline = require('@waline/vercel');
const serverless = require('serverless-http');

const app = Waline({ env: 'netlify' });
const inner = serverless(http.createServer(app));

module.exports.handler = async function (event, context) {
  try {
    return await inner(event, context);
  } catch (err) {
    console.error('WALINE_ERROR', err);
    return {
      statusCode: 200,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ err: String((err && err.stack) || err) })
    };
  }
};