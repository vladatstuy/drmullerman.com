/* All the text on the site that changes over time lives in this file.
   To update: edit the words between the quotes, save, and upload.
   To add an entry: copy a whole { ... }, line, paste it, and change the words.
   Newest entries go first. */
const SITE = {
  intro: [
    "Small animal veterinarian in South Florida, caring for pets and explaining that care clearly to the people who love them.",
    "She sees patients at Amor Animal Hospital in Aventura and speaks English, Ukrainian and Russian."
  ],

  about: [
    "Dr. Maryna Mullerman is a Russian and Ukrainian speaking veterinarian in Aventura, Florida, who graduated with honors from Cornell University College of Veterinary Medicine, an Ivy League veterinary school.",
    "She grew up in Ukraine, spent childhood summers on her grandparents' farm near Kharkiv, and knew by the age of eight that she wanted to be a veterinarian. She moved to the United States in 2013.",
    "She studied biology and creative writing at Stony Brook University and earned her Doctor of Veterinary Medicine from Cornell University.",
    "Her approach is compassionate and practical, with a sense of humor. She wants families to leave an appointment understanding what is happening with their pet and confident in the plan.",
    "Outside the clinic she visits schools to talk about animals and public health, tries new Mediterranean recipes, and goes to live comedy. Persik, the cocker spaniel in the photo, came with her from Ukraine as a puppy."
  ],

  facts: [
    { label: "Current Practice", lines: ["Amor Animal Hospital, Aventura, Florida"] },
    { label: "Education", lines: ["Doctor of Veterinary Medicine, Cornell University", "Undergraduate Degree, Stony Brook University"] },
    { label: "Languages", lines: ["English", "Українська (Ukrainian)", "Русский (Russian)"] }
  ],

  certifications: [
    { name: "Fear Free Certified Veterinary Professional", text: "Trained to reduce fear, anxiety and stress during veterinary visits.", by: "Fear Free", logo: "logo-fear-free.png" },
    { name: "Certified Peaceful Euthanasia Veterinarian", text: "Trained to support pets and families through end-of-life care.", by: "Companion Animal Euthanasia Training Academy (CAETA)", logo: "logo-caeta.png" }
  ],

  interests: [
    { name: "Veterinary Family Medicine", text: "Primary care for pets that takes the whole household into account." },
    { name: "Dermatology", text: "Skin and coat problems, building on two years as a dermatology student assistant at Cornell." },
    { name: "Internal Medicine", text: "Working through complex and long-term illness in companion animals." },
    { name: "Multicultural Practice", text: "Care in three languages for families from many backgrounds." },
    { name: "Teaching", text: "Taught animal anatomy and introductory veterinary medicine as a Cornell teaching assistant." },
    { name: "Research", text: "Collected field data for a population assessment of stray dogs in Tbilisi, Georgia." },
    { name: "Public Speaking", text: "School visits, community events and radio." },
    { name: "Consulting", text: "Advising on animal health, client education and outreach." }
  ],

  experience: [
    { when: "Since August 2026", role: "Veterinarian, Amor Animal Hospital", text: "Aventura, Florida" },
    { role: "Relief Veterinarian, Broward County Animal Care", text: "Part-time, South Florida" },
    { role: "Veterinarian, Central Broward Animal Hospital", text: "Plantation, Florida" },
    { role: "Student and Teaching Roles, Cornell University College of Veterinary Medicine", text: "Dermatology student assistant, and teaching assistant in animal anatomy and introduction to veterinary medicine" },
    { role: "Visiting Scholar, Mayhew", text: "Shelter medicine and surgery in Tbilisi, Georgia" }
  ],

  honors: [
    { name: "SUNY Chancellor's Award for Student Excellence", text: "State University of New York" },
    { name: "Merck Animal Health Scholarship", text: "" },
    { name: "Warnick Scholarship", text: "Cornell University" },
    { name: "Expanding Horizons Grant", text: "Cornell University, for the Tbilisi project" },
    { name: "Phi Beta Kappa", text: "Stony Brook University" }
  ],

  outreach: [
    { name: "Veterinary Open House", text: "Co-chaired Cornell's annual event, which drew more than 7,000 visitors" },
    { name: "Veterinary Education Club", text: "President, leading events in local schools" },
    { name: "LITERA: Ukrainian Educational Outreach", text: "Co-founder. Online English-speaking clubs for Ukrainian refugees and professionals" },
    { name: "Spectrum of Care", text: "Led a teaching project developed with City University of Hong Kong" }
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
    { title: "Welcome to Amor Animal Hospital", source: "Amor Animal Hospital on Instagram", link: "https://www.instagram.com/p/DcJ-FEBt7KV/" },
    { title: "Nine Students Receive SUNY Chancellor's Awards", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2025/05/nine-students-receive-suny-chancellors-awards" },
    { title: "Students in the Field: Serving Stray Dogs in Tbilisi, Georgia", source: "By Maryna Mullerman, Cornell College of Veterinary Medicine", link: "https://vet.cornell.edu/news/20230828/students-field-serving-stray-dogs-tbilisi-georgia" },
    { title: "Veterinary Intern Blog: Mayhew in Georgia", source: "By Maryna Mullerman, Mayhew", link: "https://themayhew.org/veterinary-intern-blog_mayhew-in_georgia/" },
    { title: "First-Year Cornell Veterinary Student Looks to Raise Awareness About Ukraine", source: "dvm360", link: "https://www.dvm360.com/view/first-year-veterinary-student-at-cornell-looks-to-raise-awareness-about-ukraine" },
    { title: "Talking Story with Maryna Mullerman", source: "Radio interview, All Things Equal, WHCU", link: "https://alumni.cornell.edu/snack-bar/talking-story-with-maryna-mullerman/" },
    { title: "Ukrainian Veterinary Student Looks Homeward", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2022/03/ukrainian-veterinary-student-looks-homeward" }
  ],

  /* Each card opens an email to the address below, with this subject and these questions already filled in. */
  invitations: [
    { name: "Invite as a Guest Lecturer", text: "For veterinary schools, colleges, conferences and community groups. Ask about dermatology, spectrum of care, shelter medicine abroad or the path into veterinary medicine.",
      button: "Invite Her to Speak", subject: "Guest Lecture Invitation",
      questions: ["Organization:", "Topic and audience:", "Date and location (or online):"] },
    { name: "Consult on a Project", text: "For organizations that want a practicing veterinarian's view on animal health, client education, research or outreach.",
      button: "Start a Project", subject: "Consulting Inquiry",
      questions: ["Organization:", "What the project is about:", "Timeline:"] },
    { name: "Something Else in Mind", text: "School visits, interviews, research collaborations and ideas that don't fit a category are welcome too.",
      button: "Send a Note", subject: "Hello from Your Website",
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

  words: { hello: "Hello Dr. Mullerman,", copy: "Copy Email Address", copied: "Copied", selected: "Selected, press copy", stars: "Five stars out of five", full: "Read the full review" }
};
