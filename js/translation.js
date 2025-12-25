/**
 * Translation Service
 * Handles English to German translation
 */

let translationTimeout = null;

/**
 * Translate an English word to German
 */
async function translateWord(word) {
    const el = document.getElementById('germanTranslation');

    if (!word || word.length < 2) {
        el.textContent = 'Lege Buchstaben ab';
        return;
    }

    el.innerHTML = '<span class="loading">Übersetze...</span>';

    // Try arML API first
    try {
        const res = await fetch(ARML_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                text: word,
                source_lang: 'EN',
                target_lang: 'DE'
            })
        });

        if (res.ok) {
            const data = await res.json();
            const t = data.translation || data.translated_text || data.text;
            if (t) {
                el.textContent = t;
                return;
            }
        }
    } catch (e) {
        console.log('arML failed, trying fallback...', e);
    }

    // Fallback to MyMemory
    try {
        const url = `${MYMEMORY_API_URL}?q=${encodeURIComponent(word)}&langpair=en|de`;
        const res = await fetch(url);

        if (res.ok) {
            const data = await res.json();
            if (data.responseData?.translatedText) {
                el.textContent = data.responseData.translatedText;
                return;
            }
        }
    } catch (e) {
        console.error('Translation failed:', e);
    }

    el.textContent = 'Keine Übersetzung';
}

/**
 * Request translation with debouncing
 */
function requestTranslation(word, delay = 300) {
    clearTimeout(translationTimeout);
    translationTimeout = setTimeout(() => translateWord(word), delay);
}
