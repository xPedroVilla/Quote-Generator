const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const twitterBtn = document.getElementById('twitter');
const newQuoteBtn = document.getElementById('new-quote');

const loader = document.getElementById('loader');

const container = document.getElementById('container');

function loading(){
    loader.hidden = false;
    container.hidden = true;
}

function complte() {
    container.hidden = false;
    loader.hidden = true;
}

/* APPLICATION STATE */

/**
 * Stores all quotes retrieved from the API
 * @type {Array<Object>}
 */

let apiQuotes = [];



/* CORE FUNCTIONS */

/**
 * Displays a new random quote from the apiQuotes array.
 * - Safely exits if quotes are not yet loaded.
 * - Replaces missing author values with "Unknown".
 */
function newQuote() {
    loading();
    // Prevent errors if data has not loaded yet
    if (!apiQuotes.length) return;

    // Select a random quote
    const quote = apiQuotes[Math.floor(Math.random() * apiQuotes.length)];

    // Update quote text
    quoteText.textContent = quote.text;

    // Update author text (fallback if missing)
    authorText.textContent = quote.author || 'Unknown';
    quoteText.textContent = quote.text;
    complte();
}


/**
 * Fetches quotes from the public quotes API.
 * - Uses async/await for readability.
 * - Stores results in apiQuotes.
 * - Displays a quote once data is loaded.
 */
async function getQuotes() {
    loading();
    const apiUrl = 'https://jacintodesign.github.io/quotes-api/data/quotes.json';

    try {
        const response = await fetch(apiUrl);
        apiQuotes = await response.json();
        newQuote();
    } catch (error) {
        console.error('Error fetching quotes:', error);
    }
}


/**
 * Opens a Twitter (X) intent window with the current quote.
 * - Encodes text to avoid URL issues.
 * - Opens in a new tab.
 */
function tweetQuote() {
    const tweet = `${quoteText.textContent} — ${authorText.textContent}`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}`;
    window.open(twitterUrl, '_blank');
}


/* EVENT LISTENERS */

/**
 * Generate a new quote when the "New Quote" button is clicked
 */
newQuoteBtn.addEventListener('click', newQuote);

/**
 * Share the quote on Twitter when the Twitter button is clicked
 */
twitterBtn.addEventListener('click', tweetQuote);


/* INITIALIZATION */

/**
 * Fetch quotes when the page loads
 */
getQuotes();



