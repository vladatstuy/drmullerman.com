/* Русский текст сайта. The Russian text of the site, in the same order as content.js in the main folder.
   When something changes in the English content.js, make the same change here and in uk/content.js. */
const SITE = {
  intro: [
    "Ветеринар для собак и кошек в Южной Флориде. Заботится о питомцах и понятно объясняет лечение тем, кто их любит.",
    "Принимает в клинике Amor Animal Hospital в Авентуре. Говорит по-русски, по-украински и по-английски."
  ],

  about: [
    "Доктор Марина Муллерман – ветеринар в Авентуре, Флорида. Она говорит по-русски и по-украински и с отличием окончила Колледж ветеринарной медицины Корнеллского университета, входящего в Лигу плюща.",
    "Она выросла в Украине, в детстве проводила лето на ферме бабушки и дедушки под Харьковом и уже в восемь лет знала, что хочет стать ветеринаром. В США она переехала в 2013 году.",
    "Она изучала биологию и литературное творчество в Университете Стоуни-Брук и получила степень доктора ветеринарной медицины в Корнеллском университете.",
    "Она относится к пациентам с сочувствием, мыслит практично и не теряет чувства юмора. Ей важно, чтобы после приёма семья понимала, что происходит с питомцем, и была уверена в плане лечения.",
    "Вне клиники она рассказывает школьникам о животных и общественном здоровье, пробует новые средиземноморские рецепты и ходит на стендап. Персик, кокер-спаниель на фото, приехал с ней из Украины ещё щенком."
  ],

  facts: [
    { label: "Место работы", lines: ["Amor Animal Hospital, Авентура, Флорида"] },
    { label: "Образование", lines: ["Доктор ветеринарной медицины (DVM), Корнеллский университет", "Бакалавриат, Университет Стоуни-Брук"] },
    { label: "Языки", lines: ["Русский", "Украинский", "Английский"] }
  ],

  certifications: [
    { name: "Fear Free Certified Veterinary Professional", text: "Обучена снижать страх, тревогу и стресс у животных во время приёма.", by: "Fear Free", logo: "/logo-fear-free.png" },
    { name: "Certified Peaceful Euthanasia Veterinarian", text: "Обучена поддерживать питомцев и их семьи в конце жизни животного.", by: "Companion Animal Euthanasia Training Academy (CAETA)", logo: "/logo-caeta.png" }
  ],

  interests: [
    { name: "Семейная ветеринария", text: "Повседневная медицинская помощь питомцам с учётом жизни всей семьи." },
    { name: "Дерматология", text: "Проблемы кожи и шерсти. Два года была студентом-ассистентом по дерматологии в Корнелле." },
    { name: "Внутренние болезни", text: "Разбор сложных и хронических заболеваний у домашних животных." },
    { name: "Работа с разными культурами", text: "Помощь на трёх языках семьям из разных стран." },
    { name: "Преподавание", text: "Преподавала анатомию животных и введение в ветеринарную медицину как ассистент в Корнелле." },
    { name: "Исследования", text: "Собирала полевые данные для оценки численности бездомных собак в Тбилиси, Грузия." },
    { name: "Публичные выступления", text: "Встречи в школах, общественные мероприятия и радио." },
    { name: "Консультирование", text: "Советы организациям по здоровью животных, обучению клиентов и просвещению." }
  ],

  experience: [
    { when: "С августа 2026 года", role: "Ветеринар, Amor Animal Hospital", text: "Авентура, Флорида" },
    { role: "Ветеринар на замене, Broward County Animal Care", text: "Частичная занятость, Южная Флорида" },
    { role: "Ветеринар, Central Broward Animal Hospital", text: "Плантейшен, Флорида" },
    { role: "Студенческая и преподавательская работа, Колледж ветеринарной медицины Корнеллского университета", text: "Студент-ассистент по дерматологии, ассистент преподавателя по анатомии животных и введению в ветеринарную медицину" },
    { role: "Приглашённый стажёр, Mayhew", text: "Медицина приютов и хирургия в Тбилиси, Грузия" }
  ],

  honors: [
    { name: "SUNY Chancellor's Award for Student Excellence", text: "Награда ректора Университета штата Нью-Йорк" },
    { name: "Merck Animal Health Scholarship", text: "Стипендия" },
    { name: "Warnick Scholarship", text: "Стипендия, Корнеллский университет" },
    { name: "Expanding Horizons Grant", text: "Грант Корнеллского университета на проект в Тбилиси" },
    { name: "Phi Beta Kappa", text: "Почётное общество, Университет Стоуни-Брук" }
  ],

  outreach: [
    { name: "День открытых дверей ветеринарного колледжа", text: "Была сопредседателем ежегодного мероприятия Корнелла, которое посетили более 7000 человек" },
    { name: "Veterinary Education Club", text: "Президент клуба, проводила занятия в местных школах" },
    { name: "LITERA: Ukrainian Educational Outreach", text: "Сооснователь. Разговорные онлайн-клубы английского для украинских беженцев и специалистов" },
    { name: "Spectrum of Care", text: "Руководила учебным проектом, созданным вместе с Городским университетом Гонконга" }
  ],

  /* Short, word-for-word extracts from five-star Google reviews that name Dr. Mullerman. "…" marks a cut.
     link opens the full review. Add lang if a review is not in English, for example lang: "es" for Spanish. */
  reviews: [
    { name: "Tabitha Barbosa", quote: "She always takes the time to listen to our concerns, explain everything clearly…", link: "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT25oTlVXazVSV0ZDY0hseFh6ZDZWVTR5UlcweFkwRRAB!2m1!1s0x0:0x678b184e059e5fbe?hl=en" },
    { name: "Anzelika Ivleva", quote: "I especially appreciated that she speaks fluent Russian…", link: "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2pZeWVreDFXQzFGZHpSd1JFUnRiVFpTZDJOV1JtYxAB!2m1!1s0x0:0x678b184e059e5fbe?hl=en" },
    { name: "Joan Alvarez", quote: "She took the time to evaluate our puppy thoroughly, answer our questions…", link: "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT21WTlUyOXFhMVF4TVVzd2IwSnVXVFpYUWtwclQzYxAB!2m1!1s0x0:0x678b184e059e5fbe?hl=en" },
    { name: "Anca Barbu", quote: "…the amazing and professional job of dr. Mullerman.", link: "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2pCM1ltdFBkV3RoVTJscldrWkdjVmh1ZDFWVVRuYxAB!2m1!1s0x0:0x678b184e059e5fbe?hl=en" },
    { name: "Marisela Diaz", quote: "Cami, Laura, and Dr Mullerman were very attentive…", link: "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2pCTU5HNTBZVkZOUmpjM2VVaGtkalZSVm5rd09VRRAB!2m1!1s0x0:0x678b184e059e5fbe?hl=en" },
    { name: "Genesis Arbelaez", quote: "They made us feel comfortable and reassured throughout the entire visit.", link: "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT25weVMydHFRVFYyZDNGclpFeHVjMmhHTFhkSFEzYxAB!2m1!1s0x0:0x678b184e059e5fbe?hl=en" },
    { name: "adrianyela lealrios", quote: "…la doc mullermam, Laura y ana, tienen una atención increíble", lang: "es", link: "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT25kaFkyUlhlRUYzY1U1NGFEWXlkVGhRUjJ0cVNFRRAB!2m1!1s0x0:0x678b184e059e5fbe?hl=en" },
    { name: "Diana Arevalo", quote: "Thank you Gabby, Ana and Dr. Mullerman!", link: "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2tkeFdFUlRiVWhNYzE5TmJFVTFNR3huUjJzeFZFRRAB!2m1!1s0x0:0x678b184e059e5fbe?hl=en" }
  ],

  press: [
    { title: "Welcome to Amor Animal Hospital", source: "Amor Animal Hospital в Instagram", link: "https://www.instagram.com/p/DcJ-FEBt7KV/" },
    { title: "Nine Students Receive SUNY Chancellor's Awards", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2025/05/nine-students-receive-suny-chancellors-awards" },
    { title: "Students in the Field: Serving Stray Dogs in Tbilisi, Georgia", source: "Автор Марина Муллерман, Cornell College of Veterinary Medicine", link: "https://vet.cornell.edu/news/20230828/students-field-serving-stray-dogs-tbilisi-georgia" },
    { title: "Veterinary Intern Blog: Mayhew in Georgia", source: "Автор Марина Муллерман, Mayhew", link: "https://themayhew.org/veterinary-intern-blog_mayhew-in_georgia/" },
    { title: "First-Year Cornell Veterinary Student Looks to Raise Awareness About Ukraine", source: "dvm360", link: "https://www.dvm360.com/view/first-year-veterinary-student-at-cornell-looks-to-raise-awareness-about-ukraine" },
    { title: "Talking Story with Maryna Mullerman", source: "Интервью на радио, All Things Equal, WHCU", link: "https://alumni.cornell.edu/snack-bar/talking-story-with-maryna-mullerman/" },
    { title: "Ukrainian Veterinary Student Looks Homeward", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2022/03/ukrainian-veterinary-student-looks-homeward" }
  ],

  invitations: [
    { name: "Пригласить как лектора", text: "Для ветеринарных школ, колледжей, конференций и общественных организаций. Темы: дерматология, выбор подходящего объёма лечения, медицина приютов за рубежом, путь в профессию.",
      button: "Пригласить выступить", subject: "Приглашение прочитать лекцию",
      questions: ["Организация:", "Тема и аудитория:", "Дата и место (или онлайн):"] },
    { name: "Консультация по проекту", text: "Для организаций, которым нужен взгляд практикующего ветеринара на здоровье животных, обучение клиентов, исследования или просвещение.",
      button: "Обсудить проект", subject: "Запрос на консультацию",
      questions: ["Организация:", "О чём проект:", "Сроки:"] },
    { name: "Другая идея", text: "Встречи в школах, интервью, совместные исследования и любые другие идеи тоже приветствуются.",
      button: "Написать", subject: "Сообщение с вашего сайта",
      questions: [] }
  ],

  contact: {
    email: "mullerman.dvm@gmail.com",
    linkedin: "https://www.linkedin.com/in/mmullerman/",
    clinic: "Amor Animal Hospital",
    address: "20305 Biscayne Blvd., Aventura, FL 33180",
    phone: "305-974-5510",
    booking: "https://www.amorhospital.com/book-appointment/"
  },

  words: { hello: "Здравствуйте, доктор Муллерман!", copy: "Скопировать адрес", copied: "Скопировано", selected: "Выделено, нажмите «Копировать»", stars: "Пять звёзд из пяти", full: "Читать весь отзыв" }
};
