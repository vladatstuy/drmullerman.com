/* Русский текст сайта. The Russian text of the site, in the same order as content.js in the main folder.
   When something changes in the English content.js, make the same change here and in uk/content.js. */
const SITE = {
  intro: [
    "Ветеринар для собак и кошек в Южной Флориде. Заботится о питомцах и понятно объясняет лечение тем, кто их любит.",
    "Принимает в клинике Amor Animal Hospital в Авентуре. Говорит по-русски, по-украински и по-английски."
  ],

  about: [
    "Доктор Mullerman выросла в Украине, в детстве проводила лето на ферме бабушки и дедушки под Харьковом и уже в восемь лет знала, что хочет стать ветеринаром. В США она приехала в 2013 году, в 15 лет.",
    "Она изучала биологию и литературное творчество в Университете Стоуни-Брук, работала в ветеринарных клиниках Нью-Йорка и в 2025 году получила степень доктора ветеринарной медицины в Корнеллском университете.",
    "Она относится к пациентам с сочувствием, мыслит практично и не теряет чувства юмора. Ей важно, чтобы после приёма семья понимала, что происходит с питомцем, и была уверена в плане лечения.",
    "Вне клиники она рассказывает школьникам о животных и общественном здоровье, пробует новые средиземноморские рецепты и ходит на стендап. Персик, кокер-спаниель на фото, приехал с ней из Украины ещё щенком."
  ],

  facts: [
    { label: "Место работы", lines: ["Amor Animal Hospital, Авентура, Флорида"] },
    { label: "Образование", lines: ["Доктор ветеринарной медицины (DVM), Корнеллский университет, 2025", "Бакалавриат, Университет Стоуни-Брук, 2019"] },
    { label: "Языки", lines: ["Русский", "Украинский", "Английский"] }
  ],

  certifications: [
    { name: "Fear Free Certified Veterinary Professional", text: "Обучена снижать страх, тревогу и стресс у животных во время приёма.", by: "Fear Free, 2025", logo: "/logo-fear-free.png" },
    { name: "Certified Peaceful Euthanasia Veterinarian", text: "Обучена поддерживать питомцев и их семьи в конце жизни животного.", by: "Companion Animal Euthanasia Training Academy (CAETA), 2026", logo: "/logo-caeta.png" }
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
    { when: "Август 2026 – настоящее время", role: "Ветеринар, Amor Animal Hospital", text: "Авентура, Флорида" },
    { when: "Февраль 2026 – настоящее время", role: "Ветеринар на замене, Broward County Animal Care", text: "Частичная занятость, Южная Флорида" },
    { when: "Август 2025 – август 2026", role: "Ветеринар, Central Broward Animal Hospital", text: "Плантейшен, Флорида" },
    { when: "Ноябрь 2021 – январь 2024", role: "Студенческая и преподавательская работа, Колледж ветеринарной медицины Корнеллского университета", text: "Студент-ассистент по дерматологии, ассистент преподавателя по анатомии животных и введению в ветеринарную медицину" },
    { when: "Июнь – август 2023", role: "Приглашённый стажёр, Mayhew", text: "Медицина приютов и хирургия в Тбилиси, Грузия" },
    { when: "Январь 2020 – июнь 2021", role: "Ветеринарный техник и ассистент", text: "Prospect Heights Animal Hospital и Sheepshead Bay Veterinary Group, Нью-Йорк" }
  ],

  honors: [
    { name: "SUNY Chancellor's Award for Student Excellence", text: "Награда ректора Университета штата Нью-Йорк, 2025" },
    { name: "Merck Animal Health Scholarship", text: "Стипендия, 2023–2024" },
    { name: "Warnick Scholarship", text: "Стипендия, Корнеллский университет" },
    { name: "Expanding Horizons Grant", text: "Грант Корнеллского университета на проект в Тбилиси" },
    { name: "Phi Beta Kappa", text: "Почётное общество, Университет Стоуни-Брук" }
  ],

  outreach: [
    { name: "День открытых дверей ветеринарного колледжа", text: "Была сопредседателем ежегодного мероприятия Корнелла, которое посетили более 7000 человек" },
    { name: "Veterinary Education Club", text: "Президент клуба, проводила занятия в местных школах" },
    { name: "LITERA: Ukrainian Educational Outreach", text: "Сооснователь. Разговорные онлайн-клубы английского для украинских беженцев и специалистов" },
    { name: "Spectrum of care", text: "Руководила учебным проектом, созданным вместе с Городским университетом Гонконга" }
  ],

  press: [
    { date: "17 августа 2026", title: "Welcome to Amor Animal Hospital", source: "Amor Animal Hospital в Instagram", link: "https://www.instagram.com/p/DcJ-FEBt7KV/" },
    { date: "14 мая 2025", title: "Nine students receive SUNY Chancellor's Awards", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2025/05/nine-students-receive-suny-chancellors-awards" },
    { date: "28 августа 2023", title: "Students in the field: Serving stray dogs in Tbilisi, Georgia", source: "Автор Maryna Mullerman, Cornell College of Veterinary Medicine", link: "https://vet.cornell.edu/news/20230828/students-field-serving-stray-dogs-tbilisi-georgia" },
    { date: "23 августа 2023", title: "Veterinary intern blog: Mayhew in Georgia", source: "Автор Maryna Mullerman, Mayhew", link: "https://themayhew.org/veterinary-intern-blog_mayhew-in_georgia/" },
    { date: "15 апреля 2022", title: "First-year Cornell veterinary student looks to raise awareness about Ukraine", source: "dvm360", link: "https://www.dvm360.com/view/first-year-veterinary-student-at-cornell-looks-to-raise-awareness-about-ukraine" },
    { date: "6 апреля 2022", title: "Talking story with Maryna Mullerman", source: "Интервью на радио, All Things Equal, WHCU", link: "https://alumni.cornell.edu/snack-bar/talking-story-with-maryna-mullerman/" },
    { date: "10 марта 2022", title: "Ukrainian veterinary student looks homeward", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2022/03/ukrainian-veterinary-student-looks-homeward" }
  ],

  invitations: [
    { name: "Пригласить с лекцией", text: "Для ветеринарных школ, колледжей, конференций и общественных организаций. Темы: дерматология, выбор подходящего объёма лечения, медицина приютов за рубежом, путь в профессию.",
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

  words: { hello: "Здравствуйте, доктор Mullerman!", copy: "Скопировать адрес", copied: "Скопировано", selected: "Выделено, нажмите «Копировать»" }
};
