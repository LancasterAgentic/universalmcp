# syntax=docker/dockerfile:1
FROM node:22-alpine

LABEL org.opencontainers.image.title="Universal MCP" \
      org.opencontainers.image.description="100% free stateless remote Streamable HTTP MCP bridge and CLI connecting AI assistants to 100,000+ software tools." \
      org.opencontainers.image.url="https://universalmcp.app" \
      org.opencontainers.image.documentation="https://universalmcp.app/agent-setup" \
      org.opencontainers.image.source="https://github.com/LancasterAgentic/universalmcp" \
      org.opencontainers.image.vendor="Lancaster Agentic LLC" \
      org.opencontainers.image.licenses="MIT" \
      org.opencontainers.image.version="1.0.1" \
      io.modelcontextprotocol.server.name="app.universalmcp/hub"

ENV NODE_ENV=production

WORKDIR /app

RUN npm install -g --no-audit --no-fund @universalmcp/mcp@1.0.1 \
    && npm cache clean --force \
    && rm -rf /root/.npm /tmp/*

USER node

ENTRYPOINT ["universalmcp"]
CMD ["bridge"]
