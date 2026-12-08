const head = document.head;
const styleLink = [
    "/overlay/lib/style.css",
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css",
    "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css"
];
styleLink.forEach(link => {
    const style = document.createElement('link');
    style.href = link;
    style.rel = 'stylesheet';
    head.appendChild(style);
});
const icon = document.createElement('link');
icon.href = '/assets/broadcast.svg';
icon.rel = 'icon';
head.appendChild(icon);

function errorMessage(message, fix = null){
    console.error(message);
    const body = document.body;
    const error = document.createElement('div');
    error.textContent = message;
    error.className = 'colours-background';
    error.style = `
        top:10px;
        margin: 2px auto;
        width: 80%;
        z-index: 9999;
        color: red;
        text-align: center;
        padding: 10px;
        border: 1px solid red;
    `;
    body.prepend(error);
}
function setTheme(config){
    const root = document.documentElement;

    //root.setAttribute('th-theme',config.theme.id);
    if(config.theme !== '')
    {
        const theme = document.createElement('link');
        theme.href = '/overlay/lib/themes/'+config.theme+'.css';
        theme.rel = 'stylesheet';
        head.appendChild(theme);
    }
    root.style.setProperty('--colours-background', config.colours.background);
    root.style.setProperty('--colours-surface', config.colours.surface);
    root.style.setProperty('--colours-text', config.colours.text);
    root.style.setProperty('--colours-text-muted', config.colours.muted);
    root.style.setProperty('--colours-text-accent', config.colours.accent);
    document.body.classList.add("colours-text");
    if (config.typography) {
        root.style.setProperty('--font-family', config.typography.fontFamily);
        root.style.setProperty('--font-size-base', config.typography.fontSizeBase);
    }
}
config = null;
async function initializeOverlay(){
    try{
        const confResponse = await fetch('/api/config');
        config = await confResponse.json();
        //Theme
        setTheme(config);
        if (typeof initOverlay === 'function') {
            initOverlay(); // Optionally pass arguments here
        }
    }
    catch(error)
    {
        console.error("One of the files failed to load(", error, ")");
    }
}
if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initializeOverlay);
} else {
    initializeOverlay();
}

function parseDuration(string) {
    duration = 0;
    const regex = /(\d+)\s*(h|m|s)/gi;
    let match;
    while ((match = regex.exec(string)) !== null) {
        const value = Number(match[1]);
        const unit = match[2].toLowerCase();
        switch (unit) {
            case 'h':
                duration += value * 3600;
                break;
            case 'm':
                duration += value * 60;
                break;
            case 's':
                duration += value;
                break;
        }
    }
    return duration;
}
function formatDuration(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}h${m.toString().padStart(2, '0')}m${s.toString().padStart(2, '0')}s`;
}
