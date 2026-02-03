# Chatbot Architecture and Safety Guardrails

## RAG Pipeline (V1)
- Inputs: user question, site content, approved external sources.
- Retrieval: keyword-based relevance scoring.
- Generation: summarization with citations and safety reminders.
- Output: answer + sources + mode (local/external/mixed).

## Safety Guardrails
- Do not store or log PII by default.
- Encourage verification for high-stakes decisions.
- Provide citations for external sources.
- Block or warn on requests for sensitive data.

## Future Improvements
- Upgrade retrieval to embeddings + vector search.
- Add content freshness checks and source whitelisting.
- Add moderation and policy filters for unsafe prompts.
