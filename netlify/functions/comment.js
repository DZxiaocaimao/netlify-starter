process.env._HANDLER = process.env._HANDLER || 'comment.handler';

const http = require('http');
const Waline = require('@waline/vercel');
const serverless = require('serverless-http');

const app = Waline({ env: 'netlify' });

module.exports.handler = serverless(http.createServer(app));