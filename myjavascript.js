const GAME_CATALOG = [
    { file: "AnalogComputer.html", title: "Tennis for Two", year: 1958, genre: "Sports", platform: "Analog computer", developer: "William Higinbotham", videoStart: 116 },
    { file: "PongSite.html", title: "Pong", year: 1972, genre: "Sports", platform: "Arcade", developer: "Atari", videoStart: 207 },
    { file: "SpaceInvaders.html", title: "Space Invaders", year: 1978, genre: "Shooter", platform: "Arcade, Atari, MSX", developer: "Taito", videoStart: 282 },
    { file: "DonkeyKong.html", title: "Donkey Kong", year: 1981, genre: "Platformer", platform: "Arcade, NES", developer: "Nintendo", videoStart: 621 },
    { file: "SuperMario.html", title: "Super Mario Bros.", year: 1985, genre: "Platformer", platform: "NES", developer: "Nintendo", videoStart: 943 },
    { file: "SuperMario3.html", title: "Super Mario Bros. 3", year: 1988, genre: "Platformer", platform: "NES", developer: "Nintendo" },
    { file: "Sonic.html", title: "Sonic the Hedgehog", year: 1991, genre: "Platformer", platform: "Sega Genesis", developer: "Sega", videoStart: 1216 },
    { file: "VirtuaRacing.html", title: "Virtua Racing", year: 1992, genre: "Racing", platform: "Arcade, Mega Drive, Saturn", developer: "Sega" },
    { file: "VirtuaFighter.html", title: "Virtua Fighter", year: 1993, genre: "Fighting", platform: "Arcade, Saturn, 32X", developer: "Sega AM2", videoStart: 1466 },
    { file: "Doom.html", title: "DOOM", year: 1993, genre: "First-person shooter", platform: "MS-DOS, PC", developer: "id Software", videoStart: 1421 },
    { file: "ChronoTrigger.html", title: "Chrono Trigger", year: 1995, genre: "Role-playing", platform: "SNES, PlayStation, Nintendo DS", developer: "Square" },
    { file: "FF7.html", title: "Final Fantasy VII", year: 1997, genre: "Role-playing", platform: "PlayStation", developer: "Square" },
    { file: "OcarinaOfTime.html", title: "The Legend of Zelda: Ocarina of Time", year: 1998, genre: "Action-adventure", platform: "Nintendo 64", developer: "Nintendo" },
    { file: "silenthill.html", title: "Silent Hill", year: 1999, genre: "Survival horror", platform: "PlayStation", developer: "Konami" },
    { file: "Halo.html", title: "Halo: Combat Evolved", year: 2001, genre: "First-person shooter", platform: "Xbox, PC", developer: "Bungie", videoStart: 2206 },
    { file: "KH.html", title: "Kingdom Hearts", year: 2002, genre: "Action role-playing", platform: "PlayStation 2", developer: "Square" },
    { file: "castlevania.html", title: "Castlevania: Aria of Sorrow", year: 2003, genre: "Action role-playing", platform: "Game Boy Advance", developer: "Konami" },
    { file: "Tekken5.html", title: "Tekken 5", year: 2005, genre: "Fighting", platform: "Arcade, PlayStation 2", developer: "Namco" },
    { file: "wiisports.html", title: "Wii Sports", year: 2006, genre: "Sports", platform: "Wii", developer: "Nintendo", videoStart: 2338 },
    { file: "twewy.html", title: "The World Ends with You", year: 2007, genre: "Action role-playing", platform: "Nintendo DS, Switch", developer: "Square Enix, Jupiter" },
    { file: "gta4.html", title: "Grand Theft Auto IV", year: 2008, genre: "Action-adventure", platform: "PlayStation 3, Xbox 360, PC", developer: "Rockstar North", videoStart: 2419 },
    { file: "KHbbs.html", title: "Kingdom Hearts Birth by Sleep", year: 2010, genre: "Action role-playing", platform: "PlayStation Portable", developer: "Square Enix" },
    { file: "gta5.html", title: "Grand Theft Auto V", year: 2013, genre: "Action-adventure", platform: "PlayStation, Xbox, PC", developer: "Rockstar North" },
    { file: "rdr2.html", title: "Red Dead Redemption 2", year: 2018, genre: "Action-adventure", platform: "PlayStation 4, Xbox One, PC", developer: "Rockstar Games", videoStart: 2820 },
    { file: "cbp.html", title: "Cyberpunk 2077", year: 2020, genre: "Action role-playing", platform: "PC, PlayStation, Xbox", developer: "CD Projekt Red" }
];

const CONSOLE_CATALOG = [
    { name: "Arcade cabinets", year: "1970s", maker: "Arcade manufacturers", note: "Arcade machines helped bring games such as Pong and Space Invaders to public spaces." },
    { name: "Nintendo Famicom / NES", year: "1983", maker: "Nintendo", note: "The 8-bit home console associated with games such as Donkey Kong and Super Mario Bros." },
    { name: "Sega Genesis / Mega Drive", year: "1988", maker: "Sega", note: "A 16-bit console era system strongly associated with Sonic the Hedgehog." },
    { name: "Super Nintendo (SNES)", year: "1990", maker: "Nintendo", note: "A 16-bit system that hosted games such as Chrono Trigger." },
    { name: "Sony PlayStation", year: "1994", maker: "Sony", note: "A CD-based console that helped make polygonal 3D games more common at home." },
    { name: "Nintendo 64", year: "1996", maker: "Nintendo", note: "A 64-bit console known for 3D games such as The Legend of Zelda: Ocarina of Time." },
    { name: "PlayStation 2", year: "2000", maker: "Sony", note: "A DVD-compatible console with backward compatibility for many PlayStation games." },
    { name: "Xbox", year: "2001", maker: "Microsoft", note: "Microsoft's first home console, launched in the same generation as PlayStation 2 and GameCube." },
    { name: "Nintendo GameCube", year: "2001", maker: "Nintendo", note: "Nintendo's first home console to use optical discs, with a proprietary disc format." },
    { name: "Game Boy Advance", year: "2001", maker: "Nintendo", note: "A 32-bit handheld with a full-color LCD screen." },
    { name: "Nintendo DS", year: "2004", maker: "Nintendo", note: "A handheld with two screens, including a touch-sensitive lower screen." },
    { name: "PlayStation Portable", year: "2004", maker: "Sony", note: "Sony's handheld system focused on portable games with console-like presentation." },
    { name: "Xbox 360", year: "2005", maker: "Microsoft", note: "An HD-era console with online services and digital game features." },
    { name: "PlayStation 3", year: "2006", maker: "Sony", note: "A console with Blu-ray support, HD output and PlayStation Network." },
    { name: "Nintendo Wii", year: "2006", maker: "Nintendo", note: "A system built around motion controls and games such as Wii Sports." },
    { name: "PlayStation 4 / Xbox One", year: "2013", maker: "Sony / Microsoft", note: "The eighth console generation brought stronger hardware and connected services." },
    { name: "PlayStation 5 / Xbox Series", year: "2020", maker: "Sony / Microsoft", note: "The current generation introduced faster storage and modern real-time graphics features." }
];

const STORAGE_KEYS = {
    recent: "graphicsSiteRecentGames",
    sound: "graphicsSiteSoundEnabled",
    quizScores: "graphicsSiteQuizScores"
};

function safeStorageGet(key, fallback = null) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
    } catch (error) {
        return fallback;
    }
}

function safeStorageSet(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
    }
}

function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function currentFileName() {
    return window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
}

function isArticlePage() {
    return document.body.classList.contains("article-page") && currentFileName().toLowerCase() !== "quiz.html";
}

function isInSitesFolder() {
    return window.location.pathname.toLowerCase().includes("/sites/");
}

function localGameHref(game) {
    return isInSitesFolder() ? game.file : `sites/${game.file}`;
}

function findCurrentGame() {
    const file = currentFileName().toLowerCase();
    return GAME_CATALOG.find((game) => game.file.toLowerCase() === file) || null;
}

function createModal(title, className = "") {
    const overlay = makeElement("div", `site-modal ${className}`.trim());
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-hidden", "true");
    overlay.setAttribute("aria-label", title);

    const panel = makeElement("div", "site-modal-panel");
    const headingRow = makeElement("div", "site-modal-heading");
    const heading = makeElement("h2", "", title);
    const close = makeElement("button", "site-modal-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    headingRow.append(heading, close);
    const content = makeElement("div", "site-modal-content");
    panel.append(headingRow, content);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    const closeModal = () => {
        overlay.classList.remove("is-open");
        overlay.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    };
    const openModal = () => {
        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        close.focus();
    };

    close.addEventListener("click", closeModal);
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) closeModal();
    });

    return { overlay, panel, content, close, open: openModal, closeModal };
}

function showToast(message) {
    let toast = document.querySelector(".site-toast");
    if (!toast) {
        toast = makeElement("div", "site-toast");
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

let soundEnabled = safeStorageGet(STORAGE_KEYS.sound, "false") === "true";
let audioContext = null;
function playSound(kind = "click") {
    if (!soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
        audioContext = audioContext || new AudioContextClass();
        if (audioContext.state === "suspended") audioContext.resume();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const now = audioContext.currentTime;
        const tone = kind === "correct" ? 660 : kind === "wrong" ? 180 : kind === "success" ? 880 : 420;
        oscillator.type = kind === "wrong" ? "triangle" : "square";
        oscillator.frequency.setValueAtTime(tone, now);
        oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, tone * 1.35), now + 0.075);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.14);
    } catch (error) {
    }
}

function enhanceHeader() {
    const header = document.querySelector(".header");
    if (!header || header.dataset.enhanced === "true") return;

    const originalLinks = Array.from(header.querySelectorAll("a"));
    header.replaceChildren();
    header.classList.add("site-header");
    header.setAttribute("role", "navigation");
    header.setAttribute("aria-label", "Main navigation");
    header.dataset.enhanced = "true";

    const links = makeElement("div", "site-nav-links");
    originalLinks.forEach((link) => links.appendChild(link));
    header.appendChild(links);

    const actions = makeElement("div", "site-nav-actions");
    const searchButton = makeElement("button", "site-nav-button", "⌕ Search");
    searchButton.type = "button";
    searchButton.addEventListener("click", openSiteSearch);

    const randomButton = makeElement("button", "site-nav-button", "↗ Random game");
    randomButton.type = "button";
    randomButton.addEventListener("click", openRandomGame);

    const soundButton = makeElement("button", "site-nav-button site-sound-toggle");
    soundButton.type = "button";
    soundButton.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        safeStorageSet(STORAGE_KEYS.sound, String(soundEnabled));
        updateSoundButton();
        if (soundEnabled) playSound("success");
        showToast(soundEnabled ? "Retro sounds enabled" : "Retro sounds muted");
    });

    const helpButton = makeElement("button", "site-nav-button", "? Shortcuts");
    helpButton.type = "button";
    helpButton.addEventListener("click", openShortcuts);

    actions.append(searchButton, randomButton, soundButton, helpButton);
    header.appendChild(actions);

    const menuButton = makeElement("button", "site-menu-toggle", "☰");
    menuButton.type = "button";
    menuButton.setAttribute("aria-label", "Toggle navigation menu");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.addEventListener("click", () => {
        const isOpen = header.classList.toggle("menu-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.textContent = isOpen ? "×" : "☰";
    });
    header.insertBefore(menuButton, links);

    updateSoundButton();
}

function updateSoundButton() {
    const button = document.querySelector(".site-sound-toggle");
    if (!button) return;
    button.textContent = soundEnabled ? "♫ Sound: On" : "♫ Sound: Off";
    button.setAttribute("aria-pressed", String(soundEnabled));
}

function makeSearchModal() {
    const modal = createModal("Search the website", "site-search-modal");
    const input = makeElement("input", "site-search-input");
    input.type = "search";
    input.placeholder = "Search games, years, platforms or developers...";
    input.setAttribute("aria-label", "Search games");
    const resultList = makeElement("div", "site-search-results");
    const hint = makeElement("p", "site-search-hint", "Try a game title, a decade, a platform or a developer.");
    modal.content.append(input, hint, resultList);

    function updateResults() {
        resultList.replaceChildren();
        const query = input.value.trim().toLowerCase();
        const matches = GAME_CATALOG.filter((game) => {
            const searchable = `${game.title} ${game.year} ${game.genre} ${game.platform} ${game.developer}`.toLowerCase();
            return !query || searchable.includes(query);
        }).slice(0, 12);

        if (!matches.length) {
            resultList.appendChild(makeElement("p", "site-empty-state", "No games found. Try another search."));
            return;
        }

        matches.forEach((game) => {
            const link = makeElement("a", "site-search-result");
            link.href = localGameHref(game);
            const title = makeElement("strong", "", game.title);
            const meta = makeElement("span", "", `${game.year} · ${game.genre} · ${game.platform}`);
            link.append(title, meta);
            resultList.appendChild(link);
        });
    }

    input.addEventListener("input", updateResults);
    updateResults();
    modal.openSearch = () => {
        modal.open();
        input.focus();
        input.select();
        updateResults();
    };
    return modal;
}

let siteSearchModal = null;
function openSiteSearch() {
    if (!siteSearchModal) siteSearchModal = makeSearchModal();
    siteSearchModal.openSearch();
}

function navigateToGame(game) {
    if (!game) return;
    if (currentFileName().toLowerCase() === game.file.toLowerCase()) {
        showToast(`You are already viewing ${game.title}.`);
        return;
    }
    const href = localGameHref(game);
    const transition = document.querySelector(".transition");
    if (transition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        transition.classList.add("is-active");
        window.setTimeout(() => window.location.assign(href), 260);
    } else {
        window.location.assign(href);
    }
}

function openRandomGame() {
    const game = GAME_CATALOG[Math.floor(Math.random() * GAME_CATALOG.length)];
    if (!game) return;
    navigateToGame(game);
}

function openShortcuts() {
    let modal = document.querySelector(".shortcuts-modal");
    if (!modal) {
        const shell = createModal("Keyboard shortcuts", "shortcuts-modal");
        const table = makeElement("div", "shortcut-list");
        const shortcuts = [
            ["/", "Open website search"],
            ["H", "Go to the homepage"],
            ["Q", "Open the quiz"],
            ["T", "Back to the top"],
            ["[ / ]", "Previous / next game (game pages)"],
            ["Esc", "Close an open popup"],
            ["↑ ↑ ↓ ↓ ← → ← → B A", "Unlock the retro easter egg"]
        ];
        shortcuts.forEach(([key, description]) => {
            const row = makeElement("div", "shortcut-row");
            row.append(makeElement("kbd", "", key), makeElement("span", "", description));
            table.appendChild(row);
        });
        shell.content.appendChild(table);
        modal = shell.overlay;
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

function enhanceResponsiveNavigation() {
    const header = document.querySelector(".header");
    if (!header) return;
    enhanceHeader();
}

function createScrollControls() {
    if (!document.querySelector(".scroll-progress")) {
        const progress = makeElement("div", "scroll-progress");
        progress.setAttribute("role", "progressbar");
        progress.setAttribute("aria-label", "Page reading progress");
        progress.setAttribute("aria-valuemin", "0");
        progress.setAttribute("aria-valuemax", "100");
        progress.setAttribute("aria-valuenow", "0");
        const fill = makeElement("span", "scroll-progress-fill");
        progress.appendChild(fill);
        document.body.appendChild(progress);
    }

    if (!document.querySelector(".back-to-top")) {
        const button = makeElement("button", "back-to-top", "↑");
        button.type = "button";
        button.setAttribute("aria-label", "Back to top");
        button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
        document.body.appendChild(button);
    }

    let ticking = false;
    const update = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const percent = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
        const bar = document.querySelector(".scroll-progress");
        const fill = document.querySelector(".scroll-progress-fill");
        const topButton = document.querySelector(".back-to-top");
        if (fill) fill.style.width = `${percent}%`;
        if (bar) bar.setAttribute("aria-valuenow", String(Math.round(percent)));
        if (topButton) topButton.classList.toggle("is-visible", window.scrollY > 420);
        ticking = false;
    };
    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });
    update();
}

function setupActiveSectionNavigation() {
    const nav = document.querySelector(".contents-nav");
    if (!nav) return;
    nav.classList.add("contents-nav-enhanced");
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const entries = links.map((link) => ({ link, section: document.getElementById(decodeURIComponent(link.hash.slice(1))) })).filter((item) => item.section);
    if (!entries.length) return;

    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((records) => {
        records.forEach((record) => {
            if (!record.isIntersecting) return;
            entries.forEach(({ link, section }) => {
                const active = section === record.target;
                link.classList.toggle("is-active", active);
                if (active) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-22% 0px -62% 0px", threshold: 0 });
    entries.forEach(({ section }) => observer.observe(section));
}

function setupScrollAnimations() {
    const selectors = isArticlePage()
        ? ".article-page > .textMain, .article-page > .rcontainer, .article-page > .lcontainer, .article-page > .gallery, .article-page > .subTitle"
        : ".rcontainer, .lcontainer, .ccontainer, .homepage-text-section, .tekken-card, .tekken-feature";
    const targets = Array.from(document.querySelectorAll(selectors)).filter((element) => !element.classList.contains("site-nav"));
    if (!targets.length || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    targets.forEach((element) => element.classList.add("will-reveal"));
    const observer = new IntersectionObserver((records, activeObserver) => {
        records.forEach((record) => {
            if (!record.isIntersecting) return;
            record.target.classList.add("is-revealed");
            activeObserver.unobserve(record.target);
        });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    targets.forEach((element) => observer.observe(element));
}

function getPlatformFamily(platform) {
    const value = platform.toLowerCase();
    if (value.includes("nintendo") || value.includes("nes") || value.includes("snes") || value.includes("wii") || value.includes("game boy") || value.includes("gameboy")) return "Nintendo";
    if (value.includes("playstation") || value.includes("psp")) return "PlayStation";
    if (value.includes("xbox")) return "Xbox";
    if (value.includes("sega") || value.includes("mega drive")) return "Sega";
    if (value.includes("arcade")) return "Arcade";
    if (value.includes("pc") || value.includes("windows") || value.includes("ms-dos")) return "PC";
    return "Other";
}

function cardHrefToFile(href) {
    try {
        const url = new URL(href, window.location.href);
        return url.pathname.split("/").pop();
    } catch (error) {
        return "";
    }
}

function getHomepageGameCards() {
    if (isArticlePage() || currentFileName().toLowerCase() === "quiz.html") return [];
    const found = new Map();
    document.querySelectorAll('a[href^="sites/"]').forEach((anchor) => {
        const file = cardHrefToFile(anchor.getAttribute("href"));
        const game = GAME_CATALOG.find((item) => item.file.toLowerCase() === file.toLowerCase());
        if (!game) return;
        const card = anchor.closest(".rcontainer, .lcontainer, .ccontainer, .donkey-kong-link") || anchor.parentElement;
        if (card && !found.has(game.file)) found.set(game.file, { game, card });
    });

    const donkeyCard = document.querySelector(".donkey-kong-link");
    if (donkeyCard && !found.has("DonkeyKong.html")) {
        const game = GAME_CATALOG.find((item) => item.file === "DonkeyKong.html");
        if (game) found.set(game.file, { game, card: donkeyCard });
    }

    document.querySelectorAll('[onclick*="PongSite.html"]').forEach((card) => {
        const game = GAME_CATALOG.find((item) => item.file === "PongSite.html");
        if (game && !found.has(game.file)) found.set(game.file, { game, card });
    });

    return Array.from(found.values());
}

function createHomepageExplorer() {
    const contents = document.querySelector(".contents-nav");
    if (!contents || document.querySelector(".homepage-explorer")) return;

    const cards = getHomepageGameCards();
    cards.forEach(({ game, card }) => {
        card.dataset.gameCard = game.file;
        card.dataset.gameTitle = game.title;
        card.dataset.gameYear = String(game.year);
        card.dataset.gameGenre = game.genre;
        card.dataset.gamePlatform = game.platform;

        if (card.hasAttribute("onclick")) {
            card.removeAttribute("onclick");
            card.removeAttribute("onkeydown");
            card.setAttribute("role", "link");
            if (!card.hasAttribute("tabindex")) card.tabIndex = 0;
            card.addEventListener("click", (event) => {
                if (event.target instanceof Element && event.target.closest("a, button")) return;
                navigateToGame(game);
            });
            card.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateToGame(game);
                }
            });
        }
    });

    const section = makeElement("section", "homepage-explorer");
    section.setAttribute("aria-labelledby", "explorer-title");
    const heading = makeElement("div", "homepage-explorer-heading");
    const title = makeElement("h2", "", "Explore the games");
    title.id = "explorer-title";
    const description = makeElement("p", "", "Search the games, filter them by era or platform, or pick one at random.");
    heading.append(title, description);

    const controls = makeElement("div", "game-filter-controls");
    const search = makeElement("input", "game-filter-search");
    search.type = "search";
    search.placeholder = "Search by game, year or developer...";
    search.setAttribute("aria-label", "Filter games by title, year or developer");

    const decade = makeElement("select", "game-filter-select");
    decade.setAttribute("aria-label", "Filter by decade");
    addSelectOption(decade, "all", "All decades");
    ["1950s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"].forEach((value) => addSelectOption(decade, value, value));

    const genre = makeElement("select", "game-filter-select");
    genre.setAttribute("aria-label", "Filter by genre");
    addSelectOption(genre, "all", "All genres");
    Array.from(new Set(GAME_CATALOG.map((game) => game.genre))).sort().forEach((value) => addSelectOption(genre, value, value));

    const platform = makeElement("select", "game-filter-select");
    platform.setAttribute("aria-label", "Filter by platform family");
    addSelectOption(platform, "all", "All platforms");
    ["Nintendo", "PlayStation", "Xbox", "Sega", "Arcade", "PC", "Other"].forEach((value) => addSelectOption(platform, value, value));

    const random = makeElement("button", "explorer-action", "↗ Random game");
    random.type = "button";
    random.addEventListener("click", openRandomGame);

    const consoles = makeElement("button", "explorer-action explorer-action-secondary", "▣ Explore consoles");
    consoles.type = "button";
    consoles.addEventListener("click", openConsoleExplorer);

    const reset = makeElement("button", "explorer-reset", "Clear filters");
    reset.type = "button";
    reset.addEventListener("click", () => {
        search.value = "";
        decade.value = "all";
        genre.value = "all";
        platform.value = "all";
        filterCards();
    });

    const count = makeElement("p", "game-filter-count", `${cards.length} games`);
    const empty = makeElement("p", "site-empty-state game-filter-empty", "No games match those filters.");
    empty.hidden = true;
    controls.append(search, decade, genre, platform, random, consoles, reset);
    section.append(heading, controls, count, empty);
    contents.insertAdjacentElement("afterend", section);

    function filterCards() {
        const query = search.value.trim().toLowerCase();
        let visible = 0;
        cards.forEach(({ game, card }) => {
            const decadeName = `${Math.floor(game.year / 10) * 10}s`;
            const matchesQuery = `${game.title} ${game.year} ${game.genre} ${game.platform} ${game.developer}`.toLowerCase().includes(query);
            const matchesDecade = decade.value === "all" || decade.value === decadeName;
            const matchesGenre = genre.value === "all" || genre.value === game.genre;
            const matchesPlatform = platform.value === "all" || platform.value === getPlatformFamily(game.platform);
            const visibleCard = matchesQuery && matchesDecade && matchesGenre && matchesPlatform;
            card.hidden = !visibleCard;
            if (visibleCard) visible++;
        });
        count.textContent = `${visible} of ${cards.length} games shown`;
        empty.hidden = visible !== 0;
    }

    [search, decade, genre, platform].forEach((control) => control.addEventListener(control === search ? "input" : "change", filterCards));
    filterCards();
    renderRecentGames(section);
}

function addSelectOption(select, value, label) {
    const option = makeElement("option", "", label);
    option.value = value;
    select.appendChild(option);
}

function readRecentGames() {
    try {
        return JSON.parse(safeStorageGet(STORAGE_KEYS.recent, "[]")) || [];
    } catch (error) {
        return [];
    }
}

function recordRecentGame(game) {
    if (!game || currentFileName().toLowerCase() === "quiz.html") return;
    const previous = readRecentGames().filter((item) => item.file !== game.file);
    previous.unshift({ file: game.file, title: game.title, year: game.year });
    safeStorageSet(STORAGE_KEYS.recent, JSON.stringify(previous.slice(0, 8)));
}

function renderRecentGames(afterElement) {
    const recent = readRecentGames().filter((item) => GAME_CATALOG.some((game) => game.file === item.file));
    if (!recent.length || document.querySelector(".recent-games-panel")) return;

    const panel = makeElement("section", "recent-games-panel");
    const title = makeElement("h3", "", "Recently visited");
    const list = makeElement("div", "recent-games-list");
    recent.slice(0, 5).forEach((item) => {
        const game = GAME_CATALOG.find((entry) => entry.file === item.file);
        if (!game) return;
        const link = makeElement("a", "recent-game-link", game.title);
        link.href = localGameHref(game);
        link.appendChild(makeElement("span", "", String(game.year)));
        list.appendChild(link);
    });
    panel.append(title, list);
    afterElement.insertAdjacentElement("afterend", panel);
}

function openConsoleExplorer() {
    let modal = document.querySelector(".console-explorer-modal");
    if (!modal) {
        const shell = createModal("Console explorer", "console-explorer-modal");
        const intro = makeElement("p", "console-explorer-intro", "Choose a system to see its release period and how it fits into video game history.");
        const grid = makeElement("div", "console-explorer-grid");
        const detail = makeElement("div", "console-explorer-detail");
        detail.appendChild(makeElement("p", "", "Select a console above to view its details."));

        CONSOLE_CATALOG.forEach((consoleItem) => {
            const button = makeElement("button", "console-explorer-card");
            button.type = "button";
            button.append(makeElement("strong", "", consoleItem.name), makeElement("span", "", consoleItem.year));
            button.addEventListener("click", () => {
                grid.querySelectorAll("button").forEach((item) => item.classList.remove("is-selected"));
                button.classList.add("is-selected");
                detail.replaceChildren(
                    makeElement("h3", "", consoleItem.name),
                    makeElement("p", "console-detail-meta", `${consoleItem.maker} · ${consoleItem.year}`),
                    makeElement("p", "", consoleItem.note)
                );
                playSound("click");
            });
            grid.appendChild(button);
        });
        shell.content.append(intro, grid, detail);
        modal = shell.overlay;
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

function buildArticleInformation() {
    if (!isArticlePage()) return;
    const game = findCurrentGame();
    if (!game) return;

    const heading = document.querySelector("body > .headerright h2");
    const metadata = document.querySelector("body > ul");
    if (heading) heading.closest(".headerright").classList.add("article-title-block");

    const tools = makeElement("div", "article-tools");
    const infoButton = makeElement("button", "article-tool-button", "ⓘ Game information");
    infoButton.type = "button";
    infoButton.addEventListener("click", () => openGameInformation(game, metadata));
    const previousNext = makeElement("div", "article-prev-next");
    const index = GAME_CATALOG.findIndex((entry) => entry.file === game.file);
    const previous = GAME_CATALOG[index - 1];
    const next = GAME_CATALOG[index + 1];
    if (previous) {
        const link = makeElement("a", "article-tool-link", `← ${previous.title}`);
        link.href = previous.file;
        link.setAttribute("aria-label", `Previous game: ${previous.title}`);
        previousNext.appendChild(link);
    }
    if (next) {
        const link = makeElement("a", "article-tool-link", `${next.title} →`);
        link.href = next.file;
        link.setAttribute("aria-label", `Next game: ${next.title}`);
        previousNext.appendChild(link);
    }
    tools.append(infoButton, previousNext);
    if (metadata) metadata.insertAdjacentElement("afterend", tools);

    const intro = Array.from(document.querySelectorAll("body > p.textMain"))[0];
    if (intro) insertGameplaySection(game, intro);
    insertRelatedGames(game);
}

function openGameInformation(game, metadata) {
    const shell = createModal(`${game.title} — game information`, "game-info-modal");
    const list = makeElement("div", "game-info-grid");
    const metadataItems = metadata ? Array.from(metadata.querySelectorAll(":scope > li")) : [];
    const rows = metadataItems.map((item) => item.textContent.replace(/\s+/g, " ").trim()).filter(Boolean);
    if (!rows.length) rows.push(`Release year: ${game.year}`, `Genre: ${game.genre}`, `Platform: ${game.platform}`, `Developer: ${game.developer}`);
    rows.forEach((row) => {
        const item = makeElement("div", "game-info-item");
        const split = row.indexOf(":");
        if (split > 0) {
            item.append(makeElement("span", "game-info-label", row.slice(0, split).trim()), makeElement("strong", "", row.slice(split + 1).trim()));
        } else {
            item.append(makeElement("strong", "", row));
        }
        list.appendChild(item);
    });
    shell.content.append(makeElement("p", "game-info-intro", `${game.title} · ${game.year}`), list);
    shell.open();
}

function insertGameplaySection(game, intro) {
    if (document.querySelector(".gameplay-video-section")) return;
    const section = makeElement("section", "gameplay-video-section");
    section.append(
        makeElement("p", "feature-kicker", "GAMEPLAY VIDEO"),
        makeElement("h2", "", `See ${game.title} in action`),
        makeElement("p", "gameplay-video-description", "Watch a gameplay video or find more footage of this game.")
    );

    if (game.videoStart !== undefined) {
        const frame = document.createElement("iframe");
        frame.className = "gameplay-video-frame";
        frame.src = `https://www.youtube-nocookie.com/embed/FBmybY8W8uU?start=${game.videoStart}`;
        frame.title = `${game.title} gameplay segment in a video game history compilation`;
        frame.loading = "lazy";
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        frame.allowFullscreen = true;
        section.appendChild(frame);
        section.appendChild(makeElement("p", "gameplay-video-note", "This video is a game-history compilation. Playback starts near the chapter covering this game."));
        const watchLink = makeElement("a", "gameplay-video-search", "Open video on YouTube");
        watchLink.href = `https://www.youtube.com/watch?v=FBmybY8W8uU&t=${game.videoStart}s`;
        watchLink.target = "_blank";
        watchLink.rel = "noopener noreferrer";
        section.appendChild(watchLink);
    } else {
        const action = makeElement("a", "gameplay-video-search", "▶ Find gameplay videos on YouTube");
        action.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${game.title} gameplay`)}`;
        action.target = "_blank";
        action.rel = "noopener noreferrer";
        section.appendChild(action);
    }
    intro.insertAdjacentElement("afterend", section);
}

function insertRelatedGames(currentGame) {
    if (document.querySelector(".related-games-section")) return;
    const related = GAME_CATALOG
        .filter((game) => game.file !== currentGame.file)
        .map((game) => ({ game, score: (game.genre === currentGame.genre ? 3 : 0) + (Math.floor(game.year / 10) === Math.floor(currentGame.year / 10) ? 2 : 0) + (getPlatformFamily(game.platform) === getPlatformFamily(currentGame.platform) ? 1 : 0) }))
        .sort((a, b) => b.score - a.score || Math.abs(a.game.year - currentGame.year) - Math.abs(b.game.year - currentGame.year))
        .slice(0, 3)
        .map((item) => item.game);

    const section = makeElement("section", "related-games-section");
    section.append(makeElement("p", "feature-kicker", "KEEP EXPLORING"), makeElement("h2", "", "Related games"));
    const cards = makeElement("div", "related-games-grid");
    related.forEach((game) => {
        const link = makeElement("a", "related-game-card");
        link.href = game.file;
        link.append(makeElement("strong", "", game.title), makeElement("span", "", `${game.year} · ${game.genre}`), makeElement("span", "related-game-arrow", "Explore game →"));
        cards.appendChild(link);
    });
    section.appendChild(cards);

    const gallery = document.querySelector("body > .gallery");
    const footer = document.querySelector("body > footer");
    if (gallery) gallery.insertAdjacentElement("afterend", section);
    else if (footer) footer.insertAdjacentElement("beforebegin", section);
    else document.body.appendChild(section);
}

function setupPageTransitions() {
    const transitionEl = document.querySelector(".transition");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const transitionTime = reduceMotion ? 0 : 280;

    if (transitionEl) {
        window.setTimeout(() => transitionEl.classList.remove("is-active"), transitionTime);
        window.addEventListener("pageshow", () => transitionEl.classList.remove("is-active"));
    }

    let isLeaving = false;
    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const anchor = event.target.closest("a");
        if (!anchor || !transitionEl || event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (anchor.hasAttribute("download") || anchor.target === "_blank" || anchor.dataset.noTransition === "true") return;
        const href = anchor.getAttribute("href");
        if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

        let targetUrl;
        try { targetUrl = new URL(href, window.location.href); } catch (error) { return; }
        if (targetUrl.origin !== window.location.origin || targetUrl.pathname === window.location.pathname) return;
        if (isLeaving) { event.preventDefault(); return; }

        event.preventDefault();
        isLeaving = true;
        transitionEl.classList.add("is-active");
        window.setTimeout(() => window.location.assign(targetUrl.href), transitionTime);
    });
}

function setupKeyboardShortcuts() {
    const sequence = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
    let position = 0;
    document.addEventListener("keydown", (event) => {
        const target = event.target;
        const typing = target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
        const key = event.key.toLowerCase();

        if (event.key === "Escape") {
            document.querySelectorAll(".site-modal.is-open").forEach((modal) => {
                modal.classList.remove("is-open");
                modal.setAttribute("aria-hidden", "true");
            });
            document.body.classList.remove("modal-open");
        }

        if (!typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
            if (key === "/") { event.preventDefault(); openSiteSearch(); }
            else if (key === "h") window.location.href = isInSitesFolder() ? "../index.html" : "index.html";
            else if (key === "q") window.location.href = isInSitesFolder() ? "Quiz.html" : "sites/Quiz.html";
            else if (key === "t") window.scrollTo({ top: 0, behavior: "smooth" });
            else if (key === "?") openShortcuts();
            else if (isArticlePage() && (key === "[" || key === "]")) {
                const game = findCurrentGame();
                const index = GAME_CATALOG.findIndex((item) => item.file === (game && game.file));
                const destination = key === "[" ? GAME_CATALOG[index - 1] : GAME_CATALOG[index + 1];
                if (destination) window.location.href = destination.file;
            }
        }

        if (key === sequence[position]) {
            position++;
            if (position === sequence.length) {
                position = 0;
                document.body.classList.add("retro-easter-egg");
                showToast("SECRET UNLOCKED — RETRO MODE!");
                playSound("success");
                window.setTimeout(() => document.body.classList.remove("retro-easter-egg"), 3500);
            }
        } else {
            position = key === sequence[0] ? 1 : 0;
        }
    });
}

function setupGlobalSound() {
    document.addEventListener("click", (event) => {
        if (!soundEnabled) return;
        const target = event.target instanceof Element ? event.target.closest("button, .related-game-card, .site-search-result, .console-explorer-card") : null;
        if (target && !target.disabled) playSound("click");
    });
}

function setupImageViewer() {
    const galleryImages = Array.from(document.querySelectorAll(".galleryimg img"));
    if (!galleryImages.length || document.querySelector(".image-modal")) return;

    const modal = makeElement("div", "image-modal");
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Image viewer");
    modal.setAttribute("aria-hidden", "true");

    const closeButton = makeElement("button", "image-modal-close", "×");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close image viewer");
    const previous = makeElement("button", "image-modal-nav image-modal-previous", "‹");
    previous.type = "button";
    previous.setAttribute("aria-label", "Previous image");
    const next = makeElement("button", "image-modal-nav image-modal-next", "›");
    next.type = "button";
    next.setAttribute("aria-label", "Next image");
    const image = document.createElement("img");
    image.className = "image-modal-content";
    const caption = makeElement("p", "image-modal-caption");
    const count = makeElement("span", "image-modal-count");

    modal.append(closeButton, previous, image, next, caption, count);
    document.body.appendChild(modal);
    let currentIndex = 0;
    let lastFocused = null;

    function showImage(index) {
        currentIndex = (index + galleryImages.length) % galleryImages.length;
        const selected = galleryImages[currentIndex];
        image.src = selected.currentSrc || selected.src;
        image.alt = selected.alt || "Gallery image";
        caption.textContent = selected.alt || "";
        count.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
    }
    function open(index) {
        lastFocused = galleryImages[index];
        showImage(index);
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeButton.focus();
    }
    function close() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        image.removeAttribute("src");
        if (lastFocused) lastFocused.focus();
    }

    galleryImages.forEach((item, index) => {
        item.tabIndex = 0;
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", item.alt ? `Open image: ${item.alt}` : "Open gallery image");
        item.addEventListener("click", () => open(index));
        item.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(index); }
        });
    });
    closeButton.addEventListener("click", close);
    previous.addEventListener("click", () => showImage(currentIndex - 1));
    next.addEventListener("click", () => showImage(currentIndex + 1));
    modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
    document.addEventListener("keydown", (event) => {
        if (!modal.classList.contains("is-open")) return;
        if (event.key === "Escape") close();
        else if (event.key === "ArrowLeft") showImage(currentIndex - 1);
        else if (event.key === "ArrowRight") showImage(currentIndex + 1);
    });
}

function addEasterEggHint() {
    const footer = document.querySelector("body > footer") || document.querySelector(".tekken-evolution");
    if (!footer || document.querySelector(".easter-egg-hint")) return;
    const hint = makeElement("p", "easter-egg-hint", "Psst... try the classic Konami Code on your keyboard.");
    footer.insertAdjacentElement("beforebegin", hint);
}

function initializeGraphicsSite() {
    enhanceResponsiveNavigation();
    createScrollControls();
    setupActiveSectionNavigation();
    setupScrollAnimations();
    setupPageTransitions();
    setupKeyboardShortcuts();
    setupGlobalSound();
    setupImageViewer();

    if (!isArticlePage() && currentFileName().toLowerCase() !== "quiz.html") {
        createHomepageExplorer();
        addEasterEggHint();
    }

    const currentGame = findCurrentGame();
    if (currentGame) {
        recordRecentGame(currentGame);
        buildArticleInformation();
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeGraphicsSite, { once: true });
} else {
    initializeGraphicsSite();
}
