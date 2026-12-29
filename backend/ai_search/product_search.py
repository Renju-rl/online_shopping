# This code uses the CLIP AI model to understand the content of product images and convert each image into numerical 
# representations called embeddings.
# It processes 50 product images, generates embeddings and stores them in a FAISS index, which helps find visually similar products quickly.
# In simple words, it prepares your product images for an AI-powered visual product search.
import os
import torch
import faiss
import numpy as np
import json

from io import BytesIO
from PIL import Image
from transformers import CLIPProcessor, CLIPModel


CATEGORY_PROMPTS = {
    "Mobile": "A smartphone or mobile phone",
    "Laptop": "A laptop computer",
    "Headphones": "Headphones or a headset",
    "Earbuds": "Wireless earbuds",
    "Smartwatch": "A smartwatch",
    "Shoes": "Shoes or sneakers",
    "Camera": "A digital camera",
    "Television": "A television",
    "Accessories": "Electronic accessories",
    "Storage": "A storage device such as a hard drive or USB drive",
    "Home Appliances": "A home appliance",
    "Watches": "A wristwatch",
    "Bags": "A handbag or backpack",
    "Speakers": "A speaker",
    "Unsupported": "Clothing such as a T-shirt, shirt or jeans"
}

CATEGORY_PRODUCTS = {
    "Mobile": [1, 2, 3, 4, 5],
    "Laptop": [6, 7, 8, 9, 10],
    "Headphones": [11, 12, 13],
    "Earbuds": [14, 15],
    "Smartwatch": [16, 17, 18, 19, 20],
    "Shoes": [21, 22, 23, 24, 25],
    "Camera": [26, 27, 28, 29, 30],
    "Television": [31, 32, 33, 34, 35],
    "Accessories": [36, 37],
    "Storage": [38, 39, 40],
    "Home Appliances": [41, 42, 43, 44, 45],
    "Watches": [46, 47],
    "Bags": [48, 49],
    "Speakers": [50]
}

# Find the existing product images
BASE_DIR = os.path.dirname(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
)

IMAGE_DIR = os.path.join(
    BASE_DIR,
    "client",
    "src",
    "Componenets",
    "Assets"
)

INDEX_PATH = os.path.join(
    os.path.dirname(__file__),
    "product_index.faiss"
)

IDS_PATH = os.path.join(
    os.path.dirname(__file__),
    "product_ids.json"
)

# Load pretrained CLIP model
MODEL_NAME = "openai/clip-vit-base-patch32"

device = "cuda" if torch.cuda.is_available() else "cpu"

model = CLIPModel.from_pretrained(MODEL_NAME).to(device)

processor = CLIPProcessor.from_pretrained(MODEL_NAME)

model.eval()


# Store product embeddings and IDs
product_embeddings = []
product_ids = []


def generate_embeddings():

    global product_embeddings, product_ids

    product_embeddings = []
    product_ids = []

    for product_id in range(1, 51):

        image_path = os.path.join(
            IMAGE_DIR,
            f"product{product_id}.png"
        )

        if not os.path.exists(image_path):
            print("Image not found:", image_path)
            continue

        image = Image.open(image_path).convert("RGB")

        inputs = processor(
            images=image,
            return_tensors="pt"
        ).to(device)

        with torch.no_grad():

            image_features = model.get_image_features(**inputs)

            if hasattr(image_features, "pooler_output"):
                image_features = image_features.pooler_output

            image_features = image_features / image_features.norm(
                dim=-1,
                keepdim=True
            )

        embedding = image_features.cpu().numpy().astype("float32")

        product_embeddings.append(embedding[0])

        product_ids.append(product_id)

        print("Processed:", f"product{product_id}.png")

    if not product_embeddings:
        raise ValueError("No product images were found.")

    embeddings_array = np.array(
        product_embeddings,
        dtype="float32"
    )

    # Create FAISS index
    dimension = embeddings_array.shape[1]

    index = faiss.IndexFlatIP(dimension)

    index.add(embeddings_array)

    # Save FAISS index
    faiss.write_index(index, INDEX_PATH)

    # Save corresponding product IDs
    with open(IDS_PATH, "w") as file:
        json.dump(product_ids, file)

    print("Product embeddings created successfully!")
    print("FAISS index saved successfully!")

    return index

def load_product_index():

    if not os.path.exists(INDEX_PATH):
        raise FileNotFoundError(
            "FAISS index not found. Generate embeddings first."
        )

    index = faiss.read_index(INDEX_PATH)

    with open(IDS_PATH, "r") as file:
        ids = json.load(file)

    print("FAISS index loaded successfully!")

    return index, ids


def search_product(uploaded_image, top_k=5):

    index, product_ids = load_product_index()

    # Read uploaded image
    image = Image.open(uploaded_image).convert("RGB")

    # Generate image embedding
    inputs = processor(
        images=image,
        return_tensors="pt"
    ).to(device)

    with torch.no_grad():

        image_features = model.get_image_features(**inputs)

        if hasattr(image_features, "pooler_output"):
            image_features = image_features.pooler_output

        image_features = image_features / image_features.norm(
            dim=-1,
            keepdim=True
        )

        # Get supported and unsupported category prompts
        categories = list(CATEGORY_PROMPTS.keys())

        prompts = [
            f"A product photo of {CATEGORY_PROMPTS[category]}"
            for category in categories
        ]

        text_inputs = processor(
            text=prompts,
            return_tensors="pt",
            padding=True
        ).to(device)

        text_features = model.get_text_features(**text_inputs)

        if hasattr(text_features, "pooler_output"):
            text_features = text_features.pooler_output

        text_features = text_features / text_features.norm(
            dim=-1,
            keepdim=True
        )

        # Compare uploaded image with category descriptions
        category_scores = image_features @ text_features.T

        # Display top three predictions for testing
        top_scores, top_indices = torch.topk(
            category_scores[0],
            k=3
        )

        print("Top category predictions:")

        for score, idx in zip(top_scores, top_indices):
            print(
                categories[idx.item()],
                round(score.item(), 4)
            )

        # Find best category
        category_index = category_scores.argmax(dim=-1).item()

        detected_category = categories[category_index]

    print("Detected category:", detected_category)

    # Reject unsupported products
    if detected_category == "Unsupported":
        print("No matching products found.")
        return []

    # Get product IDs for detected category
    allowed_ids = CATEGORY_PRODUCTS[detected_category]

    # Search using FAISS
    query_embedding = (
        image_features.cpu().numpy().astype("float32")
    )

    scores, indices = index.search(
        query_embedding,
        index.ntotal
    )

    results = []

    for score, idx in zip(scores[0], indices[0]):

        if idx == -1:
            continue

        product_id = product_ids[idx]

        if product_id in allowed_ids:

            results.append({
                "product_id": product_id,
                "category": detected_category,
                "similarity": round(float(score), 4)
            })

        if len(results) >= top_k:
            break

    return results




# def search_product(uploaded_image, top_k=5):

#     index, product_ids = load_product_index()

#     # Read uploaded image
#     image = Image.open(uploaded_image).convert("RGB")

#     # Generate image embedding
#     inputs = processor(
#         images=image,
#         return_tensors="pt"
#     ).to(device)

#     with torch.no_grad():

#         image_features = model.get_image_features(**inputs)

#         if hasattr(image_features, "pooler_output"):
#             image_features = image_features.pooler_output

#         image_features = image_features / image_features.norm(
#             dim=-1,
#             keepdim=True
#         )

#         # Detect product category using CLIP
#         categories = list(CATEGORY_PRODUCTS.keys())

#         prompts = [
#             f"A product photo of {category}"
#             for category in categories
#         ]

#         text_inputs = processor(
#             text=prompts,
#             return_tensors="pt",
#             padding=True
#         ).to(device)

#         text_features = model.get_text_features(**text_inputs)

#         if hasattr(text_features, "pooler_output"):
#             text_features = text_features.pooler_output

#         text_features = text_features / text_features.norm(
#             dim=-1,
#             keepdim=True
#         )

#         # Find the most likely category
#         category_scores = image_features @ text_features.T

#         category_index = category_scores.argmax(dim=-1).item()

#         detected_category = categories[category_index]

#     print("Detected category:", detected_category)

#     # Get IDs belonging to the detected category
#     allowed_ids = CATEGORY_PRODUCTS[detected_category]

#     # Search all products using FAISS
#     query_embedding = (
#         image_features.cpu().numpy().astype("float32")
#     )

#     scores, indices = index.search(
#         query_embedding,
#         index.ntotal
#     )

#     results = []

#     # Keep only products from the detected category
#     for score, idx in zip(scores[0], indices[0]):

#         if idx == -1:
#             continue

#         product_id = product_ids[idx]

#         if product_id in allowed_ids:

#             results.append({
#                 "product_id": product_id,
#                 "category": detected_category,
#                 "similarity": round(float(score), 4)
#             })

#         if len(results) >= top_k:
#             break

#     return results