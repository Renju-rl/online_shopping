
from fastapi import APIRouter, UploadFile, File, HTTPException
from ai_search.product_search import search_product
from PIL import Image
from io import BytesIO

router = APIRouter(
    prefix="/ai",
    tags=["AI Visual Search"]
)


@router.post("/visual-search")
async def visual_search(file: UploadFile = File(...)):

    if file.content_type not in [
        "image/jpeg",
        "image/png",
        "image/webp"
    ]:
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image"
        )

    try:
        image_data = await file.read()

        # Validate uploaded image
        image = Image.open(BytesIO(image_data)).convert("RGB")

        # Search similar products
        results = search_product(BytesIO(image_data))

        return {
            "message": "Visual search successful",
            "results": results
        }

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Image search failed: {str(e)}"
        )
