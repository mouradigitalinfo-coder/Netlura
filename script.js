// Theme toggle: light / dark with persistence
(function () {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const STORAGE_KEY = 'theme';

    function applyTheme(theme) {
        if (theme === 'light') {
            document.documentElement.classList.add('light');
            toggle.textContent = '🌞';
            toggle.setAttribute('aria-pressed', 'true');
        } else {
            document.documentElement.classList.remove('light');
            toggle.textContent = '🌙';
            toggle.setAttribute('aria-pressed', 'false');
        }
    }

    // Initialize theme: saved preference -> system preference -> default dark
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
        applyTheme(saved);
    } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }

    // Toggle on click
    toggle.addEventListener('click', function () {
        const current = document.documentElement.classList.contains('light') ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next);
        localStorage.setItem(STORAGE_KEY, next);
    });
})();

// Salvar perfil ativo e redirecionar para catálogo
(function () {
    const profileButtons = document.querySelectorAll('.profile');
    if (!profileButtons || profileButtons.length === 0) return;

    profileButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const li = btn.closest('li');
            if (!li) return;

            const img = li.querySelector('img');
            const nameEl = li.querySelector('p');
            const nome = nameEl ? nameEl.textContent.trim() : '';
            const rawSrc = img ? img.getAttribute('src') : '';

            // Armazenar apenas o nome do arquivo da imagem para facilitar uso em outra pasta
            let imagemParaSalvar = '';
            if (rawSrc) {
                const isExternal = /^(https?:)?\/\//.test(rawSrc) || rawSrc.startsWith('data:') || rawSrc.startsWith('blob:');
                imagemParaSalvar = isExternal ? rawSrc : rawSrc.split('/').pop();
            }

            try {
                localStorage.setItem('perfilAtivoNome', nome);
                localStorage.setItem('perfilAtivoImagem', imagemParaSalvar);
            } catch (err) {
                console.error('Erro ao salvar perfil no localStorage', err);
            }

            // Redireciona para a página do catálogo
            window.location.href = 'catalogo/catalogo.html';
        });
    });
})();
