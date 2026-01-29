const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
        const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
        if (transcript.includes("skip")) {
            attemptSkip();
        }
    };

    recognition.onend = () => recognition.start();
    recognition.start();
}

function attemptSkip() {
    const elements = document.querySelectorAll('button,div,span');
    const skipButton = Array.from(elements).find(el => el.innerText && (el.innerText.includes("Skip") || el.innerText.includes("Skip Ad")));
    
    if (skipButton) {
        // "Triple-Threat" click simulation to bypass YouTube security
        ['mousedown', 'mouseup', 'click'].forEach(type => {
            skipButton.dispatchEvent(new MouseEvent(type, {
                bubbles: true,
                cancelable: true,
                view: window
            }));
        });
        showFeedback("Ad Skipped!");
    } else {
        showFeedback("Skip button not found yet...");
    }
}

function showFeedback(msg) {
    const toast = document.createElement('div');
    toast.innerText = msg;
    toast.style = "position:fixed; top:20px; right:20px; background:red; color:white; padding:10px; z-index:9999; border-radius:5px; font-family:sans-serif;";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

    const observer = new MutationObserver(() => {
    const adPresent = document.querySelector('.video-ads');
    if (adPresent) {
        console.log("AD detected..");}
    });
    observer.observe(document.body, {
    childList: true, subtree: true});