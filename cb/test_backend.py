import requests
import json

def test_chat():
    url = "http://localhost:8000/chat"
    payload = {"message": "what is hatha yoga?"}
    
    print(f"Sending request to {url}...")
    try:
        with requests.post(url, json=payload, stream=True) as r:
            r.raise_for_status()
            print("Response received. Streaming content:")
            for chunk in r.iter_content(chunk_size=1024):
                if chunk:
                    print(chunk.decode(), end="", flush=True)
            print("\nStreaming finished.")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_chat()
