import os
import sys

# Add the project root to sys.path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../')))

from ai.llm import generate_response

if __name__ == "__main__":
    try:
        print("Testing LLM Load...")
        res = generate_response("Hello, are you working?")
        print(f"Response: {res}")
    except Exception as e:
        print(f"LLM Test Failed: {e}")
        import traceback
        traceback.print_exc()
