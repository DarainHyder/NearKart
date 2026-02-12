FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Expose port (Koyeb uses PORT env var)
EXPOSE 8000

# Run the application — $PORT is injected by Koyeb
CMD uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}
