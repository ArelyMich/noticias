
        const API_KEY = '4ea81364ae104c4b92e99f8c9fa9a3b9'; 
        let currentCategory = 'general';
        let page = 1;
        let isLoading = false;

        const grid = document.getElementById('news-grid');
        const loader = document.getElementById('loader');

        // CARGA DINÁMICA DESDE API 
        async function fetchNews(isNewCategory = false) {
            if (isLoading) return;
            isLoading = true;
            if (isNewCategory) {
                grid.innerHTML = '';
                page = 1;
            }

            try {
                // Endpoint real de NewsAPI
                const url = `https://newsapi.org/v2/top-headlines?country=us&category=${currentCategory}&pageSize=9&page=${page}&apiKey=${API_KEY}`;
                const response = await fetch(url);
                const data = await response.json();

                if (data.articles) {
                    renderArticles(data.articles);
                    page++;
                }
            } catch (error) {
                console.error("Error en API:", error);
                // Fallback: Si la API falla o no hay Key, podrías cargar datos simulados aquí.
            } finally {
                isLoading = false;
            }
        }

        // MANIPULACIÓN DEL DOM (Crear objetos)
        function renderArticles(articles) {
            const favs = JSON.parse(localStorage.getItem('user_favs')) || [];

            articles.forEach((art, index) => {
                if(!art.title || art.title === "[Removed]") return;

                const isFav = favs.includes(art.url); // Usamos URL como ID único
                const card = document.createElement('div');
                card.className = "news-card bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col";
                card.dataset.url = art.url;

                card.innerHTML = `
                    <img src="${art.urlToImage || 'https://via.placeholder.com/400x200'}" class="w-full h-48 object-cover">
                    <div class="p-5 flex-grow">
                        <div class="flex justify-between items-start mb-2">
                            <span class="text-[10px] font-bold uppercase tracking-widest text-indigo-500 bg-indigo-50 px-2 py-1 rounded">${art.source.name}</span>
                        </div>
                        <h2 class="font-bold text-slate-800 leading-snug line-clamp-2 mb-2">${art.title}</h2>
                        <p class="text-slate-500 text-xs line-clamp-3">${art.description || 'Sin descripción disponible.'}</p>
                    </div>
                    <div class="p-4 bg-slate-50 flex justify-between items-center border-t border-slate-100">
                        <button onclick="toggleFavorite('${art.url}')" class="fav-btn group">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 transition-colors ${isFav ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300 group-hover:text-slate-400'}" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                        </button>
                        <div class="flex gap-3">
                             <a href="${art.url}" target="_blank" class="text-xs font-bold text-indigo-600 hover:underline">LEER</a>
                             <button onclick="removeArticle('${art.url}')" class="text-xs font-bold text-rose-400 hover:text-rose-600">BORRAR</button>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        //EVENTOS PERSONALIZADOS Y LOCALSTORAGE
        window.toggleFavorite = (url) => {
            let favs = JSON.parse(localStorage.getItem('user_favs')) || [];
            const isAdding = !favs.includes(url);

            if (isAdding) favs.push(url);
            else favs = favs.filter(f => f !== url);

            localStorage.setItem('user_favs', JSON.stringify(favs));

            // Disparar Evento Personalizado
            const event = new CustomEvent('favChange', { detail: { url, isAdding } });
            document.dispatchEvent(event);

            // Actualización visual directa
            const icon = document.querySelector(`[data-url="${url}"] svg`);
            icon.classList.toggle('fill-yellow-400');
            icon.classList.toggle('text-yellow-400');
            icon.classList.toggle('text-slate-300');
        };

        // ELIMINACIÓN CON ANIMACIÓN
        window.removeArticle = (url) => {
            const card = document.querySelector(`[data-url="${url}"]`);
            card.classList.add('removing');
            card.addEventListener('animationend', () => card.remove());
        };

        // FILTROS
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.className = "filter-btn px-4 py-2 rounded-lg text-slate-600 hover:bg-white/50 transition font-medium";
                });
                e.target.className = "filter-btn px-4 py-2 rounded-lg bg-white shadow-sm text-indigo-600 font-bold transition";
                
                currentCategory = e.target.dataset.category;
                fetchNews(true);
            });
        });

        // SCROLL INFINITO (Intersection Observer)
        const scrollObserver = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && !isLoading) fetchNews();
        }, { threshold: 0.1 });
        scrollObserver.observe(loader);

        // MUTATION OBSERVER
        const domObserver = new MutationObserver(() => {
            console.log("DOM detectó un cambio en el tablero de noticias.");
        });
        domObserver.observe(grid, { childList: true });

        // Carga inicial
        fetchNews();
    