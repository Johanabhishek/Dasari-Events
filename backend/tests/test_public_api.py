"""Public API regression checks for inquiry intake and status persistence."""
import os
import requests
BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
def test_api_root():
    response = requests.get(f"{BASE_URL}/api/", timeout=15)
    assert response.status_code == 200
    assert response.json()["message"] == "Dasari Events API"
def test_inquiry_validation_and_success():
    invalid = requests.post(f"{BASE_URL}/api/inquiries", json={"name": "x"}, timeout=15)
    assert invalid.status_code == 422
    response = requests.post(
        f"{BASE_URL}/api/inquiries",
        json={
            "name": "TEST_API Inquiry",
            "email": "test_api@example.com",
            "event_type": "Wedding",
            "event_date": "June 2026",
            "message": "TEST_API inquiry for regression coverage.",
        },
        timeout=15,
    )
    assert response.status_code == 200
    assert response.json() == {"success": True, "message": "Your inquiry has been received."}
def test_status_create_and_list():
    created = requests.post(
        f"{BASE_URL}/api/status", json={"client_name": "TEST_API status"}, timeout=15
    )
    assert created.status_code == 200
    body = created.json()
    assert isinstance(body["id"], str)
    assert body["client_name"] == "TEST_API status"
    listed = requests.get(f"{BASE_URL}/api/status?limit=1", timeout=15)
    assert listed.status_code == 200
    assert listed.json()[0]["id"] == body["id"]