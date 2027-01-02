from fastapi import FastAPI
from database import Base , engine
from fastapi.middleware.cors import CORSMiddleware
from router import auth_router, shop_router
from ai_search.visual_search_router import router as visual_search_router

Base.metadata.create_all(bind= engine)

app =FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:3000'],
    allow_credentials= True,
    allow_methods= ['*'],
    allow_headers=['*'],
)
# prefix means adding a common starting path to all the API routes inside a router
app.include_router(auth_router.router,prefix="/api")
app.include_router(shop_router.router,prefix="/api")
app.include_router(visual_search_router)

@app.get("/")
def root():
    return {"message": "API is running"}