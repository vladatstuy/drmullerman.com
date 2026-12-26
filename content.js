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
    "Dr. Mullerman grew up in Ukraine, spent childhood summers on her grandparents' farm near Kharkiv, and knew by the age of eight that she wanted to be a veterinarian. She came to the United States in 2013, at 15.",
    "She studied biology and creative writing at Stony Brook University, worked in small animal practices in New York City, and earned her Doctor of Veterinary Medicine from Cornell University in 2025.",
    "Her approach is compassionate and practical, with a sense of humor. She wants families to leave an appointment understanding what is happening with their pet and confident in the plan.",
    "Outside the clinic she visits schools to talk about animals and public health, tries new Mediterranean recipes, and goes to live comedy. Persik, the cocker spaniel in the photo, came with her from Ukraine as a puppy."
  ],

  facts: [
    { label: "Current practice", lines: ["Amor Animal Hospital, Aventura, Florida"] },
    { label: "Education", lines: ["Doctor of Veterinary Medicine, Cornell University, 2025", "Undergraduate degree, Stony Brook University, 2019"] },
    { label: "Languages", lines: ["English", "Українська (Ukrainian)", "Русский (Russian)"] }
  ],

  certifications: [
    { name: "Fear Free Certified Veterinary Professional", text: "Trained to reduce fear, anxiety and stress during veterinary visits.", by: "Fear Free, 2025", logo: "logo-fear-free.png" },
    { name: "Certified Peaceful Euthanasia Veterinarian", text: "Trained to support pets and families through end-of-life care.", by: "Companion Animal Euthanasia Training Academy (CAETA), 2026", logo: "logo-caeta.png" }
  ],

  interests: [
    { name: "Veterinary family medicine", text: "Primary care for pets that takes the whole household into account." },
    { name: "Dermatology", text: "Skin and coat problems, building on two years as a dermatology student assistant at Cornell." },
    { name: "Internal medicine", text: "Working through complex and long-term illness in companion animals." },
    { name: "Multicultural practice", text: "Care in three languages for families from many backgrounds." },
    { name: "Teaching", text: "Taught animal anatomy and introductory veterinary medicine as a Cornell teaching assistant." },
    { name: "Research", text: "Collected field data for a population assessment of stray dogs in Tbilisi, Georgia." },
    { name: "Public speaking", text: "School visits, community events and radio." },
    { name: "Consulting", text: "Advising on animal health, client education and outreach." }
  ],

  experience: [
    { when: "Aug 2026 to present", role: "Veterinarian, Amor Animal Hospital", text: "Aventura, Florida" },
    { when: "Feb 2026 to present", role: "Relief veterinarian, Broward County Animal Care", text: "Part-time, South Florida" },
    { when: "Aug 2025 to Aug 2026", role: "Veterinarian, Central Broward Animal Hospital", text: "Plantation, Florida" },
    { when: "Nov 2021 to Jan 2024", role: "Student and teaching roles, Cornell University College of Veterinary Medicine", text: "Dermatology student assistant, and teaching assistant in animal anatomy and introduction to veterinary medicine" },
    { when: "Jun to Aug 2023", role: "Visiting scholar, Mayhew", text: "Shelter medicine and surgery in Tbilisi, Georgia" },
    { when: "Jan 2020 to Jun 2021", role: "Veterinary technician and assistant", text: "Prospect Heights Animal Hospital and Sheepshead Bay Veterinary Group, New York City" }
  ],

  honors: [
    { name: "SUNY Chancellor's Award for Student Excellence", text: "2025" },
    { name: "Merck Animal Health Scholarship", text: "2023–2024" },
    { name: "Warnick Scholarship", text: "Cornell University" },
    { name: "Expanding Horizons Grant", text: "Cornell University, for the Tbilisi project" },
    { name: "Phi Beta Kappa", text: "Stony Brook University" }
  ],

  outreach: [
    { name: "Veterinary Open House", text: "Co-chaired Cornell's annual event, which drew more than 7,000 visitors" },
    { name: "Veterinary Education Club", text: "President, leading events in local schools" },
    { name: "LITERA: Ukrainian Educational Outreach", text: "Co-founder. Online English-speaking clubs for Ukrainian refugees and professionals" },
    { name: "Spectrum of care", text: "Led a teaching project developed with City University of Hong Kong" }
  ],

  press: [
    { date: "Aug 17, 2026", title: "Welcome to Amor Animal Hospital", source: "Amor Animal Hospital on Instagram", link: "https://www.instagram.com/p/DcJ-FEBt7KV/" },
    { date: "May 14, 2025", title: "Nine students receive SUNY Chancellor's Awards", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2025/05/nine-students-receive-suny-chancellors-awards" },
    { date: "Aug 28, 2023", title: "Students in the field: Serving stray dogs in Tbilisi, Georgia", source: "By Maryna Mullerman, Cornell College of Veterinary Medicine", link: "https://vet.cornell.edu/news/20230828/students-field-serving-stray-dogs-tbilisi-georgia" },
    { date: "Aug 23, 2023", title: "Veterinary intern blog: Mayhew in Georgia", source: "By Maryna Mullerman, Mayhew", link: "https://themayhew.org/veterinary-intern-blog_mayhew-in_georgia/" },
    { date: "Apr 15, 2022", title: "First-year Cornell veterinary student looks to raise awareness about Ukraine", source: "dvm360", link: "https://www.dvm360.com/view/first-year-veterinary-student-at-cornell-looks-to-raise-awareness-about-ukraine" },
    { date: "Apr 6, 2022", title: "Talking story with Maryna Mullerman", source: "Radio interview, All Things Equal, WHCU", link: "https://alumni.cornell.edu/snack-bar/talking-story-with-maryna-mullerman/" },
    { date: "Mar 10, 2022", title: "Ukrainian veterinary student looks homeward", source: "Cornell Chronicle", link: "https://news.cornell.edu/stories/2022/03/ukrainian-veterinary-student-looks-homeward" }
  ],

  /* Each card opens an email to the address below, with this subject and these questions already filled in. */
  invitations: [
    { name: "Invite a guest lecture", text: "For veterinary schools, colleges, conferences and community groups. Ask about dermatology, spectrum of care, shelter medicine abroad or the path into veterinary medicine.",
      button: "Invite her to speak", subject: "Guest lecture invitation",
      questions: ["Organization:", "Topic and audience:", "Date and location (or online):"] },
    { name: "Consult on a project", text: "For organizations that want a practicing veterinarian's view on animal health, client education, research or outreach.",
      button: "Start a project", subject: "Consulting inquiry",
      questions: ["Organization:", "What the project is about:", "Timeline:"] },
    { name: "Something else in mind", text: "School visits, interviews, research collaborations and ideas that don't fit a category are welcome too.",
      button: "Send a note", subject: "Hello from your website",
      questions: [] }
  ],

  contact: {
    email: "mullerman.dvm@gmail.com",
    linkedin: "https://www.linkedin.com/in/mmullerman/",
    clinic: "Amor Animal Hospital",
    address: "20305 Biscayne Blvd., Aventura, FL 33180",
    phone: "305-974-5510",
    booking: "https://www.amorhospital.com/book-appointment/"
  }
};
