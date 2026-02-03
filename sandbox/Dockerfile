# Use Node.js base image
FROM node:22-bookworm-slim

# Set working directory
WORKDIR /app

# Install system dependencies
# git: for cloning repos and version control
# curl, wget: for downloading files
# build-essential: for compiling native addons if needed
# python3, python3-pip: some tools might need python
RUN apt-get update && apt-get install -y \
    git \
    curl \
    wget \
    build-essential \
    python3 \
    python3-pip \
    && rm -rf /var/lib/apt/lists/*

# Install Claude Code
# Documentation: https://docs.anthropic.com/en/docs/claude-code/setup
RUN npm install -g @anthropic-ai/claude-code

# Install OpenAI Codex CLI
# Based on search results indicating npm package @openai/codex
RUN npm install -g @openai/codex

# Install OpenCode
# Based on search results indicating npm package opencode
RUN npm install -g opencode

# Verify installations and show versions
RUN echo "Verifying installations..." && \
    echo "Claude Code:" && (claude --version || echo "claude command not found") && \
    echo "Codex:" && (codex --version || echo "codex command not found") && \
    echo "OpenCode:" && (opencode --version || echo "opencode command not found")

# Set environment variables if needed (placeholders)
# ENV OPENAI_API_KEY=""
# ENV ANTHROPIC_API_KEY=""

# Set default command
CMD ["bash"]
