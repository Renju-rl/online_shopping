from ai_search.product_search import search_product

results = search_product(
    "../client/src/Componenets/Assets/product1.png"
)

print("Similar products:")

for product in results:
    print(product)