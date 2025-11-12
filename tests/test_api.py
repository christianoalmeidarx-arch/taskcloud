
import json
import os
import tempfile
import pytest

from app import app, db, Task

@pytest.fixture
def client():
    # Use a temporary SQLite DB for tests
    db_fd, db_path = tempfile.mkstemp()
    os.close(db_fd)
    app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{db_path}"
    app.config["TESTING"] = True
    with app.app_context():
        db.drop_all()
        db.create_all()
    client = app.test_client()
    yield client
    os.remove(db_path)

def test_create_and_list_tasks(client):
    # Create
    r = client.post("/api/tasks", json={"title": "Estudar", "description": "POO"})
    assert r.status_code == 201
    data = r.get_json()
    assert data["title"] == "Estudar"
    # List
    r = client.get("/api/tasks")
    assert r.status_code == 200
    data = r.get_json()
    assert len(data) == 1

def test_complete_task(client):
    r = client.post("/api/tasks", json={"title": "Ler docs"})
    tid = r.get_json()["id"]
    r = client.put(f"/api/tasks/{tid}", json={"completed": True})
    assert r.status_code == 200
    data = r.get_json()
    assert data["completed"] is True

def test_delete_task(client):
    r = client.post("/api/tasks", json={"title": "Apagar"})
    tid = r.get_json()["id"]
    r = client.delete(f"/api/tasks/{tid}")
    assert r.status_code == 204
    r = client.get("/api/tasks")
    assert r.get_json() == []
