document.getElementById("generateButton").addEventListener("click", generatePassword);

function generatePassword() {
    const length = parseInt(document.getElementById("length").value);
    const useNumbers = document.getElementById("useNumbers").checked;
    const useUpperCase = document.getElementById("useUpperCase").checked;
    const useLowerCase = document.getElementById("useLowerCase").checked;
    const useSpecialChars = document.getElementById("useSpecialChars").checked;
    const customChars = document.getElementById("charSet").value;
    const useMixed = document.getElementById("useMixed").checked;
    const usePassphrase = document.getElementById("usePassphrase").checked;
    const language = document.getElementById("language").value;

    let characters = '';
    if (useNumbers) characters += '0123456789';
    if (useUpperCase) characters += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useLowerCase) characters += 'abcdefghijklmnopqrstuvwxyz';
    if (useSpecialChars) characters += '!@#$%^&*()-_=+[]{}|;:,.<>?/';
    if (customChars) characters += customChars;

    let password = '';

    // If Mixed or Passphrase is selected, generate a password combining the options
    if (useMixed) {
        for (let i = 0; i < length; i++) {
            password += characters.charAt(Math.floor(Math.random() * characters.length));
        }
    } else if (usePassphrase) {
        const wordList = getWordList(language);
        for (let i = 0; i < length; i++) {
            password += wordList[Math.floor(Math.random() * wordList.length)] + ' ';
        }
        password = password.trim();
    }

    // If all boxes are checked, mix everything into one password
    if (useNumbers && useUpperCase && useLowerCase && useSpecialChars && customChars) {
        password = '';
        for (let i = 0; i < length; i++) {
            password += characters.charAt(Math.floor(Math.random() * characters.length));
        }
    }

    document.getElementById("passwordOutput").textContent = password;
}

function getWordList(language) {
    const wordLists = {
    en: [
        'apple', 'banana', 'cherry', 'dog', 'elephant', 'fox', 'giraffe', 'house', 'car', 'computer',
        'love', 'hate', 'friend', 'teacher', 'school', 'work', 'success', 'failure', 'rain', 'sun',
        'cloud', 'moon', 'star', 'ocean', 'mountain', 'river', 'forest', 'tree', 'flower', 'grass',
        'happy', 'sad', 'angry', 'excited', 'bored', 'hungry', 'thirsty', 'sleepy', 'tired', 'awake',
        'fast', 'slow', 'big', 'small', 'old', 'young', 'new', 'ancient', 'modern', 'beautiful', 'ugly',
        'rich', 'poor', 'strong', 'weak', 'smart', 'dumb', 'funny', 'serious', 'lazy', 'active',
        'yes', 'no', 'maybe', 'please', 'thank', 'sorry', 'good', 'bad', 'better', 'best', 'worst',
        'animal', 'bird', 'fish', 'cat', 'dog', 'lion', 'tiger', 'elephant', 'giraffe', 'zebra',
        'football', 'basketball', 'soccer', 'baseball', 'tennis', 'swimming', 'running', 'jumping',
        'reading', 'writing', 'drawing', 'painting', 'singing', 'dancing', 'music', 'guitar', 'piano',
        'drums', 'violin', 'flute', 'trumpet', 'keyboard', 'microphone', 'concert', 'album', 'song',
        'book', 'novel', 'poetry', 'author', 'publisher', 'library', 'reading', 'story', 'chapter',
        'page', 'word', 'sentence', 'grammar', 'dictionary', 'language', 'alphabet', 'letter',
        'number', 'mathematics', 'science', 'biology', 'chemistry', 'physics', 'earth', 'space',
        'moon', 'planet', 'universe', 'star', 'galaxy', 'solar', 'system', 'gravity', 'theory',
        'experiment', 'data', 'research', 'hypothesis', 'laboratory', 'scientist', 'chemist',
        'physicist', 'mathematician', 'engineer', 'technician', 'doctor', 'nurse', 'teacher', 'student',
        'classroom', 'school', 'university', 'college', 'education', 'homework', 'exam', 'test',
        'study', 'learning', 'knowledge', 'intelligence', 'wisdom', 'smart', 'brilliant', 'genius',
        'team', 'group', 'company', 'business', 'marketing', 'economy', 'finance', 'trade', 'industry',
        'service', 'product', 'client', 'customer', 'sales', 'advertising', 'promotion', 'promotion',
        'shopping', 'store', 'mall', 'purchase', 'money', 'bank', 'payment', 'credit', 'debt',
        'income', 'expense', 'budget', 'tax', 'government', 'policy', 'economist', 'worker', 'job',
        'workplace', 'career', 'interview', 'resume', 'skills', 'experience', 'education', 'intern',
        'contract', 'salary', 'bonus', 'raise', 'promotion', 'office', 'meeting', 'conference',
        'telephone', 'computer', 'laptop', 'tablet', 'smartphone', 'internet', 'website', 'social',
        'media', 'network', 'email', 'message', 'chat', 'call', 'video', 'application', 'software',
        'hardware', 'system', 'data', 'cloud', 'security', 'privacy', 'password', 'encryption',
        'virus', 'malware', 'hacker', 'firewall', 'coding', 'programming', 'developer', 'engineer',
        'website', 'domain', 'hosting', 'web', 'page', 'design', 'user', 'interface', 'experience',
        'mobile', 'responsive', 'desktop', 'application', 'server', 'client', 'network', 'protocol',
        'airplane', 'train', 'bus', 'bicycle', 'motorcycle', 'ship', 'boat', 'truck', 'car', 'van',
        'rainbow', 'blue', 'green', 'red', 'yellow', 'purple', 'orange', 'black', 'white', 'brown',
        'pink', 'gray', 'violet', 'beige', 'gold', 'silver', 'bronze', 'cyan', 'magenta', 'indigo',
        'color', 'shade', 'light', 'dark', 'bright', 'neutral', 'warm', 'cold', 'warmth', 'cool',
        'heat', 'coldness', 'sunshine', 'snow', 'hail', 'fog', 'mist', 'breeze', 'wind', 'storm',
        'earthquake', 'tornado', 'hurricane', 'volcano', 'tsunami', 'blizzard', 'thunder', 'lightning',
        'cloudy', 'clear', 'stormy', 'foggy', 'windy', 'humid', 'dry', 'rainy', 'sunny', 'hot',
        'cold', 'mild', 'temperature', 'season', 'spring', 'summer', 'fall', 'winter', 'autumn',
        'snowfall', 'leaf', 'branch', 'bark', 'root', 'forest', 'desert', 'beach', 'mountain', 'hill',
        'valley', 'lake', 'pond', 'river', 'stream', 'waterfall', 'ocean', 'sea', 'bay', 'cave',
        'island', 'continent', 'country', 'city', 'village', 'town', 'suburb', 'region', 'neighborhood',
        'capital', 'government', 'leader', 'president', 'minister', 'mayor', 'governor', 'senator',
        'citizen', 'nationality', 'passport', 'visa', 'embassy', 'university', 'school', 'library',
        'museum', 'hospital', 'clinic', 'church', 'mosque', 'temple', 'stadium', 'theater', 'park',
        'restaurant', 'cafe', 'bar', 'hotel', 'mall', 'shop', 'supermarket', 'market', 'store', 'storefront',
        'warehouse', 'factory', 'office', 'workplace', 'workstation', 'construction', 'company', 'startup',
        'corporation', 'nonprofit', 'foundation', 'charity', 'association', 'union', 'guild', 'team', 'league',
        'astronaut', 'pilot', 'soldier', 'engineer', 'doctor', 'nurse', 'teacher', 'scientist', 'chef', 'artist',
        'musician', 'actor', 'actress', 'driver', 'developer', 'coder', 'analyst', 'designer', 'entrepreneur',
        'lawyer', 'judge', 'librarian', 'photographer', 'writer', 'dancer', 'architect', 'farmer', 'mechanic',
        'plumber', 'electrician', 'scientist', 'technician', 'builder', 'teacher', 'trainer', 'mentor', 'coach',
        'actor', 'director', 'producer', 'author', 'journalist', 'news', 'newspaper', 'magazine', 'book',
        'station', 'broadcast', 'television', 'film', 'video', 'commercial', 'advertisement', 'promotion',
        'marketing', 'sales', 'publicity', 'media', 'journal', 'press', 'reception', 'event', 'festival', 'concert',
        'poem', 'verse', 'rhyme', 'couplet', 'prose', 'essay', 'article', 'research', 'booklet', 'guide', 'manual',
        'study', 'paper', 'lecture', 'class', 'discussion', 'debate', 'teamwork', 'project', 'seminar', 'workshop',
        'conference', 'symposium', 'webinar', 'presentation', 'poster', 'event', 'schedule', 'agenda', 'timing',
        'outdoor', 'indoor', 'travel', 'vacation', 'holiday', 'destination', 'journey', 'exploration', 'adventure',
        'resort', 'beach', 'mountain', 'trail', 'camping', 'backpacking', 'hiking', 'cycling', 'swimming', 'fishing',
        'diving', 'surfing', 'sailing', 'boating', 'kayaking', 'skiing', 'snowboarding', 'climbing', 'caving',
        'rafting', 'mountaineering', 'wilderness', 'nature', 'wildlife', 'conservation', 'ecosystem', 'biodiversity',
        'sustainability', 'recycling', 'pollution', 'climate', 'environment', 'natural', 'manmade', 'green', 'carbon',
        'footprint', 'renewable', 'energy', 'solar', 'wind', 'hydropower', 'biomass', 'geothermal', 'pollutant',
        'chemicals', 'fossil', 'fuel', 'deforestation', 'wildfire', 'ocean', 'coral', 'reef', 'endangered', 'species',
        'conservation', 'habitat', 'preservation', 'pollution', 'reduction', 'wildlife', 'flora', 'fauna', 'biodiversity',
        'rainforest', 'carbon', 'footprint', 'ecology', 'geology', 'climatology', 'meteorology', 'hydrology', 'biome',
        'ecosystem', 'renewable', 'sustainability', 'recycling', 'waste', 'garbage', 'compost', 'reduction', 'emission',
        'contamination', 'water', 'air', 'soil', 'land', 'space', 'forest', 'wetland', 'desert', 'mountain', 'river',
        'stream', 'beach', 'island', 'canyon', 'valley', 'plateau', 'climate', 'pollution', 'drought', 'hurricane',
        'blizzard', 'tornado', 'tsunami', 'earthquake', 'wildfire', 'flood', 'storm', 'monsoon', 'temperature', 'glacier',
        'iceberg', 'ocean', 'saltwater', 'freshwater', 'riverbed', 'waterfall', 'creek', 'lake', 'pond', 'spring'
    ]
};

    return wordLists[language] || wordLists['en']; // Default to English if the language is not available
}