const fs = require("fs");
const crypto = require("crypto");

function logRoute(data) {

  const logEntry = {
    request_id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    intent: data.intent,
    confidence: data.confidence,
    user_message: data.user_message,
    final_response: data.final_response
  };

  fs.appendFileSync(
    "route_log.jsonl",
    JSON.stringify(logEntry) + "\n"
  );
}

module.exports = logRoute;