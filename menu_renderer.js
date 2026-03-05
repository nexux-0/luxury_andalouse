

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('./data.json');
        const data = await response.json();
        
        renderMenu(data.menu);
        renderGallery(data.gallery);
        renderTestimonials(data.testimonials);
        
    } catch (error) {
        console.error("Failed to load data:", error);
    }
});

function renderMenu(menuData) {
    const categoriesContainer = document.getElementById('menu-categories');
    const menuContainer = document.getElementById('menu-container');
    
    let activeCategory = menuData[0].category;

    const buildCategories = () => {
        categoriesContainer.innerHTML = '';
        menuData.forEach(cat => {
            const btn = document.createElement('button');
            const isActive = cat.category === activeCategory;
            
            btn.className = `px-6 py-2 uppercase tracking-widest text-xs font-bold transition-all duration-300 border-b-2 ${
                isActive 
                ? 'border-luxury-gold text-luxury-burgundy' 
                : 'border-transparent text-gray-500 hover:text-luxury-brown'
            }`;
            btn.textContent = cat.category;
            btn.onclick = () => {
                activeCategory = cat.category;
                buildCategories();
                buildItems();
            };
            categoriesContainer.appendChild(btn);
        });
    };

    const buildItems = () => {
        const categoryData = menuData.find(c => c.category === activeCategory);
        if (!categoryData) return;


        gsap.to(menuContainer, { opacity: 0, duration: 0.2, onComplete: () => {
            menuContainer.innerHTML = '';
            
            categoryData.items.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'menu-item-card relative pb-4 pl-4 border-l border-luxury-gold/30 cursor-pointer';
                
                itemDiv.innerHTML = `
                    <div class="flex justify-between items-baseline mb-2">
                        <h4 class="text-xl font-serif text-luxury-brown font-bold">${item.name}</h4>
                        <span class="text-luxury-gold font-bold ml-4 whitespace-nowrap">${item.price}</span>
                    </div>
                    <p class="text-gray-500 text-sm font-light pr-8">${item.description}</p>
                `;
                menuContainer.appendChild(itemDiv);
            });
            

            gsap.to(menuContainer, { opacity: 1, duration: 0.4 });
        }});
    };

    buildCategories();
    buildItems();
}

function renderGallery(galleryData) {
    const container = document.getElementById('gallery-container');
    
    galleryData.forEach((url, index) => {
        const div = document.createElement('div');
        div.className = 'group relative aspect-square overflow-hidden cursor-pointer';
        
        div.innerHTML = `
            <img src="${url}" alt="Gallery Image ${index + 1}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
            <div class="absolute inset-0 bg-luxury-burgundy/0 group-hover:bg-luxury-burgundy/40 transition-colors duration-300 flex items-center justify-center">
                <i data-lucide="zoom-in" class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></i>
            </div>
        `;
        container.appendChild(div);
    });
    

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function renderTestimonials(testData) {
    const container = document.getElementById('testimonial-container');
    let currentIndex = 0;

    const showTestimonial = (index) => {
        const item = testData[index];
        
        gsap.to(container, { opacity: 0, duration: 0.3, onComplete: () => {
            container.innerHTML = `
                <p class="text-xl md:text-2xl font-serif text-gray-700 leading-relaxed mb-6 italic">"${item.text}"</p>
                <p class="text-luxury-copper uppercase tracking-widest text-sm font-bold">— ${item.author}</p>
                
                <div class="flex justify-center gap-2 mt-8">
                    ${testData.map((_, i) => `
                        <button class="w-2 h-2 rounded-full transition-colors duration-300 ${i === index ? 'bg-luxury-gold' : 'bg-gray-300'}" data-index="${i}"></button>
                    `).join('')}
                </div>
            `;
            
            const dots = container.querySelectorAll('button');
            dots.forEach(dot => {
                dot.addEventListener('click', (e) => {
                    currentIndex = parseInt(e.target.dataset.index);
                    showTestimonial(currentIndex);
                });
            });

            gsap.to(container, { opacity: 1, duration: 0.5 });
        }});
    };

    showTestimonial(currentIndex);


    setInterval(() => {
        currentIndex = (currentIndex + 1) % testData.length;
        showTestimonial(currentIndex);
    }, 6000);
}
