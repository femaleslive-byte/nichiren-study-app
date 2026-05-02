/* ============================================
   True Buddhism Study — Data
   All video, quiz, and temple content
   ============================================ */

// --- History of Buddhism ---
const HISTORY_DATA = [
    {
        id: "history-1",
        title: "History of Buddhism",
        youtubeId: "c-olNrfYBq0",
        topics: [],
        quiz: [
            {
                question: "Where did Shakyamuni Buddha first expound his teachings?",
                type: "multiple",
                options: ["China", "Japan", "India", "Tibet"],
                answer: 2
            },
            {
                question: "What is the highest teaching expounded by Shakyamuni Buddha?",
                type: "multiple",
                options: ["The Flower Garland Sutra", "The Lotus Sutra", "The Nirvana Sutra", "The Amida Sutra"],
                answer: 1
            },
            {
                question: "Hinayana Buddhism focuses primarily on individual salvation.",
                type: "truefalse",
                answer: true
            },
            {
                question: "During which period did Nichiren Daishonin make his advent?",
                type: "multiple",
                options: ["Former Day of the Law", "Middle Day of the Law", "Latter Day of the Law (Mappo)", "During Shakyamuni's Lifetime"],
                answer: 2
            },
            {
                question: "Buddhism spread from India to China and then to which country?",
                type: "multiple",
                options: ["Korea only", "Japan directly", "China to Korea to Japan", "Tibet to Japan"],
                answer: 2
            },
            {
                question: "The Former Day of the Law lasted approximately how many years after Shakyamuni's passing?",
                type: "multiple",
                options: ["500 years", "1,000 years", "1,500 years", "2,000 years"],
                answer: 1
            },
            {
                question: "Mahayana Buddhism emphasizes the salvation of all people.",
                type: "truefalse",
                answer: true
            },
            {
                question: "Who is the True Buddha of the Latter Day of the Law according to Nichiren Shoshu?",
                type: "multiple",
                options: ["Shakyamuni Buddha", "Amida Buddha", "Nichiren Daishonin", "Maitreya Buddha"],
                answer: 2
            }
        ]
    }
];

// --- Basic Terminology ---
const TERMINOLOGY_DATA = [
    {
        id: "term-1",
        title: "Basic Terminology Part 1",
        youtubeId: "7u8Mzy2oWPE",
        topics: [
            "Attaining Buddhahood in One's Present Form",
            "Attainment of Buddhahood in the Inconceivably Remote Past",
            "Attainment of Buddhahood of Insentient Beings",
            "Bodhisattva Jogyo",
            "Bodhisattvas of the Earth"
        ],
        quiz: [
            {
                question: "What does 'Attaining Buddhahood in One's Present Form' mean?",
                type: "multiple",
                options: [
                    "Becoming a Buddha only after death",
                    "Attaining Buddhahood in this lifetime without changing one's form",
                    "Transforming into a different being to achieve enlightenment",
                    "Achieving Buddhahood only through many lifetimes of practice"
                ],
                answer: 1
            },
            {
                question: "Bodhisattva Jogyo is the leader of the Bodhisattvas of the Earth.",
                type: "truefalse",
                answer: true
            },
            {
                question: "Who are the Bodhisattvas of the Earth?",
                type: "multiple",
                options: [
                    "Bodhisattvas who appear in the Latter Day of the Law to propagate the True Law",
                    "Bodhisattvas who only existed during Shakyamuni's time",
                    "Heavenly deities who protect Buddhism",
                    "Historical figures from India"
                ],
                answer: 0
            },
            {
                question: "The 'Attainment of Buddhahood of Insentient Beings' teaches that even plants and trees can attain Buddhahood.",
                type: "truefalse",
                answer: true
            },
            {
                question: "'Attainment of Buddhahood in the Inconceivably Remote Past' refers to whose original enlightenment?",
                type: "multiple",
                options: [
                    "Shakyamuni Buddha's enlightenment under the Bodhi tree",
                    "Nichiren Daishonin's enlightenment in the infinite past of kuon-ganjo",
                    "T'ien-t'ai's enlightenment in China",
                    "Nikko Shonin's enlightenment"
                ],
                answer: 1
            },
            {
                question: "Bodhisattva Jogyo is identified as the original identity of which figure?",
                type: "multiple",
                options: [
                    "Shakyamuni Buddha",
                    "Nikko Shonin",
                    "Nichiren Daishonin",
                    "Maitreya"
                ],
                answer: 2
            }
        ]
    },
    {
        id: "term-2",
        title: "Basic Terminology Part 2",
        youtubeId: "yHT5ekppU74",
        topics: [
            "Buddha with the Property of Intrinsically Perfect Wisdom",
            "Buddhism of the Harvest",
            "Buddhism of the Sowing",
            "Capacity",
            "Changing Poison into Medicine",
            "Common Mortal's Faith is the Ultimate Life State",
            "Comparative Truth and Absolute Truth",
            "Comparison Between Buddhist and Non-Buddhist Teachings",
            "Comparison Between Mahayana and Hinayana Buddhism"
        ],
        quiz: [
            {
                question: "What is the 'Buddhism of the Sowing'?",
                type: "multiple",
                options: [
                    "Shakyamuni's teachings from India",
                    "The Buddhism of Nichiren Daishonin that plants the seed of Buddhahood",
                    "A form of agricultural Buddhism",
                    "Teachings from the Middle Day of the Law"
                ],
                answer: 1
            },
            {
                question: "'Changing Poison into Medicine' means transforming earthly desires and suffering into causes for enlightenment.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What does 'Capacity' refer to in Nichiren Shoshu Buddhism?",
                type: "multiple",
                options: [
                    "The physical size of a temple",
                    "The ability of people to understand and receive Buddhist teachings",
                    "The number of members in a congregation",
                    "The amount of offerings one can make"
                ],
                answer: 1
            },
            {
                question: "The 'Buddhism of the Harvest' refers to whose teachings?",
                type: "multiple",
                options: [
                    "Nichiren Daishonin's teachings",
                    "T'ien-t'ai's teachings",
                    "Shakyamuni Buddha's teachings",
                    "Nikko Shonin's teachings"
                ],
                answer: 2
            },
            {
                question: "'Common Mortal's Faith is the Ultimate Life State' teaches that a common mortal with faith in the Gohonzon can attain the highest life state.",
                type: "truefalse",
                answer: true
            },
            {
                question: "In the Fivefold Comparison, which comparison is the highest?",
                type: "multiple",
                options: [
                    "Buddhist vs. non-Buddhist teachings",
                    "Mahayana vs. Hinayana",
                    "Buddhism of the Sowing vs. the Harvest",
                    "True vs. Provisional Mahayana"
                ],
                answer: 2
            }
        ]
    },
    {
        id: "term-3",
        title: "Basic Terminology Part 3",
        youtubeId: "zw9lObdjLuk",
        topics: [
            "Threefold Secret Teaching",
            "Transmigration of the Six Paths",
            "True Buddha of Time Without Beginning",
            "True Cause",
            "True Entity of All Phenomena",
            "True High Sanctuary and Relative High Sanctuary",
            "True Object of Worship",
            "Two Transfer Documents",
            "Uncreated and Unadorned Three Enlightened Properties",
            "Votary of the Lotus Sutra",
            "Without Beginning or End",
            "Women's Attainment of Buddhahood"
        ],
        quiz: [
            {
                question: "Who is the 'True Buddha of Time Without Beginning'?",
                type: "multiple",
                options: [
                    "Shakyamuni Buddha",
                    "Amida Buddha",
                    "Nichiren Daishonin",
                    "Bodhisattva Jogyo"
                ],
                answer: 2
            },
            {
                question: "The 'Transmigration of the Six Paths' refers to the cycle of birth and death through six states of existence.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What is the 'True Object of Worship' in Nichiren Shoshu?",
                type: "multiple",
                options: [
                    "A statue of Shakyamuni Buddha",
                    "The Dai-Gohonzon of the High Sanctuary",
                    "A painting of Amida Buddha",
                    "The Bodhi tree"
                ],
                answer: 1
            },
            {
                question: "The 'Two Transfer Documents' were written by Nichiren Daishonin and entrusted to whom?",
                type: "multiple",
                options: [
                    "Nikkō Shonin",
                    "Nichimoku Shonin",
                    "Shijo Kingo",
                    "Nanjo Tokimitsu"
                ],
                answer: 0
            },
            {
                question: "Nichiren Shoshu teaches that women cannot attain Buddhahood.",
                type: "truefalse",
                answer: false
            },
            {
                question: "What does 'True Cause' refer to?",
                type: "multiple",
                options: [
                    "The cause of suffering",
                    "Nam-Myoho-Renge-Kyo as the seed of Buddhahood",
                    "The four noble truths",
                    "Karma from past lives"
                ],
                answer: 1
            },
            {
                question: "The 'Votary of the Lotus Sutra' in the Latter Day of the Law is Nichiren Daishonin.",
                type: "truefalse",
                answer: true
            }
        ]
    },
    {
        id: "term-4",
        title: "Basic Terminology Part 4",
        youtubeId: "EIjlZ11qhEw",
        topics: [
            "Five Practices",
            "Fivefold Comparison",
            "Follow the Law, Not a Person",
            "Four Kinds of Lands",
            "Four Powers",
            "Four Stages of Faith and Five Stages of Practice",
            "Four Stages of Rise and Fall",
            "Fourteen Slanders",
            "From the Cause of Practice to the Effect of Buddhahood",
            "Fusion of Objective Reality and Subjective Wisdom"
        ],
        quiz: [
            {
                question: "What does 'Follow the Law, Not a Person' mean?",
                type: "multiple",
                options: [
                    "Follow civil law above religious teachings",
                    "Base one's faith on the correct Law rather than on a particular individual",
                    "Always follow the priest's personal opinions",
                    "Ignore all religious leaders"
                ],
                answer: 1
            },
            {
                question: "How many slanders are enumerated in the 'Fourteen Slanders'?",
                type: "multiple",
                options: ["10", "12", "14", "16"],
                answer: 2
            },
            {
                question: "'Fusion of Objective Reality and Subjective Wisdom' describes the unity of the Gohonzon and the believer's faith.",
                type: "truefalse",
                answer: true
            },
            {
                question: "The 'Four Powers' include the power of the Buddha, the power of the Law, the power of faith, and what else?",
                type: "multiple",
                options: [
                    "The power of money",
                    "The power of practice",
                    "The power of nature",
                    "The power of intellect"
                ],
                answer: 1
            },
            {
                question: "The 'Fivefold Comparison' is a method of comparing teachings to determine their relative depth and validity.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What are the 'Four Stages of Rise and Fall'?",
                type: "multiple",
                options: [
                    "Stages of a person's career",
                    "The cyclical stages of prosperity and decline of Buddhism",
                    "Four seasons of nature",
                    "Stages of meditation practice"
                ],
                answer: 1
            }
        ]
    },
    {
        id: "term-5",
        title: "Basic Terminology Part 5",
        youtubeId: "imW6YDWIZTA",
        topics: [
            "General and Specific Ways of Interpretation",
            "Good Influences and Evil Influences",
            "Great Law of the Sowing Hidden in the Depths of the Lotus Sutra",
            "Great Purpose of All Buddhas for Making their Advent",
            "Guardian Deities",
            "Heritage of the Law",
            "Immutable Karma and Mutable Karma",
            "Infinite Past of Kuon-ganjo is Equal to the Latter Day of the Law",
            "Karma"
        ],
        quiz: [
            {
                question: "What is the 'Heritage of the Law'?",
                type: "multiple",
                options: [
                    "A financial inheritance from the temple",
                    "The unbroken transmission of the essence of Buddhism from master to disciple",
                    "A collection of ancient scrolls",
                    "The heritage of Japanese culture"
                ],
                answer: 1
            },
            {
                question: "Guardian Deities protect those who practice the True Law.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What is the 'Great Purpose of All Buddhas for Making their Advent'?",
                type: "multiple",
                options: [
                    "To accumulate wealth for temples",
                    "To enable all people to attain Buddhahood",
                    "To establish political power",
                    "To build monasteries"
                ],
                answer: 1
            },
            {
                question: "What does 'Immutable Karma' mean?",
                type: "multiple",
                options: [
                    "Karma that can easily be changed",
                    "Karma that is extremely difficult to change",
                    "Karma that does not exist",
                    "Karma from future lives"
                ],
                answer: 1
            },
            {
                question: "The 'Great Law of the Sowing Hidden in the Depths of the Lotus Sutra' is Nam-Myoho-Renge-Kyo.",
                type: "truefalse",
                answer: true
            },
            {
                question: "'Kuon-ganjo' refers to what concept?",
                type: "multiple",
                options: [
                    "The recent past",
                    "The infinite past — time without beginning",
                    "The future age",
                    "A specific date in Japanese history"
                ],
                answer: 1
            }
        ]
    },
    {
        id: "term-6",
        title: "Basic Terminology Part 6",
        youtubeId: "EY_3D86SF2g",
        topics: [
            "Kosen-rufu",
            "Law Transmitted as the Essence of the Lotus Sutra",
            "Lessening One's Karmic Retribution",
            "Lotus Sutra of the Text, Meaning, and Intent",
            "Magnificently Adorned and Sublime Appearance",
            "Making Offerings",
            "Many in Body, One in Mind",
            "Master and Disciple Relationship",
            "Meaning Hidden in the Depths",
            "Mutual Possession of the Ten Worlds"
        ],
        quiz: [
            {
                question: "What is 'Kosen-rufu'?",
                type: "multiple",
                options: [
                    "A type of meditation",
                    "The widespread propagation of the True Law throughout the world",
                    "A temple ceremony",
                    "A historical battle"
                ],
                answer: 1
            },
            {
                question: "'Many in Body, One in Mind' means practitioners unite in faith while maintaining their individuality.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What does 'Mutual Possession of the Ten Worlds' mean?",
                type: "multiple",
                options: [
                    "Each of the Ten Worlds contains all Ten Worlds within itself",
                    "The Ten Worlds exist in separate dimensions",
                    "Only Buddhas possess all Ten Worlds",
                    "The Ten Worlds are experienced one at a time only"
                ],
                answer: 0
            },
            {
                question: "'Lessening One's Karmic Retribution' means that through faith and practice one can reduce the severity of one's karma.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What is the importance of the 'Master and Disciple Relationship' in Nichiren Shoshu?",
                type: "multiple",
                options: [
                    "It is merely ceremonial",
                    "It is the foundation for the correct transmission of the Law",
                    "It is only important for priests",
                    "It ended with Nichiren Daishonin's passing"
                ],
                answer: 1
            },
            {
                question: "The 'Meaning Hidden in the Depths' of the Lotus Sutra is Nam-Myoho-Renge-Kyo.",
                type: "truefalse",
                answer: true
            }
        ]
    },
    {
        id: "term-7",
        title: "Basic Terminology Part 7",
        youtubeId: "f4DWXd1oruo",
        topics: [
            "Mystic, Single Law that Possesses the Simultaneity of Cause and Effect",
            "One Chapter and Two Halves",
            "Oneness of Body and Mind",
            "Oneness of Life and its Environment",
            "Oneness of the Person and the Law",
            "Opening of the Eyes",
            "Opening the Provisional to Reveal the Truth",
            "Opening the Recent to Reveal the Remote",
            "Orally Transmitted Teachings on the Lotus Sutra",
            "Origin of the True Buddha's Enlightenment in the Infinite Past",
            "Original Seed",
            "Original, Unchanging, and Eternal Nature",
            "Perpetuation of the Law",
            "Poison-Drum Relationship"
        ],
        quiz: [
            {
                question: "What does 'Oneness of Life and its Environment' teach?",
                type: "multiple",
                options: [
                    "Life and environment are completely separate",
                    "The living being and its environment are fundamentally one and inseparable",
                    "Only the environment affects life, not the reverse",
                    "Environment is an illusion"
                ],
                answer: 1
            },
            {
                question: "'Opening of the Eyes' is one of Nichiren Daishonin's most important writings (Gosho).",
                type: "truefalse",
                answer: true
            },
            {
                question: "What is the 'Original Seed'?",
                type: "multiple",
                options: [
                    "A physical seed used in temple gardens",
                    "Nam-Myoho-Renge-Kyo — the seed of Buddhahood",
                    "The first teaching of Shakyamuni",
                    "A historical document"
                ],
                answer: 1
            },
            {
                question: "What does 'Poison-Drum Relationship' mean?",
                type: "multiple",
                options: [
                    "A musical ceremony at the temple",
                    "Even those who hear the True Law against their will form a connection to it",
                    "A type of punishment in ancient Buddhism",
                    "A relationship between feuding sects"
                ],
                answer: 1
            },
            {
                question: "'Oneness of the Person and the Law' means that the Buddha and the Law are inseparable.",
                type: "truefalse",
                answer: true
            },
            {
                question: "'Opening the Provisional to Reveal the Truth' is a principle of the Lotus Sutra.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What is 'One Chapter and Two Halves'?",
                type: "multiple",
                options: [
                    "A method of reading the Gosho",
                    "The essential core of the Lotus Sutra — the latter half of Chapter 15, all of Chapter 16, and the first half of Chapter 17",
                    "Three complete chapters of the Lotus Sutra",
                    "A temple ceremony lasting one and a half days"
                ],
                answer: 1
            }
        ]
    },
    {
        id: "term-8",
        title: "Basic Terminology Part 8",
        youtubeId: "J4MAvhFP7lQ",
        topics: [
            "Positive Relationship and Reverse Relationship",
            "Practice as the Cause and the Resultant Virtue Attained",
            "Practice for Oneself and Others",
            "Practicing According to the Buddha's Teachings",
            "Preparation, Revelation, and Transmission",
            "Primary Practice and Supporting Practice",
            "Property of Perfect Wisdom and Property of Beneficence",
            "Purification of the Six Sense Organs",
            "Refutation and Quotation",
            "Refutation and Utilization",
            "Refuting the Provisional Teachings to Reveal the Truth",
            "Refuting the Three Vehicles to Reveal the One Vehicle",
            "Repaying Debts of Gratitude",
            "Rissho Ankoku-ron",
            "Saha World is the Land of Tranquil Light",
            "The Selection of the Time",
            "Seven Kinds of Treasure",
            "Shakubuku as the Correct Method",
            "Shakyamuni Buddha Who Attained Enlightenment in India",
            "Shoju and Shakubuku"
        ],
        quiz: [
            {
                question: "What is 'Shakubuku'?",
                type: "multiple",
                options: [
                    "A form of seated meditation",
                    "The practice of refuting erroneous teachings and leading people to the True Law",
                    "A type of temple offering",
                    "A Japanese greeting"
                ],
                answer: 1
            },
            {
                question: "The 'Rissho Ankoku-ron' was written by Nichiren Daishonin and submitted to the ruling authorities.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What does 'Practice for Oneself and Others' mean?",
                type: "multiple",
                options: [
                    "Practicing only for personal benefit",
                    "Both practicing the faith oneself and teaching others",
                    "Practicing only to help others",
                    "Choosing between self-practice and helping others"
                ],
                answer: 1
            },
            {
                question: "What is the 'Primary Practice' in Nichiren Shoshu?",
                type: "multiple",
                options: [
                    "Reading the entire Lotus Sutra",
                    "Chanting Nam-Myoho-Renge-Kyo to the Gohonzon",
                    "Seated meditation",
                    "Studying all Buddhist texts"
                ],
                answer: 1
            },
            {
                question: "The 'Saha World is the Land of Tranquil Light' means this world itself can become a Buddha land through faith.",
                type: "truefalse",
                answer: true
            },
            {
                question: "'Shoju' is the method of gradually leading people to the True Law without directly refuting their beliefs.",
                type: "truefalse",
                answer: true
            },
            {
                question: "In the Latter Day of the Law, which method of propagation is correct according to Nichiren Shoshu?",
                type: "multiple",
                options: [
                    "Shoju only",
                    "Shakubuku",
                    "Neither — propagation is unnecessary",
                    "Silent meditation"
                ],
                answer: 1
            }
        ]
    },
    {
        id: "term-9",
        title: "Basic Terminology Part 9",
        youtubeId: "da1bYyuIY_c",
        topics: [
            "Single Moment of Faith and Understanding",
            "Six Stages of Practice",
            "Sole Essential Teaching",
            "Sowing the Seed of Buddhahood",
            "Sowing the Seed of the True Cause",
            "Sowing, Maturing, and Harvesting",
            "Strict Admonishment Against Slander of the Law",
            "Substituting Faith for Wisdom",
            "Surface Meaning and Meaning Hidden in the Depths",
            "Teaching According to the Buddha's Mind vs. the People's Capacity",
            "Teaching, Practice, and Proof",
            "Ten Factors",
            "Those With and Without the Seed of Buddhahood",
            "Three Calamities and Seven Disasters"
        ],
        quiz: [
            {
                question: "What does 'Substituting Faith for Wisdom' mean?",
                type: "multiple",
                options: [
                    "Faith is unnecessary if you have wisdom",
                    "In the Latter Day of the Law, faith in the Gohonzon takes the place of the wisdom of the Buddha",
                    "Wisdom is more important than faith",
                    "One should abandon study for faith alone"
                ],
                answer: 1
            },
            {
                question: "The 'Three Calamities and Seven Disasters' occur when the True Law is slandered.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What are 'Teaching, Practice, and Proof'?",
                type: "multiple",
                options: [
                    "Three methods of meditation",
                    "The three criteria for evaluating the validity of a Buddhist teaching",
                    "Three types of temple ceremonies",
                    "Three stages of priesthood"
                ],
                answer: 1
            },
            {
                question: "'Sowing, Maturing, and Harvesting' describes what concept?",
                type: "multiple",
                options: [
                    "Agricultural practices at temples",
                    "The three phases through which a Buddha leads people to enlightenment",
                    "Three steps of cooking temple food",
                    "The life cycle of a plant in Buddhist metaphor"
                ],
                answer: 1
            },
            {
                question: "The 'Ten Factors' describe the fundamental aspects of all life and phenomena.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What does 'Single Moment of Faith and Understanding' refer to?",
                type: "multiple",
                options: [
                    "A moment of doubt",
                    "The instant of arousing faith in the True Law",
                    "A brief meditation session",
                    "The moment of death"
                ],
                answer: 1
            }
        ]
    },
    {
        id: "term-10",
        title: "Basic Terminology Part 10",
        youtubeId: "R9uuOBQgLh4",
        topics: [
            "Three Categories of Action: Thoughts, Words, and Deeds",
            "Three Categories of Sutras",
            "Three Divisions of the Fivefold View",
            "Three Great Secret Laws",
            "Three Obstacles and Four Devils",
            "Three Paths Transformed into the Three Virtues",
            "Three Periods of Propagation",
            "Three Phases of Sowing, Maturing, and Harvesting",
            "Three Proofs",
            "Three Realms of Existence",
            "Three Rules of Preaching",
            "Three Thousand Realms in a Single Life-Moment",
            "Three Truths of Emptiness, Temporary Existence",
            "Three Types of Learning",
            "Three Virtues of the Sowing"
        ],
        quiz: [
            {
                question: "What are the 'Three Great Secret Laws'?",
                type: "multiple",
                options: [
                    "The Object of Worship, the High Sanctuary, and the Daimoku",
                    "Birth, death, and rebirth",
                    "Past, present, and future",
                    "Meditation, wisdom, and compassion"
                ],
                answer: 0
            },
            {
                question: "The 'Three Obstacles and Four Devils' are hindrances that arise when one practices the True Law.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What does 'Three Thousand Realms in a Single Life-Moment' (Ichinen Sanzen) describe?",
                type: "multiple",
                options: [
                    "The number of temples worldwide",
                    "The principle that all phenomena of the universe are contained in a single moment of life",
                    "Three thousand years of Buddhist history",
                    "The number of Gosho written by Nichiren Daishonin"
                ],
                answer: 1
            },
            {
                question: "What are the 'Three Proofs'?",
                type: "multiple",
                options: [
                    "Documentary proof, theoretical proof, and actual proof",
                    "Historical proof, scientific proof, and logical proof",
                    "Written proof, oral proof, and physical proof",
                    "Faith proof, practice proof, and study proof"
                ],
                answer: 0
            },
            {
                question: "The 'Three Realms of Existence' are the realm of the five components, the realm of living beings, and the realm of the environment.",
                type: "truefalse",
                answer: true
            },
            {
                question: "The 'Three Rules of Preaching' from the Lotus Sutra are the robe, the throne, and the room of the Tathagata.",
                type: "truefalse",
                answer: true
            },
            {
                question: "How many total realms are there in 'Three Thousand Realms in a Single Life-Moment'?",
                type: "multiple",
                options: ["1,000", "2,000", "3,000", "10,000"],
                answer: 2
            }
        ]
    },
    {
        id: "term-11",
        title: "Basic Terminology Part 11",
        youtubeId: "BgApOAvJKL4",
        topics: [
            "Threefold Secret Teaching",
            "Transmigration of the Six Paths",
            "True Buddha of Time Without Beginning",
            "True Cause",
            "True Entity of All Phenomena",
            "True High Sanctuary and Relative High Sanctuary",
            "True Object of Worship",
            "Two Transfer Documents",
            "Uncreated and Unadorned Three Enlightened Properties",
            "Votary of the Lotus Sutra",
            "Without Beginning or End",
            "Women's Attainment of Buddhahood"
        ],
        quiz: [
            {
                question: "The 'True High Sanctuary' refers to what?",
                type: "multiple",
                options: [
                    "Any Nichiren Shoshu temple",
                    "The place where the Dai-Gohonzon is enshrined at Head Temple Taisekiji",
                    "A sanctuary in India",
                    "A symbolic concept with no physical location"
                ],
                answer: 1
            },
            {
                question: "'Without Beginning or End' describes the eternal nature of the True Buddha's life.",
                type: "truefalse",
                answer: true
            },
            {
                question: "What does 'True Entity of All Phenomena' teach?",
                type: "multiple",
                options: [
                    "All phenomena are illusions",
                    "The true nature of all existence is Myoho-Renge-Kyo",
                    "Only spiritual phenomena are real",
                    "Physical matter is the only reality"
                ],
                answer: 1
            },
            {
                question: "The 'Uncreated and Unadorned Three Enlightened Properties' belong to whom?",
                type: "multiple",
                options: [
                    "Shakyamuni Buddha",
                    "T'ien-t'ai",
                    "Nichiren Daishonin — the True Buddha of kuon-ganjo",
                    "Nikko Shonin"
                ],
                answer: 2
            },
            {
                question: "A 'Relative High Sanctuary' is established at each local Nichiren Shoshu temple.",
                type: "truefalse",
                answer: true
            },
            {
                question: "Nichiren Shoshu teaches that women can attain Buddhahood through faith in the Gohonzon.",
                type: "truefalse",
                answer: true
            }
        ]
    }
];

// --- Doctrine & Practice (Chapters 1-20) ---
const DOCTRINE_DATA = [
    {
        id: "doctrine-1",
        title: "Ch. 1: The Advent of Nichiren Daishonin",
        chapter: 1,
        youtubeId: "_f6mNdodfjw",
        quiz: [
        {
                "question": "In what year did Nichiren Daishonin first chant Nam-Myoho-Renge-Kyo?",
                "type": "multiple",
                "options": [
                        "1222",
                        "1253",
                        "1260",
                        "1282"
                ],
                "answer": 1
        },
        {
                "question": "Nichiren Daishonin was born in which province of Japan?",
                "type": "multiple",
                "options": [
                        "Kyoto",
                        "Kamakura",
                        "Awa (present-day Chiba)",
                        "Osaka"
                ],
                "answer": 2
        },
        {
                "question": "Nichiren Daishonin is the True Buddha of the Latter Day of the Law.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-2",
        title: "Ch. 2: The Establishment of True Buddhism",
        chapter: 2,
        youtubeId: "qJdhZOAZrSs",
        quiz: [
        {
                "question": "On what date did Nichiren Daishonin establish True Buddhism?",
                "type": "multiple",
                "options": [
                        "February 16, 1222",
                        "April 28, 1253",
                        "July 16, 1260",
                        "October 12, 1279"
                ],
                "answer": 1
        },
        {
                "question": "True Buddhism was established by chanting Nam-Myoho-Renge-Kyo for the first time.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Where did Nichiren Daishonin first chant Nam-Myoho-Renge-Kyo?",
                "type": "multiple",
                "options": [
                        "Head Temple Taisekiji",
                        "Seicho-ji Temple",
                        "Mount Hiei",
                        "Kamakura"
                ],
                "answer": 1
        }
]
    },
    {
        id: "doctrine-3",
        title: "Ch. 3: The Submission of the Rissho Ankoku Ron",
        chapter: 3,
        youtubeId: "uVTWkH7kDKo",
        quiz: [
        {
                "question": "To whom was the Rissho Ankoku Ron submitted?",
                "type": "multiple",
                "options": [
                        "The Emperor",
                        "Hojo Tokiyori, the retired regent",
                        "The head priest of Enryaku-ji",
                        "The shogun"
                ],
                "answer": 1
        },
        {
                "question": "The Rissho Ankoku Ron warned that disasters would continue if the nation supported erroneous teachings.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What does 'Rissho Ankoku' mean?",
                "type": "multiple",
                "options": [
                        "Establishing world peace",
                        "Securing peace through the True Law",
                        "The rise and fall of nations",
                        "The history of Japan"
                ],
                "answer": 1
        }
]
    },
    {
        id: "doctrine-4",
        title: "Ch. 4: Hosshaku Kempon",
        chapter: 4,
        youtubeId: "eTyPNhyfALo",
        quiz: [
        {
                "question": "What does 'Hosshaku Kempon' mean?",
                "type": "multiple",
                "options": [
                        "Opening the recent to reveal the remote",
                        "Discarding the provisional identity and revealing the true identity",
                        "Refuting heretical teachings",
                        "Establishing the Three Great Secret Laws"
                ],
                "answer": 1
        },
        {
                "question": "Nichiren Daishonin revealed his true identity during the Tatsunokuchi Persecution.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Tatsunokuchi Persecution occurred in what year?",
                "type": "multiple",
                "options": [
                        "1260",
                        "1271",
                        "1279",
                        "1282"
                ],
                "answer": 1
        }
]
    },
    {
        id: "doctrine-5",
        title: "Ch. 5: The Inscription of the Dai Gohonzon",
        chapter: 5,
        youtubeId: "PXTnG5gnMHI",
        quiz: [
        {
                "question": "When was the Dai-Gohonzon inscribed?",
                "type": "multiple",
                "options": [
                        "April 28, 1253",
                        "September 12, 1271",
                        "October 12, 1279",
                        "October 13, 1282"
                ],
                "answer": 2
        },
        {
                "question": "The Dai-Gohonzon is the supreme object of worship for all of humanity.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Where is the Dai-Gohonzon enshrined?",
                "type": "multiple",
                "options": [
                        "Seicho-ji Temple",
                        "Myohoji Temple in Los Angeles",
                        "Head Temple Taisekiji",
                        "A temple in Kamakura"
                ],
                "answer": 2
        }
]
    },
    {
        id: "doctrine-6",
        title: "Ch. 6: The Demise of Nichiren Daishonin and the Succession of Nikko Shonin",
        chapter: 6,
        youtubeId: "BPLTTDgsNyI",
        quiz: [
        {
                "question": "Nichiren Daishonin passed away on what date?",
                "type": "multiple",
                "options": [
                        "October 12, 1279",
                        "October 13, 1282",
                        "February 16, 1222",
                        "April 28, 1253"
                ],
                "answer": 1
        },
        {
                "question": "Who did Nichiren Daishonin designate as his sole legitimate successor?",
                "type": "multiple",
                "options": [
                        "Nichimoku Shonin",
                        "Nikko Shonin",
                        "Nissho",
                        "Niko"
                ],
                "answer": 1
        },
        {
                "question": "Nikko Shonin established Head Temple Taisekiji at the foot of Mount Fuji.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-7",
        title: "Ch. 7: The Five Guides for Propagation",
        chapter: 7,
        youtubeId: "3GaFALIwiyY",
        quiz: [
        {
                "question": "How many guides for propagation are there?",
                "type": "multiple",
                "options": [
                        "Three",
                        "Four",
                        "Five",
                        "Seven"
                ],
                "answer": 2
        },
        {
                "question": "The Five Guides include the teaching, the people's capacity, the time, the country, and the sequence of propagation.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Understanding the Five Guides helps determine the correct method of propagation for a given era.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-8",
        title: "Ch. 8: The Comparison Between Buddhist and Non-Buddhist Teachings",
        chapter: 8,
        youtubeId: "_87QR0dNwXo",
        quiz: [
        {
                "question": "In the Fivefold Comparison, Buddhist teachings are considered superior to non-Buddhist teachings.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Non-Buddhist teachings include which of the following?",
                "type": "multiple",
                "options": [
                        "Hinduism and Confucianism",
                        "The Lotus Sutra",
                        "Nichiren Daishonin's Gosho",
                        "The Three Great Secret Laws"
                ],
                "answer": 0
        },
        {
                "question": "This comparison is the first of the Fivefold Comparison.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-9",
        title: "Ch. 9: The Comparison Between Mahayana and Hinayana Buddhism",
        chapter: 9,
        youtubeId: "QK7zAZMLlME",
        quiz: [
        {
                "question": "Mahayana Buddhism is considered superior to Hinayana Buddhism because it teaches the salvation of all beings.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Hinayana Buddhism focuses primarily on what?",
                "type": "multiple",
                "options": [
                        "Universal salvation",
                        "Individual liberation from suffering",
                        "The Three Great Secret Laws",
                        "Kosen-rufu"
                ],
                "answer": 1
        },
        {
                "question": "This comparison is the second of the Fivefold Comparison.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-10",
        title: "Ch. 10: The Comparison Between True and Provisional Mahayana",
        chapter: 10,
        youtubeId: "cpl4zZxbb4k",
        quiz: [
        {
                "question": "True Mahayana refers to which sutra?",
                "type": "multiple",
                "options": [
                        "The Flower Garland Sutra",
                        "The Amida Sutra",
                        "The Lotus Sutra",
                        "The Wisdom Sutra"
                ],
                "answer": 2
        },
        {
                "question": "Provisional Mahayana teachings were expounded before the Lotus Sutra as preparatory teachings.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "This is the third of the Fivefold Comparison.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-11",
        title: "Ch. 11: The Comparison Between the Honmon and the Shakumon",
        chapter: 11,
        youtubeId: "9U3pE0kBe50",
        quiz: [
        {
                "question": "The Honmon (essential teaching) is contained in which half of the Lotus Sutra?",
                "type": "multiple",
                "options": [
                        "The first 14 chapters",
                        "The latter 14 chapters",
                        "The entire sutra equally",
                        "Only Chapter 2"
                ],
                "answer": 1
        },
        {
                "question": "The Shakumon is the provisional or theoretical teaching of the Lotus Sutra.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "This is the fourth of the Fivefold Comparison.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-12",
        title: "Ch. 12: The Comparison Between the Buddhism of the Sowing and the Harvest",
        chapter: 12,
        youtubeId: "hd8vhNJp7-8",
        quiz: [
        {
                "question": "The Buddhism of the Sowing is the teaching of which Buddha?",
                "type": "multiple",
                "options": [
                        "Shakyamuni Buddha",
                        "Amida Buddha",
                        "Nichiren Daishonin",
                        "Maitreya Buddha"
                ],
                "answer": 2
        },
        {
                "question": "The Buddhism of the Harvest refers to all of Shakyamuni's teachings.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "This is the fifth and highest of the Fivefold Comparison.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Buddhism of the Sowing plants the seed of Buddhahood in the lives of all people.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-13",
        title: "Ch. 13: The Great Secret Laws",
        chapter: 13,
        youtubeId: "K6DWYw__oSQ",
        quiz: [
        {
                "question": "What are the Three Great Secret Laws?",
                "type": "multiple",
                "options": [
                        "Faith, Practice, and Study",
                        "The Honmon Object of Worship, the High Sanctuary, and the Daimoku",
                        "Past, Present, and Future",
                        "Birth, Death, and Rebirth"
                ],
                "answer": 1
        },
        {
                "question": "The Three Great Secret Laws are the core of Nichiren Daishonin's Buddhism.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "All three Great Secret Laws are contained within which single entity?",
                "type": "multiple",
                "options": [
                        "The Lotus Sutra text",
                        "The Dai-Gohonzon",
                        "Head Temple Taisekiji",
                        "The Gosho"
                ],
                "answer": 1
        }
]
    },
    {
        id: "doctrine-14",
        title: "Ch. 14: The Object of Worship of the Honmon Teaching",
        chapter: 14,
        youtubeId: "zQ7NOPSM9_E",
        quiz: [
        {
                "question": "The Object of Worship (Gohonzon) in Nichiren Shoshu embodies what?",
                "type": "multiple",
                "options": [
                        "Shakyamuni's enlightenment",
                        "The life of Nichiren Daishonin \u2014 the True Buddha",
                        "A historical artifact",
                        "An artistic representation"
                ],
                "answer": 1
        },
        {
                "question": "The Dai-Gohonzon was inscribed for the happiness of all humanity.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Each Gohonzon bestowed on believers is a transcription of the Dai-Gohonzon.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-15",
        title: "Ch. 15: The High Sanctuary of the Honmon Teaching",
        chapter: 15,
        youtubeId: "mDmHmAc-jvQ",
        quiz: [
        {
                "question": "The High Sanctuary of the Honmon Teaching is where the Dai-Gohonzon is enshrined.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Where is the High Sanctuary located?",
                "type": "multiple",
                "options": [
                        "Kyoto",
                        "Kamakura",
                        "Head Temple Taisekiji at the foot of Mount Fuji",
                        "Tokyo"
                ],
                "answer": 2
        },
        {
                "question": "The establishment of the High Sanctuary is connected to kosen-rufu.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-16",
        title: "Ch. 16: The Daimoku of the Honmon Teaching",
        chapter: 16,
        youtubeId: "pZf8eiwm25s",
        quiz: [
        {
                "question": "What is the Daimoku?",
                "type": "multiple",
                "options": [
                        "A type of meditation",
                        "Nam-Myoho-Renge-Kyo",
                        "A temple prayer",
                        "A Buddhist text"
                ],
                "answer": 1
        },
        {
                "question": "Chanting the Daimoku is the primary practice of Nichiren Shoshu.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Daimoku of the Honmon Teaching differs from T'ien-t'ai's daimoku because it contains the actual seed of Buddhahood.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-17",
        title: "Ch. 17: Myoho Renge Kyo",
        chapter: 17,
        youtubeId: "HjwXS4DnLx0",
        quiz: [
        {
                "question": "What does 'Myoho' mean?",
                "type": "multiple",
                "options": [
                        "Great Law",
                        "Mystic Law",
                        "True Law",
                        "Eternal Law"
                ],
                "answer": 1
        },
        {
                "question": "'Renge' refers to the lotus flower, which symbolizes the simultaneity of cause and effect.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What does 'Kyo' mean?",
                "type": "multiple",
                "options": [
                        "Prayer",
                        "Meditation",
                        "Sutra or teaching",
                        "Temple"
                ],
                "answer": 2
        }
]
    },
    {
        id: "doctrine-18",
        title: "Ch. 18: Ichinen Sanzen",
        chapter: 18,
        youtubeId: "dtVjxKs-BoE",
        quiz: [
        {
                "question": "What does 'Ichinen Sanzen' mean?",
                "type": "multiple",
                "options": [
                        "One thousand realms",
                        "Three thousand realms in a single life-moment",
                        "Ten worlds of existence",
                        "The cycle of birth and death"
                ],
                "answer": 1
        },
        {
                "question": "Ichinen Sanzen was originally formulated by T'ien-t'ai but perfected by Nichiren Daishonin.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "How is the number 3,000 derived?",
                "type": "multiple",
                "options": [
                        "10 worlds x 10 mutual possession x 10 factors x 3 realms",
                        "100 x 30",
                        "3 x 1000",
                        "An arbitrary sacred number"
                ],
                "answer": 0
        }
]
    },
    {
        id: "doctrine-19",
        title: "Ch. 19: The Three Treasures",
        chapter: 19,
        youtubeId: "t1Quezsgi7o",
        quiz: [
        {
                "question": "What are the Three Treasures?",
                "type": "multiple",
                "options": [
                        "Gold, silver, and jade",
                        "The Buddha, the Law, and the Priesthood",
                        "Faith, practice, and study",
                        "The three Gosho"
                ],
                "answer": 1
        },
        {
                "question": "In Nichiren Shoshu, the Treasure of the Buddha is Nichiren Daishonin.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Treasure of the Law is Nam-Myoho-Renge-Kyo.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-20",
        title: "Ch. 20: The Three Virtues of Sovereign, Teacher, and Parent",
        chapter: 20,
        youtubeId: "eQos_HFOnU0",
        quiz: [
        {
                "question": "Who possesses the Three Virtues of Sovereign, Teacher, and Parent?",
                "type": "multiple",
                "options": [
                        "Shakyamuni Buddha",
                        "The Emperor of Japan",
                        "Nichiren Daishonin",
                        "All priests"
                ],
                "answer": 2
        },
        {
                "question": "The virtue of Sovereign means the Buddha protects all living beings.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The virtue of Teacher means the Buddha teaches the correct Law to all people.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-21",
        title: "Ch. 21: The General Transmission and the Specific Transmission",
        chapter: 21,
        youtubeId: "Tv0k7Tak-Bs",
        quiz: [
        {
                "question": "The 'Specific Transmission' was passed from Nichiren Daishonin to Nikko Shonin alone.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What is the difference between General and Specific Transmission?",
                "type": "multiple",
                "options": [
                        "There is no difference",
                        "General was to all disciples; Specific was the transfer of the essence to one sole successor",
                        "General was oral; Specific was written",
                        "General was for priests; Specific was for lay believers"
                ],
                "answer": 1
        },
        {
                "question": "The Specific Transmission ensures the unbroken heritage of the Law.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-22",
        title: "Ch. 22: Bodhisattvas of the Earth",
        chapter: 22,
        youtubeId: "Cp-6j-C4eAQ",
        quiz: [
        {
                "question": "The Bodhisattvas of the Earth appear in which chapter of the Lotus Sutra?",
                "type": "multiple",
                "options": [
                        "Chapter 2 (Expedient Means)",
                        "Chapter 11 (The Treasure Tower)",
                        "Chapter 15 (Emerging from the Earth)",
                        "Chapter 25 (Universal Gateway)"
                ],
                "answer": 2
        },
        {
                "question": "Nichiren Daishonin identified himself as the leader of the Bodhisattvas of the Earth \u2014 Bodhisattva Jogyo.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Bodhisattvas of the Earth were entrusted with propagating the Law in the Latter Day.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-23",
        title: "Ch. 23: The Three Phases of Sowing, Maturing, and Harvesting",
        chapter: 23,
        youtubeId: "hgLkDDvDlKk",
        quiz: [
        {
                "question": "Which phase does Nichiren Daishonin's Buddhism represent?",
                "type": "multiple",
                "options": [
                        "Maturing",
                        "Harvesting",
                        "Sowing",
                        "All three equally"
                ],
                "answer": 2
        },
        {
                "question": "Shakyamuni's Buddhism represents the phase of harvesting.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The sowing phase plants the seed of Buddhahood directly into people's lives.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-24",
        title: "Ch. 24: The Inherent Potentials",
        chapter: 24,
        youtubeId: "xbE0t_c2cbY",
        quiz: [
        {
                "question": "The inherent potentials refer to the capacity within all beings to attain Buddhahood.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "According to Nichiren Shoshu, what activates one's inherent potentials?",
                "type": "multiple",
                "options": [
                        "Meditation alone",
                        "Faith in and practice to the Gohonzon",
                        "Academic study of Buddhism",
                        "Being born in Japan"
                ],
                "answer": 1
        },
        {
                "question": "Even people in the lowest life states possess the inherent potential for Buddhahood.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-25",
        title: "Ch. 25: The Three Enlightened Properties of the Buddha",
        chapter: 25,
        youtubeId: "nMg2X5keS5c",
        quiz: [
        {
                "question": "What are the Three Enlightened Properties?",
                "type": "multiple",
                "options": [
                        "Body, speech, and mind",
                        "The property of the Law, the property of wisdom, and the property of action",
                        "Faith, practice, and study",
                        "Past, present, and future"
                ],
                "answer": 1
        },
        {
                "question": "The Three Enlightened Properties of Nichiren Daishonin are 'uncreated and unadorned.'",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "These properties differ from Shakyamuni's because they are original and eternal.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-26",
        title: "Ch. 26: The Oneness of Kuon Ganjo and the Latter Day of the Law",
        chapter: 26,
        youtubeId: "x2c-gcpJnIQ",
        quiz: [
        {
                "question": "What does the 'Oneness of Kuon Ganjo and the Latter Day' mean?",
                "type": "multiple",
                "options": [
                        "They happened at the same calendar date",
                        "The infinite past and the Latter Day are essentially one in terms of the Law",
                        "They are completely unrelated periods",
                        "Kuon ganjo is a myth"
                ],
                "answer": 1
        },
        {
                "question": "This principle explains why Nichiren Daishonin's advent in the Latter Day fulfills the purpose of kuon-ganjo.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Latter Day of the Law is the time for the propagation of the True Law.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-27",
        title: "Ch. 27: The Precept of the Law for the Latter Day",
        chapter: 27,
        youtubeId: "TZtVzSoVwVk",
        quiz: [
        {
                "question": "What is the essential precept for the Latter Day of the Law?",
                "type": "multiple",
                "options": [
                        "The 250 precepts of Hinayana",
                        "The Bodhisattva precepts of Mahayana",
                        "Embracing the Gohonzon with faith",
                        "Observing strict monastic rules"
                ],
                "answer": 2
        },
        {
                "question": "In Nichiren Shoshu, embracing the Gohonzon encompasses all precepts.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The precepts of previous Buddhist schools are insufficient for the Latter Day.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-28",
        title: "Ch. 28: The Five Impurities",
        chapter: 28,
        youtubeId: "qZiLAj-l3TA",
        quiz: [
        {
                "question": "Which of the following is NOT one of the Five Impurities?",
                "type": "multiple",
                "options": [
                        "Impurity of the age",
                        "Impurity of thought",
                        "Impurity of wealth",
                        "Impurity of life itself"
                ],
                "answer": 2
        },
        {
                "question": "The Five Impurities increase during the Latter Day of the Law.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The practice of Nichiren Daishonin's Buddhism can purify the Five Impurities.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-29",
        title: "Ch. 29: The Significance of the Heritage of the Law (Kechimyaku)",
        chapter: 29,
        youtubeId: "mEHYvmnaWBM",
        quiz: [
        {
                "question": "What is 'Kechimyaku'?",
                "type": "multiple",
                "options": [
                        "A type of chanting",
                        "The heritage or lineage of the Law",
                        "A temple ceremony",
                        "A Buddhist text"
                ],
                "answer": 1
        },
        {
                "question": "The heritage of the Law flows from Nichiren Daishonin through the successive High Priests.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The heritage of the Law can exist outside the lineage of the High Priest.",
                "type": "truefalse",
                "answer": false
        }
]
    },
    {
        id: "doctrine-30",
        title: "Ch. 30: The Lineage of Faith",
        chapter: 30,
        youtubeId: "UMi8Hh5tV2U",
        quiz: [
        {
                "question": "The lineage of faith connects each believer to Nichiren Daishonin through the High Priest.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What is essential for receiving the benefit of the Gohonzon?",
                "type": "multiple",
                "options": [
                        "Academic knowledge of Buddhism",
                        "Faith connected to the lineage of the High Priest",
                        "Being born in Japan",
                        "Becoming a priest"
                ],
                "answer": 1
        },
        {
                "question": "The lineage of faith has been maintained unbroken since Nichiren Daishonin's time.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-31",
        title: "Ch. 31: Faith in the Relationship Between Master and Disciple",
        chapter: 31,
        youtubeId: "8RhDPN8OglU",
        quiz: [
        {
                "question": "In Nichiren Shoshu, who is the ultimate master?",
                "type": "multiple",
                "options": [
                        "Shakyamuni Buddha",
                        "The current High Priest",
                        "Nichiren Daishonin",
                        "One's local priest"
                ],
                "answer": 2
        },
        {
                "question": "The master-disciple relationship is central to receiving the benefit of the True Law.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "A disciple should follow the guidance of the priesthood connected to the heritage of the Law.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-32",
        title: "Ch. 32: The Significance of Itai Doshin",
        chapter: 32,
        youtubeId: "YHB5B3qFgCU",
        quiz: [
        {
                "question": "What does 'Itai Doshin' mean?",
                "type": "multiple",
                "options": [
                        "One body, many minds",
                        "Many in body, one in mind",
                        "Individual practice only",
                        "Separate but equal"
                ],
                "answer": 1
        },
        {
                "question": "Itai Doshin means that believers maintain unity in faith while being diverse individuals.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Nichiren Daishonin taught that 'if itai doshin prevails, all goals will be achieved.'",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-33",
        title: "Ch. 33: Ichinen Shinge",
        chapter: 33,
        youtubeId: "iohRHeE4ZNQ",
        quiz: [
        {
                "question": "What does 'Ichinen Shinge' mean?",
                "type": "multiple",
                "options": [
                        "Many moments of doubt",
                        "A single moment of faith and understanding",
                        "Long-term study",
                        "A temple ritual"
                ],
                "answer": 1
        },
        {
                "question": "Ichinen Shinge refers to the profound moment when one awakens faith in the Gohonzon.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "This single moment of faith contains the cause for attaining Buddhahood.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-34",
        title: "Ch. 34: The Benefit of Chanting Daimoku",
        chapter: 34,
        youtubeId: "SpixZ4iO1f4",
        quiz: [
        {
                "question": "What are the two types of benefit from chanting Daimoku?",
                "type": "multiple",
                "options": [
                        "Physical and mental",
                        "Conspicuous and inconspicuous",
                        "Temporary and permanent",
                        "Individual and collective"
                ],
                "answer": 1
        },
        {
                "question": "Chanting Daimoku to the Gohonzon activates the Buddha nature within one's life.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Inconspicuous benefit works gradually to transform one's life and karma.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-35",
        title: "Ch. 35: Sokushin Jobutsu",
        chapter: 35,
        youtubeId: "0YiiQj5o0Q0",
        quiz: [
        {
                "question": "What does 'Sokushin Jobutsu' mean?",
                "type": "multiple",
                "options": [
                        "Attaining Buddhahood after death",
                        "Attaining Buddhahood in one's present form",
                        "Attaining Buddhahood through meditation",
                        "Attaining Buddhahood in the next life"
                ],
                "answer": 1
        },
        {
                "question": "Sokushin Jobutsu is possible through faith in the Gohonzon of Nichiren Daishonin.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "This principle means one does not need to be reborn to achieve enlightenment.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-36",
        title: "Ch. 36: Shiki-Shin Funi (Oneness of Body and Mind)",
        chapter: 36,
        youtubeId: "Zf4YZmDSUxk",
        quiz: [
        {
                "question": "What does 'Shiki-Shin Funi' mean?",
                "type": "multiple",
                "options": [
                        "Body and mind are separate",
                        "The oneness of body and mind",
                        "Mind over matter",
                        "Physical training is most important"
                ],
                "answer": 1
        },
        {
                "question": "This principle teaches that the physical and spiritual aspects of life are inseparable.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Shiki-Shin Funi supports the concept of attaining Buddhahood in one's present form.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-37",
        title: "Ch. 37: The Four Powers of the Mystic Law",
        chapter: 37,
        youtubeId: "H3ELOil8tSA",
        quiz: [
        {
                "question": "Which of the following is NOT one of the Four Powers?",
                "type": "multiple",
                "options": [
                        "Power of the Buddha",
                        "Power of the Law",
                        "Power of nature",
                        "Power of faith"
                ],
                "answer": 2
        },
        {
                "question": "The Four Powers work together to enable one to attain Buddhahood.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The power of faith and the power of practice are the believer's responsibility.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-38",
        title: "Ch. 38: The Correct and Steadfast Mind at the Moment of Death",
        chapter: 38,
        youtubeId: "h19ij8ufN2k",
        quiz: [
        {
                "question": "Having a correct mind at the moment of death is important because it determines one's next existence.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What ensures a correct mind at death according to Nichiren Shoshu?",
                "type": "multiple",
                "options": [
                        "Medical treatment",
                        "Consistent faith and practice throughout one's life",
                        "Last-minute prayers",
                        "Wealth and status"
                ],
                "answer": 1
        },
        {
                "question": "A practitioner with strong faith can face death peacefully.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-39",
        title: "Ch. 39: Conspicuous Benefit and Inconspicuous Benefit",
        chapter: 39,
        youtubeId: "_5laQtydvD0",
        quiz: [
        {
                "question": "Conspicuous benefit refers to benefits that are clearly visible and immediate.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Which type of benefit is considered more profound?",
                "type": "multiple",
                "options": [
                        "Conspicuous benefit",
                        "Inconspicuous benefit",
                        "They are equally profound",
                        "Neither is considered beneficial"
                ],
                "answer": 1
        },
        {
                "question": "Inconspicuous benefit gradually transforms one's karma and life condition over time.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-40",
        title: "Ch. 40: The Importance of Shakubuku",
        chapter: 40,
        youtubeId: "8ug33mWzmCs",
        quiz: [
        {
                "question": "Shakubuku is the correct method of propagation in the Latter Day of the Law.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What does Shakubuku involve?",
                "type": "multiple",
                "options": [
                        "Silently meditating",
                        "Directly refuting erroneous teachings and sharing the True Law",
                        "Avoiding all non-Buddhists",
                        "Only studying without sharing"
                ],
                "answer": 1
        },
        {
                "question": "Shakubuku benefits both the person who practices it and the person who receives it.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-41",
        title: "Ch. 41: The Three Rules of Preaching",
        chapter: 41,
        youtubeId: "abUiYMoiGOE",
        quiz: [
        {
                "question": "What are the Three Rules of Preaching from the Lotus Sutra?",
                "type": "multiple",
                "options": [
                        "Faith, practice, and study",
                        "The robe, the throne, and the room of the Tathagata",
                        "Teaching, capacity, and time",
                        "Shakubuku, shoju, and study"
                ],
                "answer": 1
        },
        {
                "question": "The 'room' of the Tathagata represents compassion for all living beings.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Three Rules guide how the Law should be preached.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-42",
        title: "Ch. 42: On the Four Ways of Teaching",
        chapter: 42,
        youtubeId: "f-YwLT7uR8E",
        quiz: [
        {
                "question": "The Four Ways of Teaching describe different methods the Buddha used to lead people to enlightenment.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Understanding the Four Ways helps practitioners teach the Law effectively.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The methods of teaching should be adapted to what?",
                "type": "multiple",
                "options": [
                        "The teacher's preference",
                        "The capacity and circumstances of the listeners",
                        "The time of year",
                        "The location of the temple"
                ],
                "answer": 1
        }
]
    },
    {
        id: "doctrine-43",
        title: "Ch. 43: The Four Debts of Gratitude",
        chapter: 43,
        youtubeId: "4xp6Zl3WWaI",
        quiz: [
        {
                "question": "Which of the following is one of the Four Debts of Gratitude?",
                "type": "multiple",
                "options": [
                        "Gratitude to one's employer",
                        "Gratitude to one's parents",
                        "Gratitude to one's friends",
                        "Gratitude to oneself"
                ],
                "answer": 1
        },
        {
                "question": "The Four Debts include gratitude to all living beings, parents, the sovereign, and the Three Treasures.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The greatest debt of gratitude is owed to the Three Treasures of Buddhism.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-44",
        title: "Ch. 44: The Fourteen Slanders",
        chapter: 44,
        youtubeId: "9RK_39UkcrM",
        quiz: [
        {
                "question": "How many types of slander against the True Law are identified?",
                "type": "multiple",
                "options": [
                        "Seven",
                        "Ten",
                        "Fourteen",
                        "Twenty"
                ],
                "answer": 2
        },
        {
                "question": "Committing slander against the True Law creates negative karma.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Which is an example of one of the Fourteen Slanders?",
                "type": "multiple",
                "options": [
                        "Chanting Daimoku sincerely",
                        "Hating or being jealous of the practitioners of the True Law",
                        "Making offerings to the temple",
                        "Attending Gongyo regularly"
                ],
                "answer": 1
        }
]
    },
    {
        id: "doctrine-45",
        title: "Ch. 45: The Three Powerful Enemies",
        chapter: 45,
        youtubeId: "qJq3w7e_wIQ",
        quiz: [
        {
                "question": "The Three Powerful Enemies persecute the votary of the Lotus Sutra.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Which of the following is one of the Three Powerful Enemies?",
                "type": "multiple",
                "options": [
                        "Lay people who are ignorant of Buddhism",
                        "Natural disasters",
                        "Financial hardship",
                        "Physical illness"
                ],
                "answer": 0
        },
        {
                "question": "Nichiren Daishonin faced all three types of powerful enemies during his lifetime.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-46",
        title: "Ch. 46: San-sho Shi-ma: The Three Obstacles and the Four Devils",
        chapter: 46,
        youtubeId: "2E3Z_XhXi8U",
        quiz: [
        {
                "question": "The Three Obstacles and Four Devils arise to hinder one's Buddhist practice.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Which of the following is one of the Three Obstacles?",
                "type": "multiple",
                "options": [
                        "The obstacle of earthly desires",
                        "The obstacle of poverty",
                        "The obstacle of old age",
                        "The obstacle of weather"
                ],
                "answer": 0
        },
        {
                "question": "Overcoming the Three Obstacles and Four Devils strengthens one's faith.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The most fearsome of the Four Devils is the Devil King of the Sixth Heaven.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-47",
        title: "Ch. 47: The Doctrine of Lessening One's Karmic Retribution",
        chapter: 47,
        youtubeId: "E7wEMutdE_U",
        quiz: [
        {
                "question": "What does 'Lessening One's Karmic Retribution' mean?",
                "type": "multiple",
                "options": [
                        "Eliminating all karma instantly",
                        "Through practice, experiencing lighter karmic effects than originally due",
                        "Transferring karma to others",
                        "Ignoring karma entirely"
                ],
                "answer": 1
        },
        {
                "question": "This doctrine explains why practitioners may still experience hardships.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Faith and practice can transform heavy karma into lighter retribution.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-48",
        title: "Ch. 48: Zenchishiki — Good Friend in Buddhism",
        chapter: 48,
        youtubeId: "PeG4AW10m8s",
        quiz: [
        {
                "question": "What is a 'Zenchishiki' (good friend in Buddhism)?",
                "type": "multiple",
                "options": [
                        "Any casual friend",
                        "A person who leads others to the correct Buddhist practice",
                        "A financial supporter",
                        "A historical figure only"
                ],
                "answer": 1
        },
        {
                "question": "A good friend in Buddhism helps one maintain correct faith.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The priests of Nichiren Shoshu serve as zenchishiki for the believers.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-49",
        title: "Ch. 49: The Guardian Deities (Shoten Zenshin)",
        chapter: 49,
        youtubeId: "0-OD9ZYpBZ0",
        quiz: [
        {
                "question": "Guardian Deities protect practitioners of the True Law.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "When do the Guardian Deities increase their protective powers?",
                "type": "multiple",
                "options": [
                        "When one accumulates wealth",
                        "When one practices the True Law with sincere faith",
                        "When one studies philosophy",
                        "When one travels to temples"
                ],
                "answer": 1
        },
        {
                "question": "The Guardian Deities lose their power when the True Law is slandered.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-50",
        title: "Ch. 50: Daily Care of the Gohonzon",
        chapter: 50,
        youtubeId: "TUnG7DFR9-A",
        quiz: [
        {
                "question": "How should one treat the Gohonzon?",
                "type": "multiple",
                "options": [
                        "As a decorative item",
                        "With utmost respect and care as the embodiment of the True Buddha's life",
                        "Casually, as it is just paper",
                        "It only matters during ceremonies"
                ],
                "answer": 1
        },
        {
                "question": "The altar and Gohonzon should be kept clean and in good condition.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Offerings such as evergreen plants, candles, incense, water, and fruit should be placed before the Gohonzon.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-51",
        title: "Ch. 51: The Significance of Making Offerings to Benefit the Deceased",
        chapter: 51,
        youtubeId: "uTEx3YKezow",
        quiz: [
        {
                "question": "Making offerings for the deceased can benefit them in their next existence.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What is the primary way to benefit the deceased in Nichiren Shoshu?",
                "type": "multiple",
                "options": [
                        "Burning paper money",
                        "Chanting Daimoku and performing Gongyo on their behalf",
                        "Building statues",
                        "Fasting"
                ],
                "answer": 1
        },
        {
                "question": "Memorial services (Toba) are performed by the priests of Nichiren Shoshu.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-52",
        title: "Ch. 52: The Meaning of the Buddhist Prayer Beads; Juzu",
        chapter: 52,
        youtubeId: "q_jW4vwh0lM",
        quiz: [
        {
                "question": "What are 'Juzu'?",
                "type": "multiple",
                "options": [
                        "Temple bells",
                        "Buddhist prayer beads",
                        "Incense sticks",
                        "Buddhist scrolls"
                ],
                "answer": 1
        },
        {
                "question": "The Juzu used in Nichiren Shoshu has a specific form and meaning.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Juzu are held during Gongyo and Daimoku.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-53",
        title: "Ch. 53: The Meaning of Gojukai",
        chapter: 53,
        youtubeId: "3QaSWaG1qsM",
        quiz: [
        {
                "question": "What is 'Gojukai'?",
                "type": "multiple",
                "options": [
                        "A temple festival",
                        "The ceremony of receiving the precept of embracing the Gohonzon",
                        "A meditation retreat",
                        "A historical event"
                ],
                "answer": 1
        },
        {
                "question": "Through Gojukai, one formally becomes a believer of Nichiren Shoshu.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Gojukai is performed by a priest of Nichiren Shoshu.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-54",
        title: "Ch. 54: Offering Gokuyo",
        chapter: 54,
        youtubeId: "8cJl1DENV4Y",
        quiz: [
        {
                "question": "What is 'Gokuyo'?",
                "type": "multiple",
                "options": [
                        "A type of chanting",
                        "Sincere offerings made to support Buddhism",
                        "A temple building",
                        "A Buddhist text"
                ],
                "answer": 1
        },
        {
                "question": "Making Gokuyo is a way to accumulate good fortune and support the Three Treasures.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The spirit of sincerity is more important than the amount of the offering.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-55",
        title: "Ch. 55: Kosen-rufu",
        chapter: 55,
        youtubeId: "ljQJjlF4DpQ",
        quiz: [
        {
                "question": "What is the ultimate goal of Kosen-rufu?",
                "type": "multiple",
                "options": [
                        "Building more temples",
                        "The widespread propagation of Nam-Myoho-Renge-Kyo throughout the world",
                        "Converting every person on earth",
                        "Accumulating wealth for the priesthood"
                ],
                "answer": 1
        },
        {
                "question": "Kosen-rufu is the mission entrusted by Nichiren Daishonin to his followers.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Kosen-rufu will be achieved through the practice of Shakubuku.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-56",
        title: "Ch. 56: The Meaning of Gongyo",
        chapter: 56,
        youtubeId: "f4Zjfew2RVY",
        quiz: [
        {
                "question": "What does 'Gongyo' consist of?",
                "type": "multiple",
                "options": [
                        "Silent meditation only",
                        "Recitation of portions of the Lotus Sutra and chanting Daimoku",
                        "Reading the entire Lotus Sutra",
                        "Chanting mantras from various sutras"
                ],
                "answer": 1
        },
        {
                "question": "Gongyo is performed morning and evening by Nichiren Shoshu believers.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The primary purpose of Gongyo is to praise the Gohonzon and activate one's Buddha nature.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-57",
        title: "Ch. 57: The Significance of Ushitora Gongyo",
        chapter: 57,
        youtubeId: "TpKc7zgNx0Y",
        quiz: [
        {
                "question": "Ushitora Gongyo is performed at what time?",
                "type": "multiple",
                "options": [
                        "Noon",
                        "Sunset",
                        "2:00 AM (the hour of the ox and tiger)",
                        "Midnight"
                ],
                "answer": 2
        },
        {
                "question": "Ushitora Gongyo is performed at Head Temple Taisekiji.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "This practice has been maintained continuously since the time of Nikko Shonin.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-58",
        title: "Ch. 58: Nikko Shonin",
        chapter: 58,
        youtubeId: "ZdUIa3iNgaw",
        quiz: [
        {
                "question": "Nikko Shonin was the designated successor of Nichiren Daishonin.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Nikko Shonin was which of the six senior priests?",
                "type": "multiple",
                "options": [
                        "The eldest",
                        "The youngest and most devoted",
                        "He was not one of the six",
                        "The most scholarly"
                ],
                "answer": 1
        },
        {
                "question": "Nikko Shonin authored the 'Twenty-six Admonitions' to guide future generations.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-59",
        title: "Ch. 59: Nichimoku Shonin",
        chapter: 59,
        youtubeId: "wX_A410eJaw",
        quiz: [
        {
                "question": "Nichimoku Shonin was the successor of whom?",
                "type": "multiple",
                "options": [
                        "Nichiren Daishonin",
                        "Nikko Shonin",
                        "Nichiu Shonin",
                        "Nichikan Shonin"
                ],
                "answer": 1
        },
        {
                "question": "Nichimoku Shonin was the Third High Priest of Nichiren Shoshu.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Nichimoku Shonin passed away while traveling to submit a petition to the imperial court.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-60",
        title: "Ch. 60: Nichiu Shonin",
        chapter: 60,
        youtubeId: "l9SeMgVt9OY",
        quiz: [
        {
                "question": "Nichiu Shonin was the Ninth High Priest of Nichiren Shoshu.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What significant contribution did Nichiu Shonin make?",
                "type": "multiple",
                "options": [
                        "He built the original Sho-Hondo",
                        "He restored and protected the Dai-Gohonzon during a difficult period",
                        "He translated all Gosho into English",
                        "He traveled to India"
                ],
                "answer": 1
        },
        {
                "question": "Nichiu Shonin is considered a great restorer of Nichiren Shoshu.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-61",
        title: "Ch. 61: Nichikan Shonin",
        chapter: 61,
        youtubeId: "sCi9RGkTMG0",
        quiz: [
        {
                "question": "Nichikan Shonin was the Twenty-sixth High Priest of Nichiren Shoshu.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Nichikan Shonin is known for what major contribution?",
                "type": "multiple",
                "options": [
                        "Building Head Temple Taisekiji",
                        "Clarifying and systematizing the doctrines of Nichiren Daishonin's Buddhism through his Six-Volume Writings",
                        "Translating the Lotus Sutra",
                        "Traveling to China"
                ],
                "answer": 1
        },
        {
                "question": "Nichikan Shonin's writings helped refute erroneous interpretations of Nichiren Daishonin's teachings.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-62",
        title: "Ch. 62: The Three Martyrs of Atsuhara",
        chapter: 62,
        youtubeId: "9-hFduQWKV4",
        quiz: [
        {
                "question": "The Atsuhara Persecution took place in what year?",
                "type": "multiple",
                "options": [
                        "1253",
                        "1271",
                        "1279",
                        "1282"
                ],
                "answer": 2
        },
        {
                "question": "The three martyrs \u2014 Jinshiro, Yagoro, and Yarokuro \u2014 were executed for their faith.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Atsuhara Persecution was significant because it demonstrated the strong faith of common believers.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "The Dai-Gohonzon was inscribed in response to the steadfast faith shown during the Atsuhara Persecution.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-63",
        title: "Ch. 63: Nanjo Tokimitsu",
        chapter: 63,
        youtubeId: "aQTvXHwffzk",
        quiz: [
        {
                "question": "Who was Nanjo Tokimitsu?",
                "type": "multiple",
                "options": [
                        "A high-ranking government official",
                        "A devoted lay follower who supported Nichiren Daishonin and provided land for Head Temple Taisekiji",
                        "One of the six senior priests",
                        "A warrior who fought against the Mongols"
                ],
                "answer": 1
        },
        {
                "question": "Nanjo Tokimitsu donated the land at the foot of Mount Fuji where Taisekiji was established.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Nichiren Daishonin wrote many Gosho addressed to Nanjo Tokimitsu.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-64",
        title: "Ch. 64: Shijo Kingo",
        chapter: 64,
        youtubeId: "hUUlMAlDCu4",
        quiz: [
        {
                "question": "Who was Shijo Kingo?",
                "type": "multiple",
                "options": [
                        "A priest at Taisekiji",
                        "A samurai and devoted follower of Nichiren Daishonin",
                        "A Chinese Buddhist scholar",
                        "An emperor of Japan"
                ],
                "answer": 1
        },
        {
                "question": "Shijo Kingo accompanied Nichiren Daishonin during the Tatsunokuchi Persecution.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Nichiren Daishonin wrote many encouraging letters to Shijo Kingo.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-65",
        title: "Ch. 65: Abutsu-bo and His Wife Sennichi-ama",
        chapter: 65,
        youtubeId: "W7cwxWvEhLM",
        quiz: [
        {
                "question": "Where did Abutsu-bo and Sennichi-ama live?",
                "type": "multiple",
                "options": [
                        "Kamakura",
                        "Kyoto",
                        "Sado Island",
                        "Mount Fuji"
                ],
                "answer": 2
        },
        {
                "question": "Abutsu-bo initially opposed Nichiren Daishonin but later became a devoted follower.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Sennichi-ama supported Nichiren Daishonin's practice during his exile on Sado Island.",
                "type": "truefalse",
                "answer": true
        }
]
    },
    {
        id: "doctrine-66",
        title: "Ch. 66: The Ikegami Brothers",
        chapter: 66,
        youtubeId: "T8p0QJazFHY",
        quiz: [
        {
                "question": "The Ikegami Brothers maintained their faith despite pressure from their father to abandon it.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Nichiren Daishonin instructed the Ikegami Brothers to remain united in faith.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "What was the outcome of the Ikegami Brothers' perseverance?",
                "type": "multiple",
                "options": [
                        "They were disowned permanently",
                        "Their father eventually converted to the True Law",
                        "They left Japan",
                        "They became priests"
                ],
                "answer": 1
        }
]
    },
    {
        id: "doctrine-67",
        title: "Ch. 67: Toki Jonin",
        chapter: 67,
        youtubeId: "8BQ_i5FZJcE",
        quiz: [
        {
                "question": "Who was Toki Jonin?",
                "type": "multiple",
                "options": [
                        "A government official who persecuted Nichiren",
                        "A leading lay follower and scholar who received many important Gosho",
                        "A Chinese Buddhist monk",
                        "Nichiren Daishonin's brother"
                ],
                "answer": 1
        },
        {
                "question": "Toki Jonin received many of Nichiren Daishonin's most important doctrinal writings.",
                "type": "truefalse",
                "answer": true
        },
        {
                "question": "Toki Jonin later took Buddhist orders and became known as Nichijo.",
                "type": "truefalse",
                "answer": true
        }
]
    },
];

// --- Temple Directory ---
const TEMPLE_DATA = [
    { name: "Head Temple Taisekiji", location: "Fujinomiya, Japan", website: "https://www.nichirenshoshu.or.jp/eng/index.html", isHead: true },
    { name: "Myohoji Temple", location: "Los Angeles, CA, USA", website: "https://www.nst.org", isHead: false },
    { name: "Myoshinji Temple", location: "San Francisco, CA, USA", website: "https://nstmyoshinji.org", isHead: false },
    { name: "Myogyoji Temple", location: "West Chicago, IL, USA", website: "https://www.nstmyogyoji.org", isHead: false },
    { name: "Myosetsuji Temple", location: "Flushing, NY, USA", website: "https://nstny.org", isHead: false },
    { name: "Myosenji Temple", location: "Silver Spring, MD, USA", website: "https://nstmyosenji.org", isHead: false },
    { name: "Honseiji Temple", location: "Kaneohe, HI, USA", website: "https://honseiji.org", isHead: false },
    { name: "Myoshoji Temple", location: "Vancouver, Canada", website: "https://www.nst-canada.org", isHead: false },
    { name: "Shoboji Temple", location: "São Paulo, Brazil", website: "http://www.temploshoboji.org.br", isHead: false },
    { name: "NST Taiwan", location: "Taiwan", website: "http://nshtaiwan.org.tw", isHead: false }
];

// --- Progress Levels ---
const PROGRESS_LEVELS = [
    { name: "Basic", minAwards: 0, emoji: "🌱", color: "#CD7F32" },
    { name: "Informed", minAwards: 20, emoji: "📚", color: "#A8A8A8" },
    { name: "Well Informed", minAwards: 50, emoji: "🌟", color: "#D4A843" },
    { name: "Very Well Informed", minAwards: 70, emoji: "🪷", color: "#7B68EE" }
];
