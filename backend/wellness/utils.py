import os
from pypdf import PdfReader
from docx import Document
from ai.embeddings import embed
from ai.vector_store import upsert_insight, init_collection

def extract_text_from_pdf(file_path):
    try:
        reader = PdfReader(file_path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        print(f"Error reading PDF: {e}")
        return ""

def extract_text_from_docx(file_path):
    try:
        doc = Document(file_path)
        return "\n".join([para.text for para in doc.paragraphs])
    except Exception as e:
        print(f"Error reading DOCX: {e}")
        return ""

def process_document_to_qdrant(doc_instance):
    try:
        if not hasattr(doc_instance.file, 'path'):
            print(f"Document instance {doc_instance.id} has no file path.")
            return

        file_path = doc_instance.file.path
        ext = os.path.splitext(file_path)[1].lower()
        text = ""

        print(f"Processing document: {file_path} (Type: {ext})")

        if ext == '.pdf':
            text = extract_text_from_pdf(file_path)
        elif ext in ['.docx', '.doc']:
            text = extract_text_from_docx(file_path)
        else:
            print(f"Extension {ext} not supported for AI text extraction yet.")
            return

        if not text.strip():
            print("No text extracted from document.")
            return

        # Initialize collection if not exists
        init_collection()

        # Create embedding
        vector = embed(text[:1000]) # Limit to first 1000 chars for demo

        # Upsert to Qdrant
        payload = {
            "user_id": doc_instance.user.id,
            "username": doc_instance.user.username,
            "doc_id": doc_instance.id,
            "doc_type": doc_instance.doc_type,
            "text": text[:500], # Store snippet in payload
            "filename": doc_instance.file.name
        }
        
        # Use doc id as part of qdrant id
        qdrant_id = doc_instance.id 
        upsert_insight(qdrant_id, vector, payload)
        print(f"Successfully vectorized and stored document {doc_instance.id}")
        
    except Exception as e:
        print(f"FATAL error in process_document_to_qdrant: {e}")
