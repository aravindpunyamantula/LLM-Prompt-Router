# LLM-Powered Prompt Router for Intent Classification

## Overview

This project implements a **Node.js service that routes user requests to specialized AI personas based on detected intent**. Instead of using a single monolithic prompt for every request, the system first **classifies the user's intent using an LLM**, and then **routes the request to an expert persona designed for that specific task**.

This architecture improves response quality, reduces prompt complexity, and mirrors how production AI systems structure multi-purpose assistants.

The system is built using:

* Node.js
* Express.js
* LLM API (OpenAI-compatible provider such as Groq/Grok)
* Docker for containerized deployment

The service exposes an API endpoint that receives a user message, determines the intent, routes it to the appropriate expert prompt, and returns the generated response.

---

# System Architecture

The system follows a **two-stage LLM pipeline**.

1. **Intent Classification**
2. **Prompt Routing and Response Generation**

### Processing Flow

User Request
→ Classifier LLM Call
→ Intent + Confidence Score
→ Prompt Router
→ Expert Persona Prompt
→ Response Generation LLM Call
→ Final Response to User
→ Log Entry Written

### Step 1: Intent Classification

The system first determines **what the user is asking for**.

A lightweight LLM prompt is used to classify the user's intent into one of the predefined labels:

* `code`
* `data`
* `writing`
* `career`
* `unclear`

The classifier must return **structured JSON**:

```
{
 "intent": "code",
 "confidence": 0.92
}
```

This step is optimized to be **fast and inexpensive**, since it only performs classification.

---

### Step 2: Prompt Routing

After classification, the router selects the appropriate **expert system prompt**.

Each prompt represents a specialized AI persona.

Example personas implemented:

* **Code Expert** – Generates production-quality code and technical explanations.
* **Data Analyst** – Interprets data patterns and suggests statistical insights.
* **Writing Coach** – Provides feedback on clarity, tone, and structure of text.
* **Career Advisor** – Offers practical career guidance and asks clarifying questions.

The selected system prompt is combined with the **original user message** and sent to the LLM for final response generation.

---

### Handling Unclear Intent

If the classifier returns:

```
intent: "unclear"
```

the system **does not guess a persona**.

Instead it returns a clarification message such as:

```
Could you clarify if you need help with coding, data analysis, writing, or career advice?
```

This prevents incorrect routing and improves reliability.

---

# Logging and Observability

Every request processed by the system is recorded in a log file:

```
route_log.jsonl
```

The log file uses the **JSON Lines format**, where each line represents one request.

Example log entry:

```
{
 "request_id": "d9a7e2f5",
 "timestamp": "2026-03-13T10:14:21Z",
 "intent": "code",
 "confidence": 0.97,
 "user_message": "how to sort a list in python",
 "final_response": "..."
}
```

Logging provides observability and allows analysis of:

* user behavior
* routing accuracy
* system responses

---

# Project Structure

```
llm-prompt-router
│
├── Dockerfile
├── package.json
├── package-lock.json
├── README.md
├── route_log.jsonl
└── .env
└── src
    ├── cli.js
    ├── config
    │   └── congifGrok.js
    ├── prompts
    │   └── prompts.js
    ├── routes
    │   └── router.js
    ├── server.js
    ├── services
    │   └── classifier.service.js
    └── utils
        └── logger.js

```

### Key Components

**server.js**

Main Express server that exposes the `/chat` endpoint and orchestrates the pipeline.

**classifier.service.js**

Contains the `classify_intent()` function that calls the LLM and parses the JSON result.

**router.js**

Implements `route_and_respond()` which selects the expert persona prompt and generates the final response.

**prompts.js**

Stores the expert system prompts for each persona.

**logger.js**

Handles request logging and writes structured entries to `route_log.jsonl`.

---

# API Usage

### Endpoint

```
POST /chat
```

### Request

```
{
 "message": "how do i sort an array in python?"
}
```

### Response

```
{
 "intent": {
  "intent": "code",
  "confidence": 0.97
 },
 "response": "..."
}
```

---

# Environment Variables

Create a `.env` file in the project root.

Example:

```
API_KEY=your_llm_api_key
PORT=3000
```

The API key is used to authenticate requests to the LLM provider.

---

# Running the Project Locally

Install dependencies:

```
npm install
```

Start the server:

```
npm start
```

The API will run at:

```
http://localhost:3000
```

---

# Running the Project with Docker

Docker is used to containerize the application and ensure consistent runtime environments.

### Build the Docker image

```
docker build -t llm-router .
```

### Run the container

```
docker run -p 3000:3000 --env-file .env llm-router
```

The service will be available at:

```
http://localhost:3000
```

---

# Testing the API

Example using curl:

```
curl -X POST http://localhost:3000/chat \
-H "Content-Type: application/json" \
-d '{"message":"how to sort a list in python"}'
```

---

# Viewing Logs

Logs are stored in:

```
route_log.jsonl
```

To inspect logs:

```
cat route_log.jsonl
```

To stream logs in real time:

```
tail -f route_log.jsonl
```

If running inside Docker, logs can be viewed by entering the container:

```
docker exec -it <container_id> bash
cat route_log.jsonl
```

---

# Error Handling

The system includes safeguards to prevent failures:

* If the LLM returns invalid JSON during classification, the system defaults to:

```
{
 "intent": "unclear",
 "confidence": 0.0
}
```

* If the intent is unclear, the system requests clarification rather than guessing.

These safeguards improve system robustness.

---


