/* Український текст сайту. The Ukrainian text of the site, in the same order as content.js in the main folder.
   When something changes in the English content.js, make the same change here and in ru/content.js. */
const SITE = {
  intro: [
    "Ветеринарна лікарка для собак і котів у Південній Флориді. Дбає про улюбленців і зрозуміло пояснює лікування тим, хто їх любить.",
    "Приймає в клініці Amor Animal Hospital в Авентурі. Розмовляє українською, російською та англійською."
  ],

  about: [
    "Докторка Mullerman виросла в Україні, у дитинстві проводила літо на фермі бабусі й дідуся під Харковом і вже у вісім років знала, що хоче стати ветеринаркою. До США вона приїхала у 2013 році, у 15 років.",
    "Вона вивчала біологію та літературну творчість в Університеті Стоуні-Брук, працювала у ветеринарних клініках Нью-Йорка і у 2025 році здобула ступінь доктора ветеринарної медицини в Корнелльському університеті.",
    "Вона ставиться до пацієнтів зі співчуттям, мислить практично й не втрачає почуття гумору. Для неї важливо, щоб після прийому родина розуміла, що відбувається з улюбленцем, і була впевнена в плані лікування.",
    "Поза клінікою вона розповідає школярам про тварин і громадське здоров'я, пробує нові середземноморські рецепти та ходить на стендап. Персик, кокер-спанієль на фото, приїхав з нею з України ще цуценям."
  ],

  facts: [
    { label: "Місце роботи", lines: ["Amor Animal Hospital, Авентура, Флорида"] },
    { label: "Освіта", lines: ["Доктор ветеринарної медицини (DVM), Корнелльський університет, 2025", "Бакалаврат, Університет Стоуні-Брук, 2019"] },
    { label: "Мови", lines: ["Українська", "Російська", "Англійська"] }
  ],

  certifications: [
    { name: "Fear Free Certified Veterinary Professional", text: "Навчена зменшувати страх, тривогу та стрес у тварин під час прийому.", by: "Fear Free, 2025", logo: "/logo-fear-free.png" },
    { name: "Certified Peaceful Euthanasia Veterinarian", text: "Навчена підтримувати улюбленців та їхні родини наприкінці життя тварини.", by: "Companion Animal Euthanasia Training Academy (CAETA), 2026", logo: "/logo-caeta.png" }
  ],

  interests: [
    { name: "Сімейна ветеринарія", text: "Повсякденна медична допомога улюбленцям з урахуванням життя всієї родини." },
    { name: "Дерматологія", text: "Проблеми шкіри та шерсті. Два роки була студенткою-асистенткою з дерматології в Корнеллі." },
    { name: "Внутрішні хвороби", text: "Робота зі складними та хронічними захворюваннями домашніх тварин." },
    { name: "Робота з різними культурами", text: "Допомога трьома мовами родинам із різних країн." },
    { name: "Викладання", text: "Викладала анатомію тварин і вступ до ветеринарної медицини як асистентка в Корнеллі." },
    { name: "Дослідження", text: "Збирала польові дані для оцінки кількості безпритульних собак у Тбілісі, Грузія." },
    { name: "Публічні виступи", text: "Зустрічі у школах, громадські заходи та радіо." },
    { name: "Консультування", text: "Поради організаціям щодо здоров'я тварин, навчання клієнтів і просвітництва." }
  ],

  experience: [
    { when: "Серпень 2026 – дотепер", role: "Ветеринарна лікарка, Amor Animal Hospital", text: "Авентура, Флорида" },
    { when: "Лютий 2026 – дотепер", role: "Ветеринарна лікарка на заміні, Broward County Animal Care", text: "Часткова зайнятість, Південна Флорида" },
    { when: "Серпень 2025 – серпень 2026", role: "Ветеринарна лікарка, Central Broward Animal Hospital", text: "Плантейшен, Флорида" },
    { when: "Листопад 2021 – січень 2024", role: "Студентська та викладацька робота, Коледж ветеринарної медицини Корнелльського університету", text: "Студентка-асистентка з дерматології, асистентка викладача з анатомії тварин і вступу до ветеринарної медицини" },
    { when: "Червень – серпень 2023", role: "Запрошена стажерка, Mayhew", text: "Медицина притулків і хірургія в Тбілісі, Грузія" },
    { when: "Січень 2020 – червень 2021", role: "Ветеринарна технікиня та асистентка", text: "Prospect Heights Animal Hospital і Sheepshead Bay Veterinary Group, Нью-Йорк" }
  ],

  honors: [
    { name: "SUNY Chancellor's Award for Student Excellence", text: "Нагорода канцлера Університету штату Нью-Йорк, 2025" },
    { name: "Merck Animal Health Scholarship", text: "Стипендія, 2023–2024" },
    { name: "Warnick Scholarship", text: "Стипендія, Корнелльський університет" },
    { name: "Expanding Horizons Grant", text: "Грант Корнелльського університету на проєкт у Тбілісі" },
    { name: "Phi Beta Kappa", text: "Почесне товариство, Університет Стоуні-Брук" }
  ],

  outreach: [
    { name: "День відкритих дверей ветеринарного коледжу", text: "Була співголовою щорічного заходу Корнелла, який відвідали понад 7000 людей" },
    { name: "Veterinary Education Club", text: "Президентка клубу, проводила заняття в місцевих школах" },
    { name: "LITERA: Ukrainian Educational Outreach", text: "Співзасновниця. Розмовні онлайн-клуби англійської для українських біженців і фахівців" },
    { name: "Spectrum of care", text: "Керувала навчальним проєктом, створеним разом із Міським університетом Гонконгу" }
  ],

  press: [
    { date: "17 серпня 2026", title: "Welcome to Amor Animal Hospital", source: "Amor Animal Hospital в Instagram", link: "https://www.instagram.com/p/DcJ-FEBt7KV/" },
    { date: "14 травня 2025", title: "Nine students receive SUNY Chancellor's Awards", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2025/05/nine-students-receive-suny-chancellors-awards" },
    { date: "28 серпня 2023", title: "Students in the field: Serving stray dogs in Tbilisi, Georgia", source: "Авторка Maryna Mullerman, Cornell College of Veterinary Medicine", link: "https://vet.cornell.edu/news/20230828/students-field-serving-stray-dogs-tbilisi-georgia" },
    { date: "23 серпня 2023", title: "Veterinary intern blog: Mayhew in Georgia", source: "Авторка Maryna Mullerman, Mayhew", link: "https://themayhew.org/veterinary-intern-blog_mayhew-in_georgia/" },
    { date: "15 квітня 2022", title: "First-year Cornell veterinary student looks to raise awareness about Ukraine", source: "dvm360", link: "https://www.dvm360.com/view/first-year-veterinary-student-at-cornell-looks-to-raise-awareness-about-ukraine" },
    { date: "6 квітня 2022", title: "Talking story with Maryna Mullerman", source: "Інтерв'ю на радіо, All Things Equal, WHCU", link: "https://alumni.cornell.edu/snack-bar/talking-story-with-maryna-mullerman/" },
    { date: "10 березня 2022", title: "Ukrainian veterinary student looks homeward", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2022/03/ukrainian-veterinary-student-looks-homeward" }
  ],

  invitations: [
    { name: "Запросити з лекцією", text: "Для ветеринарних шкіл, коледжів, конференцій і громадських організацій. Теми: дерматологія, вибір відповідного обсягу лікування, медицина притулків за кордоном, шлях у професію.",
      button: "Запросити виступити", subject: "Запрошення прочитати лекцію",
      questions: ["Організація:", "Тема й аудиторія:", "Дата й місце (або онлайн):"] },
    { name: "Консультація щодо проєкту", text: "Для організацій, яким потрібен погляд практикуючої ветеринарної лікарки на здоров'я тварин, навчання клієнтів, дослідження чи просвітництво.",
      button: "Обговорити проєкт", subject: "Запит на консультацію",
      questions: ["Організація:", "Про що проєкт:", "Терміни:"] },
    { name: "Інша ідея", text: "Зустрічі у школах, інтерв'ю, спільні дослідження та будь-які інші ідеї теж вітаються.",
      button: "Написати", subject: "Повідомлення з вашого сайту",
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

  words: { hello: "Вітаю, докторко Mullerman!", copy: "Скопіювати адресу", copied: "Скопійовано", selected: "Виділено, натисніть «Копіювати»" }
};
