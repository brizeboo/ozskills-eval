import os
import time
import uuid
import zipfile
import shutil
from flask import Flask, jsonify, request, send_file
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from werkzeug.utils import secure_filename
from sqlalchemy.dialects.postgresql import JSONB

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = os.path.join(os.getcwd(), 'uploads')
SKILLS_FOLDER = os.path.join(os.getcwd(), 'skills_data')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(SKILLS_FOLDER, exist_ok=True)

# Database Config
# Fallback to sqlite if postgres not available for local dev without docker
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'postgresql://postgres:ozskills123@localhost:5432/ozskills')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# --- Models ---
class User(db.Model):
    id = db.Column(db.String(50), primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password = db.Column(db.String(120), nullable=False)
    token = db.Column(db.String(255))

class Skill(db.Model):
    id = db.Column(db.String(50), primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    version = db.Column(db.String(20))
    description = db.Column(db.Text)
    uploaded_at = db.Column(db.String(30))
    path = db.Column(db.String(255))

class Test(db.Model):
    id = db.Column(db.String(50), primary_key=True)
    name = db.Column(db.String(120))
    status = db.Column(db.String(20))
    result = db.Column(db.String(20))
    duration = db.Column(db.String(20))
    model = db.Column(db.String(50))
    config = db.Column(JSONB) # Store prompt, cliTool, etc.
    created_at = db.Column(db.String(30))

class Report(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    test_id = db.Column(db.String(50), db.ForeignKey('test.id'), unique=True)
    metrics = db.Column(JSONB)
    dimensions = db.Column(JSONB)
    comparison = db.Column(JSONB)

class ModelConfig(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    key = db.Column(db.String(50), unique=True)
    value = db.Column(JSONB)

# Helper functions
def generate_id(prefix="ID"):
    return f"{prefix}-{str(uuid.uuid4())[:8]}"

def init_db():
    with app.app_context():
        db.create_all()
        # Seed admin user if not exists
        if not User.query.filter_by(username='admin').first():
            admin = User(id=generate_id("USR"), username='admin', password='password', token='mock-jwt-token')
            db.session.add(admin)
        
        # Seed default model config if not exists
        if not ModelConfig.query.filter_by(key='default').first():
            default_config = {
                "customEnabled": False,
                "customEndpoint": "",
                "customModelName": "",
                "apiKeys": {
                    "openai": "",
                    "anthropic": ""
                }
            }
            db.session.add(ModelConfig(key='default', value=default_config))
        
        db.session.commit()

# --- Auth ---
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    
    user = User.query.filter_by(username=username, password=password).first()
    if user:
        return jsonify({
            "token": user.token,
            "user": {"id": user.id, "username": user.username}
        })
    return jsonify({"error": "Invalid credentials"}), 401

@app.route('/api/auth/logout', methods=['POST'])
def logout():
    return jsonify({"message": "Logged out"})

# --- Dashboard ---
@app.route('/api/dashboard/stats', methods=['GET'])
def get_dashboard_stats():
    total_skills = Skill.query.count()
    active_tests = Test.query.filter(Test.status.in_(['Pending', 'Running'])).count()
    completed_tests = Test.query.filter(Test.status.in_(['Completed', 'Failed'])).count()
    
    return jsonify({
        "totalSkills": total_skills,
        "activeTests": active_tests,
        "completedTests": completed_tests,
        "avgTime": "45s" # Mock
    })

@app.route('/api/system/status', methods=['GET'])
def get_system_status():
    return jsonify({
        "sandbox": "active",
        "docker": "running",
        "orchestrator": "operational"
    })

# --- Skills ---
@app.route('/api/skills', methods=['GET'])
def get_skills():
    skills = Skill.query.all()
    return jsonify([{
        "id": s.id,
        "name": s.name,
        "version": s.version,
        "description": s.description,
        "uploadedAt": s.uploaded_at,
        "path": s.path
    } for s in skills])

@app.route('/api/skills', methods=['POST'])
def upload_skill():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    description = request.form.get('description', '')
    
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
        
    if file:
        filename = secure_filename(file.filename)
        skill_id = generate_id("SKILL")
        save_path = os.path.join(UPLOAD_FOLDER, f"{skill_id}_{filename}")
        file.save(save_path)
        
        # Extract if zip
        skill_dir = os.path.join(SKILLS_FOLDER, skill_id)
        os.makedirs(skill_dir, exist_ok=True)
        if filename.endswith('.zip'):
            with zipfile.ZipFile(save_path, 'r') as zip_ref:
                zip_ref.extractall(skill_dir)
        
        new_skill = Skill(
            id=skill_id,
            name=filename,
            version="1.0.0",
            description=description,
            uploaded_at=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            path=skill_dir
        )
        db.session.add(new_skill)
        db.session.commit()
        
        return jsonify({
            "id": new_skill.id,
            "name": new_skill.name,
            "version": new_skill.version,
            "description": new_skill.description,
            "uploadedAt": new_skill.uploaded_at,
            "path": new_skill.path
        }), 201

@app.route('/api/skills/<skill_id>', methods=['DELETE'])
def delete_skill(skill_id):
    skill = Skill.query.get(skill_id)
    if skill:
        db.session.delete(skill)
        db.session.commit()
        # In real app, delete files too
        return jsonify({"message": "Skill deleted"})
    return jsonify({"error": "Skill not found"}), 404

def get_file_tree_recursive(path):
    tree = []
    try:
        for entry in os.scandir(path):
            node = {
                "id": entry.path,
                "name": entry.name,
                "type": "folder" if entry.is_dir() else "file"
            }
            if entry.is_dir():
                node["children"] = get_file_tree_recursive(entry.path)
            tree.append(node)
    except FileNotFoundError:
        pass
    return tree

@app.route('/api/skills/<skill_id>/files', methods=['GET'])
def get_skill_files(skill_id):
    skill = Skill.query.get(skill_id)
    if not skill:
        return jsonify({"error": "Skill not found"}), 404
        
    tree = get_file_tree_recursive(skill.path)
    return jsonify(tree)

@app.route('/api/skills/<skill_id>/files/content', methods=['GET'])
def get_file_content(skill_id):
    path_param = request.args.get('path')
    if not path_param:
        return jsonify({"error": "Path required"}), 400
        
    # Security check needed in real app to prevent path traversal
    if not os.path.exists(path_param):
        return jsonify({"error": "File not found"}), 404
        
    try:
        with open(path_param, 'r', encoding='utf-8') as f:
            content = f.read()
        return jsonify({"content": content})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/skills/<skill_id>/files/content', methods=['PUT'])
def save_file_content(skill_id):
    data = request.json
    path_param = data.get('path')
    content = data.get('content')
    
    if not path_param:
        return jsonify({"error": "Path required"}), 400
        
    try:
        with open(path_param, 'w', encoding='utf-8') as f:
            f.write(content)
        return jsonify({"message": "Saved"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Tests ---
@app.route('/api/tests', methods=['GET'])
def get_tests():
    tests = Test.query.order_by(Test.created_at.desc()).all()
    return jsonify([{
        "id": t.id,
        "name": t.name,
        "status": t.status,
        "result": t.result,
        "duration": t.duration,
        "model": t.model,
        "config": t.config,
        "createdAt": t.created_at
    } for t in tests])

@app.route('/api/tests', methods=['POST'])
def create_test():
    data = request.json
    new_test = Test(
        id=generate_id("TEST"),
        name=data.get('name', 'Untitled Test'),
        status="Running", # Mock starts as running
        result="Pending",
        duration="0s",
        model=data.get('modelStrategy', 'GPT-4'),
        config={
            "prompt": data.get('prompt'),
            "cliTool": data.get('cliTool'),
            "controlGroup": data.get('controlGroup'),
            "expectedResult": data.get('expectedResult')
        },
        created_at=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    )
    db.session.add(new_test)
    db.session.commit()
    
    # Simulate async completion
    # In real app, this would be a task queue
    return jsonify({
        "id": new_test.id,
        "status": new_test.status
    }), 201

@app.route('/api/tests/<test_id>', methods=['GET'])
def get_test_detail(test_id):
    test = Test.query.get(test_id)
    if test:
        return jsonify({
            "id": test.id,
            "name": test.name,
            "status": test.status,
            "result": test.result,
            "duration": test.duration,
            "model": test.model,
            "config": test.config,
            "createdAt": test.created_at
        })
    return jsonify({"error": "Test not found"}), 404

@app.route('/api/tests/<test_id>/cancel', methods=['POST'])
def cancel_test(test_id):
    test = Test.query.get(test_id)
    if test:
        test.status = 'Failed'
        test.result = 'Error'
        db.session.commit()
        return jsonify({"id": test.id, "status": test.status})
    return jsonify({"error": "Test not found"}), 404

# --- Reports ---
@app.route('/api/reports/aggregate', methods=['GET'])
def get_aggregate_reports():
    return jsonify({
        "avgTokenUsage": 1250,
        "successRate": 85,
        "speedScore": 92,
        "stability": 98
    })

@app.route('/api/reports/<test_id>', methods=['GET'])
def get_report_detail(test_id):
    # Mock report
    return jsonify({
        "testId": test_id,
        "metrics": {
            "tokenUsage": 1500,
            "successRate": 100,
            "speedScore": 95,
            "stability": 100
        },
        "dimensions": {
            "demandUnderstanding": 9,
            "resultExpectation": 10,
            "executionSpeed": 8,
            "stability": 10,
            "modelAdaptability": 9,
            "cliAdaptability": 8,
            "costEfficiency": 7
        },
        "comparison": [
            {"modelName": "GPT-4 (With Skills)", "score": 95},
            {"modelName": "GPT-4 (Baseline)", "score": 70}
        ]
    })

# --- Model Config ---
@app.route('/api/config/models', methods=['GET'])
def get_model_config():
    config = ModelConfig.query.filter_by(key='default').first()
    if config:
        return jsonify(config.value)
    return jsonify({})

@app.route('/api/config/models/keys', methods=['PUT'])
def update_model_keys():
    data = request.json
    config = ModelConfig.query.filter_by(key='default').first()
    if config:
        # Deep update dictionary
        current_val = dict(config.value)
        current_val['apiKeys'].update(data)
        config.value = current_val
        # Force update because SQLAlchemy doesn't track JSON mutation deeply by default
        from sqlalchemy.orm.attributes import flag_modified
        flag_modified(config, "value")
        
        db.session.commit()
        return jsonify(config.value)
    return jsonify({"error": "Config not found"}), 404

@app.route('/api/config/models/custom', methods=['PUT'])
def update_custom_model():
    data = request.json
    config = ModelConfig.query.filter_by(key='default').first()
    if config:
        current_val = dict(config.value)
        current_val.update(data)
        config.value = current_val
        from sqlalchemy.orm.attributes import flag_modified
        flag_modified(config, "value")
        
        db.session.commit()
        return jsonify(config.value)
    return jsonify({"error": "Config not found"}), 404

if __name__ == '__main__':
    # Initialize DB
    init_db()
    app.run(debug=True, port=5000)
