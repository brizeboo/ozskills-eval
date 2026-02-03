import docker
import os
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class SandboxManager:
    def __init__(self):
        try:
            self.client = docker.from_env()
            logger.info("Docker client initialized successfully")
        except docker.errors.DockerException as e:
            logger.error(f"Failed to initialize Docker client: {e}")
            raise

    def create_network(self, network_name):
        """Create a docker network if it doesn't exist."""
        try:
            network = self.client.networks.list(names=[network_name])
            if network:
                logger.info(f"Network {network_name} already exists")
                return network[0]
            
            new_network = self.client.networks.create(network_name, driver="bridge")
            logger.info(f"Created network: {network_name}")
            return new_network
        except Exception as e:
            logger.error(f"Error creating network {network_name}: {e}")
            raise

    def run_container(self, image, command=None, mounts=None, network=None, name=None, env_vars=None):
        """
        Run a container with specified configuration.
        
        Args:
            image (str): Docker image name
            command (str or list): Command to run
            mounts (list): List of dicts {'source': path, 'target': path, 'mode': 'rw'}
            network (str): Network name
            name (str): Container name
            env_vars (dict): Environment variables
        """
        volumes = {}
        if mounts:
            for mount in mounts:
                source = os.path.abspath(mount['source'])
                target = mount['target']
                mode = mount.get('mode', 'rw')
                volumes[source] = {'bind': target, 'mode': mode}
        
        try:
            container = self.client.containers.run(
                image,
                command=command,
                volumes=volumes,
                network=network,
                name=name,
                environment=env_vars,
                detach=True,
                tty=True,  # Allocate a pseudo-TTY
                stdin_open=True  # Keep stdin open
            )
            logger.info(f"Started container {container.id} (Name: {name})")
            return container.id
        except Exception as e:
            logger.error(f"Error running container: {e}")
            raise

    def stop_container(self, container_id, remove=True):
        """Stop and optionally remove a container."""
        try:
            container = self.client.containers.get(container_id)
            container.stop()
            if remove:
                container.remove()
            logger.info(f"Stopped container {container_id}")
            return True
        except docker.errors.NotFound:
            logger.warning(f"Container {container_id} not found")
            return False
        except Exception as e:
            logger.error(f"Error stopping container {container_id}: {e}")
            raise

    def get_container_status(self, container_id):
        """Get the status of a container."""
        try:
            container = self.client.containers.get(container_id)
            return container.status
        except docker.errors.NotFound:
            return "not_found"

    def get_container_logs(self, container_id, tail=100):
        """Get logs from a container."""
        try:
            container = self.client.containers.get(container_id)
            return container.logs(tail=tail).decode('utf-8')
        except Exception as e:
            logger.error(f"Error getting logs for {container_id}: {e}")
            raise
