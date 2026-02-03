# Sandbox Service

The Sandbox Service is a Flask-based API for managing Docker containers within the OzSkills Evaluation platform. It provides endpoints to start, stop, and inspect containers, as well as manage Docker networks.

## Prerequisites

- Python 3.8+
- Docker installed and running
- Docker SDK for Python (`docker`)
- Flask

## Installation

1. Navigate to the sandbox directory:
   ```bash
   cd sandbox
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Service

Start the service using Python:

```bash
python app.py
```

The service runs on port `5001` by default.

## API Endpoints

### Health Check
- **GET** `/health`
- Checks if the service is running and connected to Docker.

### Start Container
- **POST** `/containers/start`
- **Body**:
  ```json
  {
    "image": "ozskills-sandbox",
    "command": "bash",
    "mounts": [
      {
        "source": "/absolute/path/on/host",
        "target": "/path/in/container",
        "mode": "rw"
      }
    ],
    "network": "my-network",
    "name": "my-container",
    "env": {
      "KEY": "value"
    }
  }
  ```

### Stop Container
- **POST** `/containers/<container_id>/stop`
- **Body** (optional):
  ```json
  {
    "remove": true
  }
  ```

### Get Container Info
- **GET** `/containers/<container_id>`
- Returns status and logs.

### Create Network
- **POST** `/networks`
- **Body**:
  ```json
  {
    "name": "sandbox-net"
  }
  ```
