# Home page language selector

The home page provides a labeled language selector in its header. English is the default; Deutsch, Русский, and தமிழ் select German, Russian, and Tamil. Selecting another language immediately updates home page navigation, carousel, headings, links, controls, form labels, status messages, and accessibility labels without a network translation service. Selecting English restores the original interface. The selection lasts until the page is reloaded or navigated away from; other pages remain in English.

Names, contact details, course names, and externally supplied user data remain unchanged. The PDF chatbot accepts supported English question formats and returns verbatim English PDF excerpts; its prompts and controls are translated, and English excerpts are marked with their language for assistive technology.

## Acceptance criteria

- The selector is visible at the top right on desktop and mobile, has a label, and is operable by keyboard.
- English, German, Russian, and Tamil can be selected repeatedly; the document language changes to match the home page, including `lang="ta"` for Tamil.
- Tamil translates home page text, form and accessibility labels, including carousel and loading, error, and success states. Names and PDF excerpts follow the exceptions above.
- Home page controls and messages update without breaking navigation, the carousel, external data loading, or the chatbot.
- Other pages and externally supplied content are not translated, and no external translation service is required.
- The selector and home page remain usable at 360, 768, and 1440 pixels.
