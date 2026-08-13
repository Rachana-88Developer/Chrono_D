from qdrant_client import QdrantClient
from qdrant_client.http import models

client = QdrantClient(host="localhost", port=6333)
COLLECTION = "praxiaone_insights"

def init_collection():
    try:
        client.get_collection(COLLECTION)
    except:
        client.create_collection(
            collection_name=COLLECTION,
            vectors_config=models.VectorParams(size=384, distance=models.Distance.COSINE),
        )

def upsert_insight(id, vector, payload):
    client.upsert(
        collection_name=COLLECTION,
        points=[
            models.PointStruct(id=id, vector=vector, payload=payload)
        ]
    )

def search_insights(vector, limit=5):
    return client.search(
        collection_name=COLLECTION,
        query_vector=vector,
        limit=limit
    )

def delete_insight(id):
    client.delete(
        collection_name=COLLECTION,
        points_selector=models.PointIdsList(
            points=[id]
        )
    )

def delete_user_type_insights(user_id, entry_type):
    """
    Clears all long-term memory entries for a specific user and category.
    Ensures that updated data doesn't leave 'ghost' records.
    """
    client.delete(
        collection_name=COLLECTION,
        points_selector=models.Filter(
            must=[
                models.FieldCondition(key="user_id", match=models.MatchValue(value=user_id)),
                models.FieldCondition(key="type", match=models.MatchValue(value=entry_type))
            ]
        )
    )
