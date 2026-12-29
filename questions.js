window.QUESTIONS = [
  {
    "id": 1,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q41",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "For R(A,B,C,D), F={A→B, C→D}, identify a candidate key.",
    "opts": [
      "{C}",
      "{A,C}",
      "{B,D}",
      "{A}"
    ],
    "answer": 1,
    "explanation": "A+={A,B}; C+={C,D}. AC+ covers all four, aur A,C dono required hain.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 2,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q42",
    "group": "State exams",
    "topic": "Relational algebra",
    "stem": "Which relational-algebra operator chooses particular attributes rather than rows?",
    "opts": [
      "Projection",
      "Join",
      "Selection",
      "Union"
    ],
    "answer": 0,
    "explanation": "Projection (π) columns choose karta hai. Selection (σ) rows filter karta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 3,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q43",
    "group": "State exams",
    "topic": "Models & ER",
    "stem": "Identify the item that is not a conceptual ER-diagram component.",
    "opts": [
      "Attribute",
      "Entity",
      "Index",
      "Relationship"
    ],
    "answer": 2,
    "explanation": "Index internal/physical access structure hai. ER diagram entity, relationship aur attribute represent karta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 4,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q44",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "A relation is already in 2NF. Which additional condition is the textbook test for 3NF?",
    "opts": [
      "Every attribute is atomic",
      "Partial dependencies are absent",
      "There is a single unique primary key",
      "No non-key attribute depends transitively on the primary key"
    ],
    "answer": 3,
    "explanation": "2NF partial dependency hatata hai. 3NF non-prime attributes ki transitive dependency remove karta hai (formal 3NF test: determinant superkey OR RHS prime).",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 5,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q46",
    "group": "State exams",
    "topic": "Relational algebra",
    "stem": "Select the identity that demonstrates associativity.",
    "opts": [
      "R ∪ (S ∪ T) = (R ∪ S) ∪ T",
      "R ∩ (S ∪ T) = (R ∩ S) ∪ T",
      "R ∪ S = S ∩ R",
      "R − (S − T) = (R − S) − T"
    ],
    "answer": 0,
    "explanation": "Union associative hai; parenthesization badalne par result same.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 6,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q47",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "On updating a foreign-key column, which condition must the DBMS enforce?",
    "opts": [
      "The replacement is NULL (if allowed) or matches a referenced row",
      "The replacement is absent from every table",
      "Always ignore the change",
      "It must be numeric"
    ],
    "answer": 0,
    "explanation": "FK ka non-NULL value referenced eligible key mein present hona chahiye. NULL tab possible hai jab NOT NULL constraint na ho.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 7,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q48",
    "group": "State exams",
    "topic": "Transactions & recovery",
    "stem": "The recovery manager is responsible for which ACID properties?",
    "opts": [
      "Concurrency management",
      "Disk-space allocation",
      "User authentication",
      "Atomicity and durability"
    ],
    "answer": 3,
    "explanation": "Recovery loser transactions ko undo aur necessary committed effects ko redo karke atomicity/durability ensure karta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 8,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q49",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "Assume compatible Name data types. What is returned by:\nSELECT Name FROM Employees WHERE Department='IT'\nUNION\nSELECT Name FROM FormerEmployees WHERE ExitReason='Resigned';",
    "opts": [
      "Names including all duplicates",
      "An error for all different types",
      "Only names common to both result sets",
      "Distinct names across the two results"
    ],
    "answer": 3,
    "explanation": "UNION set semantics mein duplicates remove karta hai. UNION ALL duplicates retain karta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 9,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q50",
    "group": "State exams",
    "topic": "Models & ER",
    "stem": "Assertion: Persistent objects in object-oriented databases survive termination of the program. Reason: They exist only in volatile memory and disappear once execution ends.",
    "opts": [
      "Assertion false, reason true",
      "Both true",
      "Assertion true, reason false",
      "Both false"
    ],
    "answer": 2,
    "explanation": "Persistent objects disk/nonvolatile storage se future sessions mein retrieve kiye ja sakte hain. Volatile-only objects transient hote hain.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 10,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q51",
    "group": "State exams",
    "topic": "Transactions & recovery",
    "stem": "Which ACID property makes transaction execution all-or-nothing?",
    "opts": [
      "Atomicity",
      "Durability",
      "Isolation",
      "Consistency"
    ],
    "answer": 0,
    "explanation": "Saare operations commit honge ya incomplete effects rollback honge.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 11,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q52",
    "group": "State exams",
    "topic": "Models & ER",
    "stem": "Which characteristic defines a weak entity in an ER model?",
    "opts": [
      "Represents relationships alone",
      "Always has independent identifier attributes",
      "Own primary key is sufficient",
      "Identification depends on an owner entity"
    ],
    "answer": 3,
    "explanation": "Weak entity ka partial key owner PK ke saath combine hota hai for unique identification.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 12,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q53",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "What does BCNF primarily address?",
    "opts": [
      "Redundancy due to functional dependencies",
      "Guaranteed reduction of database size",
      "All multivalued dependencies",
      "Query speed"
    ],
    "answer": 0,
    "explanation": "Har nontrivial FD ka determinant superkey hona chahiye. MVDs 4NF ka subject hain.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 13,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q55",
    "group": "State exams",
    "topic": "Relational algebra",
    "stem": "R(A,B,C) and S(B,C,D) are joined naturally. Which result schema is correct?",
    "opts": [
      "(A,B,C,C,D)",
      "(A,B,C)",
      "(A,B,D)",
      "(A,B,C,D)"
    ],
    "answer": 3,
    "explanation": "Natural join common B and C ko ek hi baar retain karta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 14,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q56",
    "group": "State exams",
    "topic": "Relational algebra",
    "stem": "Choose the RA expression selecting all employees with salary greater than 40000 and location Delhi.",
    "opts": [
      "σ(salary>40000 ∧ location='Delhi')(emp)",
      "π(salary>40000 ∧ location=Delhi)(emp)",
      "π(salary>40000 ∧ location='Delhi')(emp)",
      "σ(salary<40000 ∧ location=Delhi)(emp)"
    ],
    "answer": 0,
    "explanation": "Row filter ke liye σ aur dono conditions ke liye AND chahiye.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 15,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q57",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "Why is embedded SQL used?",
    "opts": [
      "Graphical scripting interface",
      "Translate SQL to natural language",
      "Optimize execution plans",
      "Execute SQL from host programming code"
    ],
    "answer": 3,
    "explanation": "Embedded SQL host language (such as C) ki program statements ke andar database commands deta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 16,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q58",
    "group": "State exams",
    "topic": "Models & ER",
    "stem": "What is the purpose of data abstraction in DBMS?",
    "opts": [
      "Expose entire database design to users",
      "Only reduce redundancy",
      "Hide storage/implementation details",
      "Only optimize query performance"
    ],
    "answer": 2,
    "explanation": "Abstraction irrelevant low-level details hide karke data ka suitable view deta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 17,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q59",
    "group": "State exams",
    "topic": "Transactions & recovery",
    "stem": "Five distinct transactions each contain two operations. How many different serial schedules are possible?",
    "opts": [
      "10",
      "120",
      "5",
      "25"
    ],
    "answer": 1,
    "explanation": "Serial schedule mein poore transactions permute hote hain: 5! = 120.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 18,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q60",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "SELECT Course FROM STUDENT GROUP BY Course HAVING COUNT(*) > 10;  What does this query produce?",
    "opts": [
      "An error: WHERE missing",
      "Every course",
      "Courses with over ten student records",
      "Courses with exactly ten student records"
    ],
    "answer": 2,
    "explanation": "GROUP BY course-wise groups. HAVING COUNT(*)>10 groups ko filter karta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 19,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q63",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "Match (i) Trigger, (ii) Cursor, (iii) Stored procedure, (iv) View with (a) virtual derived table, (b) automatic event action, (c) row-by-row query-result access, (d) stored SQL program.",
    "opts": [
      "i-a, ii-b, iii-c, iv-d",
      "i-b, ii-d, iii-c, iv-a",
      "i-b, ii-c, iii-d, iv-a",
      "i-d, ii-c, iii-b, iv-a"
    ],
    "answer": 2,
    "explanation": "Trigger event par; cursor row-by-row; procedure stored routine; view virtual query relation.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 20,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q64",
    "group": "State exams",
    "topic": "Transactions & recovery",
    "stem": "Select a commonly used DBMS concurrency-control method.",
    "opts": [
      "Data aggregation",
      "Query optimization",
      "Primary indexing",
      "Two-phase locking"
    ],
    "answer": 3,
    "explanation": "2PL locks acquire/release karne ke phases define karta hai to guarantee conflict serializability.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 21,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q67",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "Which statement correctly distinguishes a candidate key from a superkey?",
    "opts": [
      "Every superkey is a candidate key",
      "Every candidate key contains all attributes",
      "A candidate key is a minimal superkey",
      "A candidate key must include a foreign key"
    ],
    "answer": 2,
    "explanation": "Minimal means koi redundant attribute nahi; remove karoge toh uniqueness guarantee fail.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 22,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q69",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "A combined StudentCourses table cannot hold a new course until somebody enrolls. Which anomaly is this?",
    "opts": [
      "Update",
      "Deletion",
      "View",
      "Insertion"
    ],
    "answer": 3,
    "explanation": "Independent course data ko student data ke bina insert nahi kar paana insertion anomaly hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 23,
    "exam": "RPSC Analyst-cum-Programmer · 20 Aug 2025 · Q70",
    "group": "State exams",
    "topic": "Storage & indexing",
    "stem": "What is the optimizer's main objective?",
    "opts": [
      "Encrypt query data",
      "Check syntax",
      "Normalize schema",
      "Find a low-cost efficient execution plan"
    ],
    "answer": 3,
    "explanation": "Optimizer logical equivalent plans aur physical access paths compare karke cost kam karta hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-analyst-cum-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 24,
    "exam": "RPSC Programmer · 27 Oct 2024 · Q51",
    "group": "State exams",
    "topic": "Relational algebra",
    "stem": "For Student and Faculty, compare: (a) S−F; (b) (S∩F)∪(F∩S); (c) (S∪F)−(S∩F); (d) S∩F. Which expressions are equivalent?",
    "opts": [
      "b,c,d",
      "b,d",
      "a,b",
      "b,c"
    ],
    "answer": 1,
    "explanation": "Intersection commutative aur union idempotent: (S∩F)∪(F∩S)=S∩F.",
    "url": "https://pyqsaarthi.com/paper/rpsc-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 25,
    "exam": "RPSC Programmer · 27 Oct 2024 · Q62",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "A relation visible to users but not a stored base relation in the logical model is called what?",
    "opts": [
      "Tuple",
      "View",
      "Instance",
      "Schema"
    ],
    "answer": 1,
    "explanation": "Ordinary view ek query-defined virtual relation hai.",
    "url": "https://pyqsaarthi.com/paper/rpsc-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 26,
    "exam": "RPSC Programmer · 27 Oct 2024 · Q75",
    "group": "State exams",
    "topic": "Models & ER",
    "stem": "A structured collection of logically associated data is termed:",
    "opts": [
      "Transaction",
      "Metadata",
      "Database",
      "Data type"
    ],
    "answer": 2,
    "explanation": "Database stores logically related data; metadata describes its structure.",
    "url": "https://pyqsaarthi.com/paper/rpsc-programmer-doit-and-c-paper-i-2024/",
    "type": "MCQ"
  },
  {
    "id": 27,
    "exam": "RSSB Basic Computer Instructor · 22 Aug 2026 · Q52",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "R(A,B,C), A→B and B→C, A is the only candidate key. Highest normal form?",
    "opts": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": 1,
    "explanation": "Single column key means no partial dependency. B→C transitive dependency hai with nonprime C, so 3NF fail.",
    "url": "https://www.surakuacademy.com/sa-data/student-corner/basic-computerp-instructor-bci-2026-paper-2-with-final-answer-key.pdf",
    "type": "MCQ"
  },
  {
    "id": 28,
    "exam": "RSSB Basic Computer Instructor · 22 Aug 2026 · Q58",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "Which case illustrates an update anomaly?",
    "opts": [
      "New course cannot be entered until enrollment",
      "Deleting final employee removes department information",
      "Changing one customer's phone requires updating many tuples",
      "A foreign key lacks a referenced match"
    ],
    "answer": 2,
    "explanation": "Same fact repeated across tuples, so update must happen multiple places. A insertion; B deletion; D RI violation.",
    "url": "https://www.surakuacademy.com/sa-data/student-corner/basic-computerp-instructor-bci-2026-paper-2-with-final-answer-key.pdf",
    "type": "MCQ"
  },
  {
    "id": 29,
    "exam": "RSSB Basic Computer Instructor · 22 Aug 2026 · Q91",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "In GROUP BY queries, which clause limits rows before forming groups?",
    "opts": [
      "WHERE",
      "HAVING",
      "FILTER",
      "LIMIT"
    ],
    "answer": 0,
    "explanation": "WHERE filters input rows before GROUP BY. HAVING filters groups after aggregation.",
    "url": "https://www.surakuacademy.com/sa-data/student-corner/basic-computerp-instructor-bci-2026-paper-2-with-final-answer-key.pdf",
    "type": "MCQ"
  },
  {
    "id": 30,
    "exam": "RSSB Basic Computer Instructor · 22 Aug 2026 · Q92",
    "group": "State exams",
    "topic": "Relational algebra",
    "stem": "R has 200 tuples, S has 100. A is primary key of S. Maximum rows of equijoin R.A=S.A?",
    "opts": [
      "200",
      "100",
      "20,000",
      "Cannot be determined"
    ],
    "answer": 0,
    "explanation": "S.A unique hai. Har R tuple at most one S tuple match karega. Thus at most 200.",
    "url": "https://www.surakuacademy.com/sa-data/student-corner/basic-computerp-instructor-bci-2026-paper-2-with-final-answer-key.pdf",
    "type": "MCQ"
  },
  {
    "id": 31,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q51 (A)",
    "group": "State exams",
    "topic": "Models & ER",
    "stem": "What is the centralized store of database metadata called?",
    "opts": [
      "Data dictionary",
      "Data model",
      "Journal",
      "Schema"
    ],
    "answer": 0,
    "explanation": "Data dictionary/catalog stores table names, columns, data types and constraints.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 32,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q52 (A)",
    "group": "State exams",
    "topic": "Models & ER",
    "stem": "A supertype attribute used to identify the relevant subtype is called what?",
    "opts": [
      "Composite",
      "Derived",
      "Discriminator",
      "Multivalued"
    ],
    "answer": 2,
    "explanation": "Discriminator subtype membership indicate karta hai, e.g. employeeType=Developer.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 33,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q53 (A)",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "In the textbook shorthand, BCNF plus no nontrivial MVD violations corresponds to which normal form?",
    "opts": [
      "First",
      "Second",
      "Third",
      "Fourth"
    ],
    "answer": 3,
    "explanation": "4NF requires each nontrivial multivalued dependency ka determinant superkey.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 34,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q55 (A)",
    "group": "State exams",
    "topic": "Keys & normalization",
    "stem": "A relation still contains repeating attribute groups. Which description fits?",
    "opts": [
      "1NF",
      "2NF",
      "3NF",
      "Not normalized"
    ],
    "answer": 3,
    "explanation": "1NF atomic values demand karta hai; repeating groups not 1NF.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 35,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q57 (A)",
    "group": "State exams",
    "topic": "Relational algebra",
    "stem": "Which join also returns unmatched rows from at least one relation in addition to matching rows?",
    "opts": [
      "Equijoin",
      "Inner join",
      "Natural join",
      "Outer join"
    ],
    "answer": 3,
    "explanation": "Outer joins unmatched side ko NULL-extended rows ke saath preserve karte hain.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 36,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q58 (A)",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "Which kind of subquery refers to outer-query column values and may be reevaluated for outer rows?",
    "opts": [
      "Correlated",
      "Multiple column",
      "Multiple row",
      "Single row"
    ],
    "answer": 0,
    "explanation": "Correlated subquery outer row se value leti hai; independent subquery outside reference ke bina execute hoti hai.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 37,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q59 (A)",
    "group": "State exams",
    "topic": "Transactions & recovery",
    "stem": "Which lock granularity allows other transactions to access different rows of the same table?",
    "opts": [
      "Column-level",
      "Row-level",
      "Page-level",
      "Table-level"
    ],
    "answer": 1,
    "explanation": "Row-level lock individual row ko lock karta hai; independent rows can be accessed concurrently.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 38,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q61 (A)",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "Which SQL procedural construct acts like a pointer to the current row of a result set?",
    "opts": [
      "Buffer",
      "Cursor",
      "Result set",
      "Trigger"
    ],
    "answer": 1,
    "explanation": "Cursor result-set ko row by row FETCH karne deta hai.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 39,
    "exam": "Kerala PSC Assistant Programmer / Deputy Manager IT · 20 May 2026 · Q62 (A)",
    "group": "State exams",
    "topic": "SQL & constraints",
    "stem": "Which clause is unsuitable for a straightforward modifiable join view?",
    "opts": [
      "DELETE",
      "GROUP BY",
      "INSERT",
      "UPDATE"
    ],
    "answer": 1,
    "explanation": "GROUP BY multiple base rows combine karta hai; resulting aggregate row ko base row se uniquely map karna possible nahi.",
    "url": "https://keralapsc.gov.in/sites/default/files/2026-05/050-2026-A.pdf",
    "type": "MCQ"
  },
  {
    "id": 40,
    "exam": "GATE CSE 2026 CS1 · Q30",
    "group": "GATE",
    "topic": "Keys & normalization",
    "stem": "For attributes P,Q,R,S, which FD implications hold universally?",
    "opts": [
      "PQ→R and P→R imply Q→R",
      "PQ→R implies P→R or Q→R",
      "P→R and Q→S imply PQ→RS",
      "P→R implies PQ→R"
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "C and D follow augmentation plus union. Composite determinant ko arbitrarily split nahi kar sakte.",
    "url": "https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf#page=22",
    "type": "MSQ"
  },
  {
    "id": 41,
    "exam": "GATE CSE 2026 CS1 · Q31",
    "group": "GATE",
    "topic": "Keys & normalization",
    "stem": "Select true statements about dependency preservation.",
    "opts": [
      "Dependency-preserving 3NF decomposition always possible",
      "Dependency-preserving 1NF decomposition always possible",
      "Dependency-preserving BCNF decomposition not always possible",
      "Dependency-preserving 2NF decomposition not always possible"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "3NF synthesis preserves dependencies; it also satisfies 2NF and 1NF. BCNF may lose dependencies.",
    "url": "https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf#page=23",
    "type": "MSQ"
  },
  {
    "id": 42,
    "exam": "GATE CSE 2026 CS1 · Q65",
    "group": "GATE",
    "topic": "Keys & normalization",
    "stem": "R(A,B,C,D) has exactly two candidate keys {A,B}, {A,C}. Count distinct superkeys.",
    "opts": [],
    "answer": "6",
    "explanation": "AB ke 4 supersets, AC ke 4; common ABC, ABCD (2). 4+4−2=6.",
    "url": "https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf#page=46",
    "type": "NAT"
  },
  {
    "id": 43,
    "exam": "GATE CSE 2026 CS2 · Q20",
    "group": "GATE",
    "topic": "Transactions & recovery",
    "stem": "T1 and T2 access object A concurrently. Which access combination guarantees no conflict on A?",
    "opts": [
      "Both only read A",
      "T1 reads; T2 writes",
      "T1 writes; T2 reads",
      "Both write"
    ],
    "answer": 0,
    "explanation": "Conflict same data item, distinct transactions, at least one write. R-R never conflicts.",
    "url": "https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf#page=17",
    "type": "MCQ"
  },
  {
    "id": 44,
    "exam": "GATE CSE 2023 · degree question (Q6 in subject sequence)",
    "group": "GATE",
    "topic": "Models & ER",
    "stem": "Degree/arity of a relation denotes which quantity?",
    "opts": [
      "Number of schema attributes",
      "Number of tuples",
      "Number of entries in all cells",
      "Number of distinct attribute domains"
    ],
    "answer": 0,
    "explanation": "Degree=columns; cardinality=rows.",
    "url": "https://gateoverflow.in/399306/gate-cse-2023-question-6",
    "type": "MCQ"
  },
  {
    "id": 45,
    "exam": "GATE CSE 2023 · Q61 official booklet",
    "group": "GATE",
    "topic": "SQL & constraints",
    "stem": "Student(rollNum,name,gender,marks):\n(1,Naman,M,62), (2,Aliya,F,70), (3,Aliya,F,80), (4,James,M,82), (5,Swati,F,65).\nSELECT * FROM Student WHERE gender='F' AND marks>65;\nHow many rows?",
    "opts": [],
    "answer": "2",
    "explanation": "Roll 2 & 3 match. Roll 5 has marks exactly 65 (strict >). Duplicate name doesn't merge distinct tuples.",
    "url": "https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf#page=64",
    "type": "NAT"
  },
  {
    "id": 46,
    "exam": "GATE CSE 2022 · Q4",
    "group": "GATE",
    "topic": "Keys & normalization",
    "stem": "Which statement about normal forms is true in the usual nonempty-FD determinant textbook convention?",
    "opts": [
      "A relation of two attributes is in BCNF",
      "All-prime attributes guarantee BCNF",
      "Every relation has at least one nonprime attribute",
      "BCNF decomposition necessarily preserves all FDs"
    ],
    "answer": 0,
    "explanation": "For two attributes, any relevant nontrivial dependency with nonempty determinant makes its determinant a key. All-prime implies 3NF, not necessarily BCNF.",
    "url": "https://gateoverflow.in/371932/gate-cse-2022-question-4",
    "type": "MCQ"
  },
  {
    "id": 47,
    "exam": "GATE CSE 2022 · Q21",
    "group": "GATE",
    "topic": "Keys & normalization",
    "stem": "R(A,B,C,D,E); FDs AB→C, BC→D, C→E. How many superkeys?",
    "opts": [],
    "answer": "8",
    "explanation": "A and B never appear RHS, so every key contains AB. AB+ all attributes. 2^(5−2)=8.",
    "url": "https://gateoverflow.in/371915/gate-cse-2022-question-21",
    "type": "NAT"
  },
  {
    "id": 48,
    "exam": "GATE CSE 2022 · Q29",
    "group": "GATE",
    "topic": "Transactions & recovery",
    "stem": "S: R4(x), R2(x), R3(x), R1(y), W1(y), W2(x), W3(y), R4(y). Identify a conflict-equivalent serial schedule.",
    "opts": [
      "T1→T3→T4→T2",
      "T1→T4→T3→T2",
      "T4→T1→T3→T2",
      "T3→T1→T4→T2"
    ],
    "answer": 0,
    "explanation": "Edges T4→T2, T3→T2 (x); T1→T3, T1→T4, T3→T4 (y). Order 1,3,4,2.",
    "url": "https://gateoverflow.in/371907/gate-cse-2022-question-29",
    "type": "MCQ"
  },
  {
    "id": 49,
    "exam": "GATE CSE 2022 · Q46",
    "group": "GATE",
    "topic": "SQL & constraints",
    "stem": "Students S01,S02,S03,S04,S05. D01 courses: C11,C12. Register tuples:\n(S01,C11),(S01,C12),(S02,C11),(S03,C21),(S03,C22),(S03,C23),(S04,C11),(S04,C12),(S05,C11),(S05,C21).\nA query returns students having no missing D01 course (NOT EXISTS of D01 course set EXCEPT their registered courses). How many rows?",
    "opts": [],
    "answer": "2",
    "explanation": "S01 and S04 registered both C11,C12. Remaining students miss at least one.",
    "url": "https://gateoverflow.in/371890/gate-cse-2022-question-46",
    "type": "NAT"
  },
  {
    "id": 50,
    "exam": "GATE CSE 2021 Set 2 · Q6",
    "group": "GATE",
    "topic": "SQL & constraints",
    "stem": "S1: A relation can have at most one foreign key. S2: A foreign key cannot reference rows of its own relation. Select truth combination.",
    "opts": [
      "Both true",
      "S1 true, S2 false",
      "S1 false, S2 true",
      "Both false"
    ],
    "answer": 3,
    "explanation": "Multiple FKs possible; self-FK also legal, e.g. Employee.ManagerID→Employee.EmpID.",
    "url": "https://gateoverflow.in/357534/gate-cse-2021-set-2-question-6",
    "type": "MCQ"
  },
  {
    "id": 51,
    "exam": "GATE CSE 2021 Set 1 · Q33",
    "group": "GATE",
    "topic": "Keys & normalization",
    "stem": "R(P,Q,S,T,X,Y,Z,W), FDs PQ→X, P→YX, Q→Y, Y→ZW.\nD1: (PQST),(PTX),(QY),(YZW).\nD2: (PQS),(TX),(QY),(YZW).\nClassify these decompositions.",
    "opts": [
      "D1 lossless, D2 lossy",
      "D1 lossy, D2 lossless",
      "Both lossless",
      "Both lossy"
    ],
    "answer": 0,
    "explanation": "D1 join on PT→X, Q→Y, Y→ZW. D2 has disconnected TX relation, creating spurious combinations.",
    "url": "https://gateoverflow.in/357418/gate-cse-2021-set-1-question-33",
    "type": "MCQ"
  },
  {
    "id": 52,
    "exam": "GATE CSE 2020 · Q13",
    "group": "GATE",
    "topic": "SQL & constraints",
    "stem": "Catalogue(sno,pno,cost):\n(S1,P1,150),(S1,P2,50),(S1,P3,100),(S2,P4,200),(S2,P5,250),(S3,P1,250),(S3,P2,150),(S3,P5,300),(S3,P4,250).\nSuppliers has one row per S1,S2,S3. Join suppliers with catalogue and retain cost > average cost of P4, selecting sno,sname without DISTINCT. Number of results?",
    "opts": [
      "4",
      "5",
      "0",
      "2"
    ],
    "answer": 0,
    "explanation": "AVG(P4)=(200+250)/2=225. Four catalogue rows cost >225, duplicates retained.",
    "url": "https://gateoverflow.in/333218/gate-cse-2020-question-13",
    "type": "MCQ"
  },
  {
    "id": 53,
    "exam": "GATE CSE 2020 · Q14",
    "group": "GATE",
    "topic": "Models & ER",
    "stem": "In Chen ER notation, how is the identifying many-to-one relationship for a weak entity drawn?",
    "opts": [
      "Double-bordered diamond",
      "Double-bordered rectangle",
      "Double oval",
      "Oval with underlined label"
    ],
    "answer": 0,
    "explanation": "Double diamond = identifying relationship; double rectangle = weak entity itself.",
    "url": "https://gateoverflow.in/333217/gate-cse-2020-question-14",
    "type": "MCQ"
  },
  {
    "id": 54,
    "exam": "GATE CSE 2020 · Q36",
    "group": "GATE",
    "topic": "Keys & normalization",
    "stem": "R is in 3NF but not BCNF. Which condition must hold?",
    "opts": [
      "Nontrivial X→A with X not superkey and A prime",
      "Nontrivial X→A with X not superkey, A nonprime and X not proper subset of any key",
      "Nontrivial X→A with X not superkey, A nonprime and X proper subset of a key",
      "A cell contains a set, not an atomic value"
    ],
    "answer": 0,
    "explanation": "If X not superkey, 3NF only permits nontrivial FD when RHS A prime. BCNF forbids it.",
    "url": "https://gateoverflow.in/333195/gate-cse-2020-question-36",
    "type": "MCQ"
  },
  {
    "id": 55,
    "exam": "GATE CSE 2020 · Q37",
    "group": "GATE",
    "topic": "Transactions & recovery",
    "stem": "Schedule: r1(A), r2(B), w2(B), r1(C), r2(D), w1(D), w2(C), w1(B), c1, c2. Pick a conflict-equivalent schedule.",
    "opts": [
      "r2(B),w2(B),r2(D),r1(A),r1(C),w1(D),w1(B),w2(C),c1,c2",
      "r1(A),r1(C),w1(D),w1(B),r2(B),w2(B),r2(D),w2(C),c1,c2",
      "r1(A),r1(C),w1(D),r2(B),w2(B),r2(D),w1(B),w2(C),c1,c2",
      "r2(B),w2(B),r2(D),w2(C),r1(A),r1(C),w1(D),w1(B),c1,c2"
    ],
    "answer": 0,
    "explanation": "Preserve r2(D) before w1(D), w2(B) before w1(B), r1(C) before w2(C). Only A preserves all.",
    "url": "https://gateoverflow.in/333194/gate-cse-2020-question-37",
    "type": "MCQ"
  },
  {
    "id": 56,
    "exam": "GATE CSE 2019 · Q55",
    "group": "GATE",
    "topic": "Relational algebra",
    "stem": "P(X,Y,Z)={(X1,Y1,Z1),(X1,Y1,Z2),(X2,Y2,Z2),(X2,Y4,Z4)}; Q(X,Y,T)={(X2,Y1,2),(X1,Y2,5),(X1,Y1,6),(X3,Y3,1)}; R(Y,V)={(Y1,V1),(Y3,V2),(Y2,V3),(Y2,V2)}.\nCount tuples in πX(σ(P.Y=R.Y ∧ R.V=V2)(P×R)) − πX(σ(Q.Y=R.Y ∧ Q.T>2)(Q×R)).",
    "opts": [],
    "answer": "1",
    "explanation": "First projection={X2}, second={X1}; difference={X2}. One tuple.",
    "url": "https://gateoverflow.in/302793/gate-cse-2019-question-55",
    "type": "NAT"
  },
  {
    "id": 57,
    "exam": "GATE CSE 2018 · Q41",
    "group": "GATE",
    "topic": "Relational algebra",
    "stem": "r(A,B), s(B,C); s.B is PK and r.B references s.B; no NULLs. Q = r ⋈ σ(B<5)(s). LOJ denotes natural left outer join. Which expression need not equal Q?",
    "opts": [
      "σ(B<5)(r⋈s)",
      "σ(B<5)(r LOJ s)",
      "r LOJ σ(B<5)(s)",
      "σ(B<5)(r) LOJ s"
    ],
    "answer": 2,
    "explanation": "Filtering s then left outer joining keeps unmatched r tuples (B≥5) with NULL C. Q is inner join, so these disappear.",
    "url": "https://gateoverflow.in/204115/gate-cse-2018-question-41",
    "type": "MCQ"
  },
  {
    "id": 58,
    "exam": "UGC NET Dec 2015 · Paper III · Q60",
    "group": "UGC NET",
    "topic": "SQL & constraints",
    "stem": "R(A,B)={(1,2),(1,3),(3,4)}; S(B,C)={(2,5),(4,6),(7,8)}. Counts from FULL OUTER JOIN ON R.B=S.B, then INNER JOIN?",
    "opts": [
      "2 and 6",
      "6 and 2",
      "2 and 4",
      "4 and 2"
    ],
    "answer": 3,
    "explanation": "Two matching pairs (B=2,4), one unmatched R row, one unmatched S row. Full=4, inner=2.",
    "url": "https://ugcnetonline.in/question_papers/Dec%202015/Paper%203/D%208715%20Paper%20III%20Computer%20Science%20and%20Application.pdf#page=11",
    "type": "MCQ"
  },
  {
    "id": 59,
    "exam": "UGC NET Dec 2015 · Paper III · Q61",
    "group": "UGC NET",
    "topic": "SQL & constraints",
    "stem": "SELECT Name FROM People WHERE Age>21 yields 10 rows; Height>180 yields 7 rows. What is a possible row count when conditions are combined with OR?",
    "opts": [
      "3",
      "7",
      "10",
      "21"
    ],
    "answer": 2,
    "explanation": "Union count between max(10,7)=10 and sum=17. 10 possible if smaller set subset of larger.",
    "url": "https://ugcnetonline.in/question_papers/Dec%202015/Paper%203/D%208715%20Paper%20III%20Computer%20Science%20and%20Application.pdf#page=12",
    "type": "MCQ"
  },
  {
    "id": 60,
    "exam": "UGC NET Dec 2015 · Paper III · Q63",
    "group": "UGC NET",
    "topic": "Relational algebra",
    "stem": "R(A,B)={(1,2),(3,2),(5,6),(7,8),(9,8)}; S(B,C)={(6,2),(2,4),(8,1),(8,3),(2,5)}; T(A,C)={(7,1),(1,2),(9,3),(5,4),(3,5)}.\nEvaluate π(A,B)(R⋈T) ⋈ π(B,C)(S⋈T) (all natural joins).",
    "opts": [
      "(1,2,4),(1,2,5),(3,2,4),(3,2,5),(5,6,2),(7,8,1),(7,8,3),(9,8,1),(9,8,3)",
      "(1,2,2),(3,2,5),(5,6,4),(7,8,1),(9,8,3)",
      "(1,6,2),(3,2,5),(5,2,4),(7,8,1),(9,8,3)",
      "(3,2,5),(7,8,1),(9,8,3)"
    ],
    "answer": 0,
    "explanation": "All R.A and S.C values occur in T. Projecting leaves R and S unchanged. Natural join on B produces 9 rows.",
    "url": "https://ugcnetonline.in/question_papers/Dec%202015/Paper%203/D%208715%20Paper%20III%20Computer%20Science%20and%20Application.pdf#page=12",
    "type": "MCQ"
  },
  {
    "id": 61,
    "exam": "UGC NET July 2016 · Paper II · Q17",
    "group": "UGC NET",
    "topic": "Models & ER",
    "stem": "Which statements are false? I Views can limit access. II ER diagrams model concepts. III Update anomaly means inability to insert independent data. IV SQL is procedural.",
    "opts": [
      "I and IV",
      "III and IV",
      "I,II,III",
      "II,III,IV"
    ],
    "answer": 1,
    "explanation": "III actually describes insertion anomaly. IV false because SQL is declarative. Views & ER diagrams statements true.",
    "url": "https://www.ugcnetonline.in/question_papers/July%202016/P-II/J-87-16-II%20_Computer%20Science.pdf#page=6",
    "type": "MCQ"
  },
  {
    "id": 62,
    "exam": "UGC NET July 2016 · Paper II · Q18",
    "group": "UGC NET",
    "topic": "SQL & constraints",
    "stem": "Which is NOT a legitimate reason to use NULL in a relational database?",
    "opts": [
      "Fill primary-key columns with NULL to permit duplicate tuples",
      "Differentiate missing values from zero/empty string",
      "Mark unknown data",
      "Mark inapplicable data"
    ],
    "answer": 0,
    "explanation": "PK NULL entity integrity violate karta hai. NULL unknown or not applicable represent kar sakta hai.",
    "url": "https://www.ugcnetonline.in/question_papers/July%202016/P-II/J-87-16-II%20_Computer%20Science.pdf#page=7",
    "type": "MCQ"
  },
  {
    "id": 63,
    "exam": "UGC NET July 2018 · Paper II · Q61",
    "group": "UGC NET",
    "topic": "Relational algebra",
    "stem": "Which join retains matching rows without adding nonmatching rows?",
    "opts": [
      "Inner join",
      "Outer join",
      "Semi join",
      "Anti join"
    ],
    "answer": 0,
    "explanation": "Inner join all matched combinations return karta hai; semi join ek side ke matches return karta hai.",
    "url": "https://www.ugcnetonline.in/question_papers/July%202018/Paper%20II/08072018/J%2008718%20Paper%20II%20Computer%20Science.pdf#page=15",
    "type": "MCQ"
  },
  {
    "id": 64,
    "exam": "UGC NET July 2018 · Paper II · Q62",
    "group": "UGC NET",
    "topic": "SQL & constraints",
    "stem": "Book(title,price), all prices distinct. SELECT title FROM book B WHERE (SELECT COUNT(*) FROM book T WHERE T.price>B.price)<7; What does it list?",
    "opts": [
      "Six most expensive books",
      "Sixth most expensive book",
      "Seven most expensive books",
      "Seventh most expensive book"
    ],
    "answer": 2,
    "explanation": "Count more expensive prices 0 to 6 qualifies. Hence top seven books.",
    "url": "https://www.ugcnetonline.in/question_papers/July%202018/Paper%20II/08072018/J%2008718%20Paper%20II%20Computer%20Science.pdf#page=15",
    "type": "MCQ"
  },
  {
    "id": 65,
    "exam": "UGC NET July 2018 · Paper II · Q64",
    "group": "UGC NET",
    "topic": "Keys & normalization",
    "stem": "Correctly converting ER entities into classical relations guarantees at least which normal form?",
    "opts": [
      "1NF",
      "2NF",
      "3NF",
      "4NF"
    ],
    "answer": 0,
    "explanation": "ER-to-relational conversion atomic domains impose karta hai; further FDs normalization demand kar sakti hain.",
    "url": "https://www.ugcnetonline.in/question_papers/July%202018/Paper%20II/08072018/J%2008718%20Paper%20II%20Computer%20Science.pdf#page=15",
    "type": "MCQ"
  },
  {
    "id": 66,
    "exam": "UGC NET July 2018 · Paper II · Q67",
    "group": "UGC NET",
    "topic": "Keys & normalization",
    "stem": "For a many-to-one relationship from entity R1 to R2, which functional dependency represents its maximum cardinality?",
    "opts": [
      "PK(R1)→PK(R2)",
      "PK(R2)→PK(R1)",
      "Both directions hold",
      "Either direction holds"
    ],
    "answer": 0,
    "explanation": "Many side se har entity at most one R2 ko identify karti hai, isliye R1 key determines R2 key.",
    "url": "https://www.ugcnetonline.in/question_papers/July%202018/Paper%20II/08072018/J%2008718%20Paper%20II%20Computer%20Science.pdf#page=16",
    "type": "MCQ"
  },
  {
    "id": 67,
    "exam": "UGC NET Dec 2023 · Q13",
    "group": "UGC NET",
    "topic": "SQL & constraints",
    "stem": "CREATE TABLE T belongs to which category?",
    "opts": [
      "Normalization",
      "DML",
      "DDL",
      "Primary key"
    ],
    "answer": 2,
    "explanation": "CREATE schema define karta hai, hence Data Definition Language.",
    "url": "https://thebinarybrothers.com/ugc-net-paper-2-computer-science-unit-4-database-management-systems-pyq-december-2023/",
    "type": "MCQ"
  },
  {
    "id": 68,
    "exam": "UGC NET Dec 2023 · Q69",
    "group": "UGC NET",
    "topic": "Keys & normalization",
    "stem": "Match (a) BCNF, (b) 5NF, (c) 1NF, (d) 4NF with (I) JDs implied by candidate keys, (II) scalar domains, (III) MVDs implied by candidate keys, (IV) FDs implied by candidate keys.",
    "opts": [
      "a-III,b-II,c-I,d-IV",
      "a-IV,b-I,c-II,d-III",
      "a-II,b-III,c-IV,d-I",
      "a-IV,b-I,c-III,d-II"
    ],
    "answer": 1,
    "explanation": "BCNF→FD, 5NF→JD, 1NF→atomic domains, 4NF→MVD.",
    "url": "https://thebinarybrothers.com/ugc-net-paper-2-computer-science-unit-4-database-management-systems-pyq-december-2023/",
    "type": "MCQ"
  },
  {
    "id": 69,
    "exam": "UGC NET Dec 2023 · Q96",
    "group": "UGC NET",
    "topic": "Relational algebra",
    "stem": "X(S,Si,C): (J,1,M),(B,2,N),(R,3,H),(T,4,G). Y(S,P,D): (J,S1,CA),(B,P1,AB),(R,D1,DC),(A,H1,MD). Number of tuples in X LEFT OUTER JOIN Y on S?",
    "opts": [
      "1",
      "3",
      "4",
      "6"
    ],
    "answer": 2,
    "explanation": "J,B,R match; T preserved with NULL Y attributes. 4 rows.",
    "url": "https://thebinarybrothers.com/ugc-net-paper-2-computer-science-unit-4-database-management-systems-pyq-december-2023/",
    "type": "MCQ"
  },
  {
    "id": 70,
    "exam": "UGC NET Dec 2023 · Q98",
    "group": "UGC NET",
    "topic": "Relational algebra",
    "stem": "Which join retrieves all rows from X and Y, replacing missing attributes with NULL?",
    "opts": [
      "Left outer",
      "Right outer",
      "Natural",
      "Full outer"
    ],
    "answer": 3,
    "explanation": "Full outer join unmatched rows of both sides preserve karta hai.",
    "url": "https://thebinarybrothers.com/ugc-net-paper-2-computer-science-unit-4-database-management-systems-pyq-december-2023/",
    "type": "MCQ"
  },
  {
    "id": 71,
    "exam": "UGC NET Dec 2023 · Q100",
    "group": "UGC NET",
    "topic": "Relational algebra",
    "stem": "Relations X and Y contain four tuples each. How many tuples does their Cartesian product return?",
    "opts": [
      "16",
      "12",
      "4",
      "32"
    ],
    "answer": 0,
    "explanation": "Every X tuple combines with every Y tuple, 4×4=16.",
    "url": "https://thebinarybrothers.com/ugc-net-paper-2-computer-science-unit-4-database-management-systems-pyq-december-2023/",
    "type": "MCQ"
  }
];
