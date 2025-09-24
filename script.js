
        const featuredImages = [
            {
                id: 1,
                src: "assets/principal1.jpg",
                title: "Tres patas y mil abrazos",
                description: "Resiliencia en silencio, dignidad en cada huella",
                featured: true
            },
            {
                id: 2,
                src: "assets/principal2.jpg",
                title: "Brillo en abandono",
                description: "La vida no es adorno: tambien merece cuidado",
                featured: true
            },
            {
                id: 3,
                src: "assets/principal3.jpg",
                title: "Huerfano en el campus",
                description: "Sin dueño, pero con un lugar en la memoria del campus",
                featured: true
            },
            {
                id: 4,
                src: "assets/principal4.jpg",
                title: "Habitante ambiguo",
                description: "El silencio tambien es un campo de libertad",
                featured: true
            }
        ];

                const galleryImages = [
            {
                id: 5,
                src: "assets/extra1.jpg",
                title: "Vida Salvaje",
                featured: false
            },
            {
                id: 6,
                src: "assets/extra2.jpg",
                title: "Realidad de hogares",
                featured: false
            },
            {
                id: 7,
                src: "assets/extra3.jpg",
                title: "La mirada lo dice todo",
                featured: false
            },
            {
                id: 8,
                src: "assets/extra4.jpg",
                title: "Supervivencia",
                featured: false
            },
            {
                id: 9,
                src: "assets/extra5.jpg",
                title: "Descanso dondesea",
                featured: false
            },
            {
                id: 10,
                src: "assets/extra6.jpg",
                title: "Interacciones",
                featured: false
            }
        ];

        const allImages = [...featuredImages, ...galleryImages];

        const gallery = document.getElementById('gallery');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxTitle = document.getElementById('lightbox-title');

        const lightboxClose = document.getElementById('lightbox-close');

        function renderGallery() {
            gallery.innerHTML = '';
            
            allImages.forEach((image) => {
                const galleryItem = document.createElement('div');
                galleryItem.className = image.featured ? 'gallery-item featured' : 'gallery-item';
                
                const featuredBadge = image.featured ? '<span class="featured-badge">★ DESTACADA</span>' : '';
                const description = image.description ? `<p>${image.description}</p>` : '';
                const titleSection = image.featured ? `
                    <div class="info">
                        <h3>${image.title}</h3>
                        ${description}
                    </div>
                ` : '';
                
                galleryItem.innerHTML = `
                    ${featuredBadge}
                    <img src="${image.src}" alt="${image.title}">
                    ${titleSection}
                `;
                
                galleryItem.addEventListener('click', () => {
                    openLightbox(image);
                });
                
                gallery.appendChild(galleryItem);
            });
        }

        function openLightbox(image) {
            lightboxImg.src = image.src;
            lightboxTitle.textContent = image.title;

            const lightboxDescription = document.getElementById('lightbox-description');
            if (image.description) {
                if (!lightboxDescription) {
                    const descElement = document.createElement('p');
                    descElement.id = 'lightbox-description';
                    descElement.style.color = 'rgba(255,255,255,0.8)';
                    descElement.style.fontSize = '0.9rem';
                    descElement.style.marginTop = '5px';
                    document.querySelector('.lightbox-info').appendChild(descElement);
                }
                document.getElementById('lightbox-description').textContent = image.description;
                document.getElementById('lightbox-description').style.display = 'block';
            } else if (lightboxDescription) {
                lightboxDescription.style.display = 'none';
            }
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        lightboxClose.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });

        document.addEventListener('DOMContentLoaded', renderGallery);