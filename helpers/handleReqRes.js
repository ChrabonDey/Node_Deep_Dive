/*
 Title:Handle Request and Response
 Description:A restful Api to monitor up or down time of user defined links
 Author:Chrabon Dey Sarker
 Date:9/05/2026
 */

const url = require("url");
const { StringDecoder } = require("string_decoder");
const routes = require("../routes");
const {
  notFoundHandler,
} = require("../handlers/routeHandlers/notFoundHandler");
const {parseJSON}=require('../helpers/utilities')

const handler = {};

handler.handleReqRes = (req, res) => {
  //request handling
  //get the url and parse it
  const parseUrl = url.parse(req.url, true);
  const path = parseUrl.pathname;

  const trimmedPath = path.replace(/^\/+|\/+$/g, "");
  const method = req.method.toLowerCase();
  const queryString = parseUrl.query;
  const headersObject = req.headers;
  const requestProperties = {
    parseUrl,
    path,
    trimmedPath,
    method,
    queryString,
    headersObject,
  };

  const decoder = new StringDecoder("utf-8");
  let realData = "";

  const chosenHandler = routes[trimmedPath]
    ? routes[trimmedPath]
    : notFoundHandler;

  req.on("data", (buffer) => {
    realData += decoder.write(buffer);
  });

  req.on("end", () => {
    realData += decoder.end();

    requestProperties.body=parseJSON(realData)

    chosenHandler(requestProperties, (statusCode, payload) => {
      statusCode = typeof statusCode === "number" ? statusCode : 500;
      payload = typeof payload === "object" ? payload : {};

      const payloadString = JSON.stringify(payload);

      res.writeHead(statusCode);
      res.end(payloadString);
    });
    console.log(realData);
  });
};

module.exports = handler;
