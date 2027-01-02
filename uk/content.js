/* Український текст сайту. The Ukrainian text of the site, in the same order as content.js in the main folder.
   When something changes in the English content.js, make the same change here and in ru/content.js. */
const SITE = {
  intro: [
    "Ветеринарна лікарка для собак і котів у Південній Флориді. Дбає про улюбленців і зрозуміло пояснює лікування тим, хто їх любить.",
    "Приймає в клініці Amor Animal Hospital в Авентурі. Розмовляє українською, російською та англійською."
  ],

  about: [
    "Докторка Марина Муллерман – ветеринарна лікарка в Авентурі, Флорида. Вона розмовляє українською та російською і з відзнакою закінчила Коледж ветеринарної медицини Корнелльського університету, що входить до Ліги плюща.",
    "Вона виросла в Україні, у дитинстві проводила літо на фермі бабусі й дідуся під Харковом і вже у вісім років знала, що хоче стати ветеринаркою. До США вона переїхала у 2013 році.",
    "Вона вивчала біологію та літературну творчість в Університеті Стоуні-Брук і здобула ступінь доктора ветеринарної медицини в Корнелльському університеті.",
    "Вона ставиться до пацієнтів зі співчуттям, мислить практично й не втрачає почуття гумору. Для неї важливо, щоб після прийому родина розуміла, що відбувається з улюбленцем, і була впевнена в плані лікування.",
    "Поза клінікою вона розповідає школярам про тварин і громадське здоров'я, пробує нові середземноморські рецепти та ходить на стендап. Персик, кокер-спанієль на фото, приїхав з нею з України ще цуценям."
  ],

  facts: [
    { label: "Місце роботи", lines: ["Amor Animal Hospital, Авентура, Флорида"] },
    { label: "Освіта", lines: ["Доктор ветеринарної медицини (DVM), Корнелльський університет", "Бакалаврат, Університет Стоуні-Брук"] },
    { label: "Мови", lines: ["Українська", "Російська", "Англійська"] }
  ],

  certifications: [
    { name: "Fear Free Certified Veterinary Professional", text: "Навчена зменшувати страх, тривогу та стрес у тварин під час прийому.", by: "Fear Free", logo: "/logo-fear-free.png" },
    { name: "Certified Peaceful Euthanasia Veterinarian", text: "Навчена підтримувати улюбленців та їхні родини наприкінці життя тварини.", by: "Companion Animal Euthanasia Training Academy (CAETA)", logo: "/logo-caeta.png" }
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
    { when: "Із серпня 2026 року", role: "Ветеринарна лікарка, Amor Animal Hospital", text: "Авентура, Флорида" },
    { role: "Ветеринарна лікарка на заміні, Broward County Animal Care", text: "Часткова зайнятість, Південна Флорида" },
    { role: "Ветеринарна лікарка, Central Broward Animal Hospital", text: "Плантейшен, Флорида" },
    { role: "Студентська та викладацька робота, Коледж ветеринарної медицини Корнелльського університету", text: "Студентка-асистентка з дерматології, асистентка викладача з анатомії тварин і вступу до ветеринарної медицини" },
    { role: "Запрошена стажерка, Mayhew", text: "Медицина притулків і хірургія в Тбілісі, Грузія" }
  ],

  honors: [
    { name: "SUNY Chancellor's Award for Student Excellence", text: "Нагорода канцлера Університету штату Нью-Йорк" },
    { name: "Merck Animal Health Scholarship", text: "Стипендія" },
    { name: "Warnick Scholarship", text: "Стипендія, Корнелльський університет" },
    { name: "Expanding Horizons Grant", text: "Грант Корнелльського університету на проєкт у Тбілісі" },
    { name: "Phi Beta Kappa", text: "Почесне товариство, Університет Стоуні-Брук" }
  ],

  outreach: [
    { name: "День відкритих дверей ветеринарного коледжу", text: "Була співголовою щорічного заходу Корнелла, який відвідали понад 7000 людей" },
    { name: "Veterinary Education Club", text: "Президентка клубу, проводила заняття в місцевих школах" },
    { name: "LITERA: Ukrainian Educational Outreach", text: "Співзасновниця. Розмовні онлайн-клуби англійської для українських біженців і фахівців" },
    { name: "Spectrum of Care", text: "Керувала навчальним проєктом, створеним разом із Міським університетом Гонконгу" }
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
    { title: "Students in the Field: Serving Stray Dogs in Tbilisi, Georgia", source: "Авторка Марина Муллерман, Cornell College of Veterinary Medicine", link: "https://vet.cornell.edu/news/20230828/students-field-serving-stray-dogs-tbilisi-georgia" },
    { title: "Veterinary Intern Blog: Mayhew in Georgia", source: "Авторка Марина Муллерман, Mayhew", link: "https://themayhew.org/veterinary-intern-blog_mayhew-in_georgia/" },
    { title: "First-Year Cornell Veterinary Student Looks to Raise Awareness About Ukraine", source: "dvm360", link: "https://www.dvm360.com/view/first-year-veterinary-student-at-cornell-looks-to-raise-awareness-about-ukraine" },
    { title: "Talking Story with Maryna Mullerman", source: "Інтерв'ю на радіо, All Things Equal, WHCU", link: "https://alumni.cornell.edu/snack-bar/talking-story-with-maryna-mullerman/" },
    { title: "Ukrainian Veterinary Student Looks Homeward", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2022/03/ukrainian-veterinary-student-looks-homeward" }
  ],

  invitations: [
    { name: "Запросити як лекторку", text: "Для ветеринарних шкіл, коледжів, конференцій і громадських організацій. Теми: дерматологія, вибір відповідного обсягу лікування, медицина притулків за кордоном, шлях у професію.",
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

  words: { hello: "Вітаю, докторко Муллерман!", copy: "Скопіювати адресу", copied: "Скопійовано", selected: "Виділено, натисніть «Копіювати»", stars: "П’ять зірок із п’яти", full: "Читати весь відгук" }
};
