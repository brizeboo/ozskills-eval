from flask import Flask, request, jsonify
from sandbox_manager import SandboxManager
import os

app = Flask(__name__)
manager = None

try:
    manager = SandboxManager()
except Exception as e:
    print(f"Error initializing SandboxManager: {e}")

@app.route('/health', methods=['GET'])
def health_check():
    if manager:
        return jsonify({'status': 'ok', 'docker': 'connected'})
    return jsonify({'status': 'error', 'message': 'Docker client not initialized'}), 500

@app.route('/containers/start', methods=['POST'])
def start_container():
    if not manager:
        return jsonify({'error': 'Service unavailable'}), 503
        
    data = request.json
    if not data or 'image' not in data:
        return jsonify({'error': 'Image name is required'}), 400

    try:
        container_id = manager.run_container(
            image=data['image'],
            command=data.get('command'),
            mounts=data.get('mounts'),
            network=data.get('network'),
            name=data.get('name'),
            env_vars=data.get('env')
        )
        return jsonify({
            'status': 'success',
            'container_id': container_id,
            'message': 'Container started successfully'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/containers/<container_id>/stop', methods=['POST'])
def stop_container(container_id):
    if not manager:
        return jsonify({'error': 'Service unavailable'}), 503
        
    data = request.json or {}
    remove = data.get('remove', True)
    
    try:
        result = manager.stop_container(container_id, remove=remove)
        if result:
            return jsonify({'status': 'success', 'message': 'Container stopped'})
        else:
            return jsonify({'error': 'Container not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/containers/<container_id>', methods=['GET'])
def get_container_info(container_id):
    if not manager:
        return jsonify({'error': 'Service unavailable'}), 503
        
    try:
        status = manager.get_container_status(container_id)
        logs = manager.get_container_logs(container_id)
        return jsonify({
            'container_id': container_id,
            'status': status,
            'logs': logs
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/networks', methods=['POST'])
def create_network():
    if not manager:
        return jsonify({'error': 'Service unavailable'}), 503
        
    data = request.json
    if not data or 'name' not in data:
        return jsonify({'error': 'Network name is required'}), 400
        
    try:
        network = manager.create_network(data['name'])
        return jsonify({
            'status': 'success',
            'network_id': network.id,
            'name': network.name
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(host='0.0.0.0', port=port)
