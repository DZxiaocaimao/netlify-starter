const http = require('http');
const Waline = require('@waline/vercel');
const serverless = require('serverless-http');

const app = Waline({ env: 'netlify' });
const inner = serverless(http.createServer(app));

const PREFIX = '/.netlify/functions/comment';

exports.handler = async function (event, context) {
  if (event.path && event.path.indexOf('__debug') >= 0) {
    return {
      statusCode: 200,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: event.path, rawUrl: event.rawUrl, rawQuery: event.rawQuery })
    };
  }
  if (event.path && event.path.indexOf(PREFIX) === 0) {
    event.path = event.path.slice(PREFIX.length) || '/';
  }
  return inner(event, context);
};