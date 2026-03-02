import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Locate the start of the product grid in creams section
start_target = '<section id="creams" class="products-section bg-alt animate-on-scroll">'
end_target = '</section>'

start_idx = html.find(start_target)
if start_idx != -1:
    end_idx = html.find(end_target, start_idx) + len(end_target)
    
    new_html_content = '''<section id="creams" class="products-section bg-alt animate-on-scroll">
            <div class="section-header">
                <h2>Beauty Creams</h2>
                <div class="divider"></div>
            </div>

            <div class="product-grid">
                <!-- Cream 1 -->
                <div class="product-card">
                    <div class="product-image-container">
                        <img src="images/ultima_gold.jpg"
                            alt="Ultima Gold Beauty Cream" class="product-image">
                        <div class="product-overlay">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">Beauty Creams</span>
                        <h3 class="product-name">Ultima Gold Beauty Cream</h3>
                        <p class="product-price">Rs. 300</p>
                    </div>
                </div>

                <!-- Cream 2 -->
                <div class="product-card">
                    <div class="product-image-container">
                        <img src="images/hamme_naturals.jpg"
                            alt="Hamme Naturals Beauty Cream" class="product-image">
                        <div class="product-overlay">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">Beauty Creams</span>
                        <h3 class="product-name">Hamme Naturals Beauty Cream</h3>
                        <p class="product-price">Rs. 300</p>
                    </div>
                </div>

                <!-- Cream 3 -->
                <div class="product-card">
                    <div class="product-image-container">
                        <img src="images/golden_pearl.jpg"
                            alt="Golden Pearl Beauty Cream" class="product-image">
                        <div class="product-overlay">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">Beauty Creams</span>
                        <h3 class="product-name">Golden Pearl Beauty Cream</h3>
                        <p class="product-price">Rs. 300</p>
                    </div>
                </div>
            </div>
        </section>'''

    final_html = html[:start_idx] + new_html_content + html[end_idx:]
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(final_html)
    print("Successfully replaced!")
else:
    print("Could not find section.")

