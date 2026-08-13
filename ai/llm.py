import torch
import os
from dotenv import load_dotenv

# Search for .env in current dir, parent dir, or backend dir
load_dotenv()
load_dotenv(os.path.join(os.path.dirname(__file__), '../.env'))
load_dotenv(os.path.join(os.path.dirname(__file__), '../backend/.env'))

_tokenizer = None
_model = None
_gemini_model = None

def get_gemini_model():
    global _gemini_model
    api_key = os.getenv("GOOGLE_API_KEY")
    if api_key and _gemini_model is None:
        import google.generativeai as genai
        genai.configure(api_key=api_key)
        _gemini_model = genai.GenerativeModel('gemini-1.5-flash')
    return _gemini_model

def get_llm():
    global _tokenizer, _model
    if _model is None:
        from transformers import AutoTokenizer, AutoModelForCausalLM
        model_name = "Qwen/Qwen2.5-0.5B-Instruct"
        _tokenizer = AutoTokenizer.from_pretrained(model_name)
        _model = AutoModelForCausalLM.from_pretrained(
            model_name,
            torch_dtype="auto",
            device_map="auto"
        )
    return _tokenizer, _model

def generate_response(prompt, max_new_tokens=256):
    # Try Gemini first if key exists
    gemini = get_gemini_model()
    if gemini:
        try:
            response = gemini.generate_content(prompt)
            return response.text
        except Exception as e:
            print(f"Gemini API failed, falling back to local: {e}")

    # Fallback to local model
    tokenizer, model = get_llm()
    messages = [
        {"role": "system", "content": "You are PraxiaOne, an AI wellness assistant."},
        {"role": "user", "content": prompt}
    ]
    text = tokenizer.apply_chat_template(
        messages,
        tokenize=False,
        add_generation_prompt=True
    )
    model_inputs = tokenizer([text], return_tensors="pt").to(model.device)

    generated_ids = model.generate(
        **model_inputs,
        max_new_tokens=max_new_tokens
    )
    generated_ids = [
        output_ids[len(input_ids):] for input_ids, output_ids in zip(model_inputs.input_ids, generated_ids)
    ]

    response = tokenizer.batch_decode(generated_ids, skip_special_tokens=True)[0]
    return response

