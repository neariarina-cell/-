
import { Rating, UILanguage, IntensityLevel } from './types';

export const RATINGS: Rating[] = ['General', 'Teen', 'Mature', 'Explicit'];

export const GENRES = [
  'Romance', 'Adventure', 'Drama', 'Fantasy', 'Sci-Fi', 'Horror', 
  'Comedy', 'Angst', 'Smut', 'Fluff', 'Slow Burn', 'Enemies to Lovers'
];

export const STYLE_PRESETS = [
  'Modern', 'Victorian', 'Grimdark', 'Poetic', 'Noir', 'Minimalist', 'Purple Prose', 'Satirical'
];

export const LENGTHS = ['Short', 'Medium', 'Long'];
export const LANGUAGES = ['English', 'Russian', 'Ukrainian'];
export const INTENSITY_LEVELS: IntensityLevel[] = ['Mild', 'Moderate', 'Explicit', 'Extreme'];

export const TRANSLATIONS: Record<UILanguage, any> = {
  English: {
    subtitle: "AI Story Craftsman",
    fandom_label: "Fandom / Universe",
    fandom_placeholder: "e.g. Harry Potter, Star Wars",
    characters_label: "Key Characters",
    characters_placeholder: "e.g. Harry and Hermione",
    genre_label: "Genre",
    lang_label: "Story Language",
    length_label: "Story Length",
    rating_label: "Maturity Rating",
    prompt_label: "The Spark (Plot Idea)",
    prompt_placeholder: "Two old friends meet in a rainy cafe...",
    advanced_toggle: "Advanced Weaver Controls",
    style_label: "Writing Style Influence",
    style_placeholder: "e.g. Dark & Gritty, Stephen King style",
    negative_label: "Negative Prompt (Avoid these)",
    negative_placeholder: "e.g. No sad endings, no character deaths",
    intensity_label: "Adult Detail Level",
    intensity_Mild: "Mild / Suggestive",
    intensity_Moderate: "Moderate / Standard",
    intensity_Explicit: "Vivid / Detailed",
    intensity_Extreme: "Extreme / Hardcore",
    submit_btn: "Weave Story",
    generating_btn: "Manifesting...",
    back_btn: "Back to Writer",
    copy_btn: "Copy Text",
    download_btn: "Download TXT",
    feature_1_title: "Limitless Ratings",
    feature_1_desc: "From General to Explicit (18+), we support all levels.",
    feature_2_title: "Multilingual UI",
    feature_2_desc: "The entire app speaks your language fluently.",
    feature_3_title: "True Creativity",
    feature_3_desc: "Powered by Gemini 3 Pro for deep emotional prose.",
    main_heading: "Every prompt is a ",
    main_heading_accent: "new universe.",
    main_subheading: "Define your world, pick your characters, and let the AI bridge the gap."
  },
  Russian: {
    subtitle: "ИИ-Мастер Историй",
    fandom_label: "Фэндом / Вселенная",
    fandom_placeholder: "напр. Гарри Поттер, Ведьмак",
    characters_label: "Персонажи",
    characters_placeholder: "напр. Геральт и Йеннифэр",
    genre_label: "Жанр",
    lang_label: "Язык истории",
    length_label: "Длина",
    rating_label: "Рейтинг зрелости",
    prompt_label: "Искра (Идея сюжета)",
    prompt_placeholder: "Двое старых друзей встречаются в кафе...",
    advanced_toggle: "Расширенные настройки",
    style_label: "Стилистическое влияние",
    style_placeholder: "напр. Мрачно, в стиле Стивена Кинга",
    negative_label: "Негативный промпт (Избегать этого)",
    negative_placeholder: "напр. Без грустных концовок, без смертей",
    intensity_label: "Детализация 18+",
    intensity_Mild: "Легко / Намеки",
    intensity_Moderate: "Средне / Стандарт",
    intensity_Explicit: "Ярко / Подробно",
    intensity_Extreme: "Экстремально / Жёстко",
    submit_btn: "Создать шедевр",
    generating_btn: "Творим...",
    back_btn: "К редактору",
    copy_btn: "Копировать",
    download_btn: "Скачать TXT",
    feature_1_title: "Любые рейтинги",
    feature_1_desc: "От General до Explicit (18+), мы поддерживаем всё.",
    feature_2_title: "Мультиязычность",
    feature_2_desc: "Весь интерфейс на вашем родном языке.",
    feature_3_title: "Настоящее творчество",
    feature_3_desc: "Gemini 3 Pro создает глубокую и живую прозу.",
    main_heading: "Каждый промпт — это ",
    main_heading_accent: "новая вселенная.",
    main_subheading: "Определите мир, выберите героев и позвольте ИИ создать реальность."
  },
  Ukrainian: {
    subtitle: "ШІ-Майстер Історій",
    fandom_label: "Фендом / Всесвіт",
    fandom_placeholder: "напр. Відьмак, Зоряні Війни",
    characters_label: "Персонажі",
    characters_placeholder: "напр. Геральт та Йенніфер",
    genre_label: "Жанр",
    lang_label: "Мова історії",
    length_label: "Довжина",
    rating_label: "Рейтинг зрілості",
    prompt_label: "Іскра (Ідея сюжету)",
    prompt_placeholder: "Двоє старих друзів зустрічаються в кафе...",
    advanced_toggle: "Розширені налаштування",
    style_label: "Стилістичний вплив",
    style_placeholder: "напр. Поетично, у стилі нуар",
    negative_label: "Негативний промпт (Уникати цього)",
    negative_placeholder: "напр. Без поганих кінцівок",
    intensity_label: "Деталізація 18+",
    intensity_Mild: "Легко / Натяки",
    intensity_Moderate: "Середньо / Стандарт",
    intensity_Explicit: "Яскраво / Детально",
    intensity_Extreme: "Екстремально / Жорстко",
    submit_btn: "Створити історію",
    generating_btn: "Створюємо...",
    back_btn: "До редактора",
    copy_btn: "Копіювати",
    download_btn: "Завантажити TXT",
    feature_1_title: "Будь-які рейтинги",
    feature_1_desc: "Від General до Explicit (18+), ми підтримуємо все.",
    feature_2_title: "Мультимовність",
    feature_2_desc: "Весь інтерфейс вашою рідною мовою.",
    feature_3_title: "Справжня творчість",
    feature_3_desc: "Gemini 3 Pro створює глибоку та живу прозу.",
    main_heading: "Кожен промпт — це ",
    main_heading_accent: "новий всесвіт.",
    main_subheading: "Визначте світ, оберіть героїв та дозвольте ШІ створити реальність."
  }
};
