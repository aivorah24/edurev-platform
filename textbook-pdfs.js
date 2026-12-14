// ===== ICSE/ISC Textbook PDF Link Database =====
// Real PDF links to ICSE/ISC textbooks from free/public sources.
// Sources: studiestoday.com, physicsinduction.com, archive.org, scribd.com, etc.

const TEXTBOOK_PDFS = {
  // ==================== ICSE CLASS 10 ====================
  icseMathClass10: {
    title: "Selina Concise Mathematics Class 10",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/download-books/24927/mathematics.html",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icsePhysicsClass10: {
    title: "Selina Concise Physics Class 10",
    publisher: "Selina Publications",
    pdfUrl: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/",
    chapterWise: "https://www.studiestoday.com/download-books/24925/physics.html",
    alt: "https://www.scribd.com/document/893263122/Selina-Physics-10-Scanned"
  },
  icseChemistryClass10: {
    title: "Selina Concise Chemistry Class 10",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/download-books/24926/chemistry.html",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://online.fliphtml5.com/klqjr/qftl/"
  },
  icseBiologyClass10: {
    title: "Selina Concise Biology Class 10",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/download-books/24928/biology.html",
    chapterWise: "https://www.studiestoday.com/icse-class-10-biology-24928.html",
    alt: "https://www.scribd.com/document/997291416/858492187-ICSE-Class-10-Selina-Biology-Full-Book"
  },
  icseCompAppClass10: {
    title: "ICSE Computer Applications Class 10 (Sumita Arora)",
    publisher: "Sumita Arora / S. Chand",
    pdfUrl: "https://inventanteducation.com/wp-content/uploads/2024/11/Computer-Application.pdf",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-sumita-arora-computer-applications-bluej/content",
    alt: "https://www.scribd.com/document/831543169/Java-Sumita-Arora-ICSE-X-Chapter-2-edited"
  },
  icseEngLangClass10: {
    title: "ICSE English Language Class 10",
    publisher: "Oxford / ICSE",
    pdfUrl: "https://www.studiestoday.com/icse-class-10-24920.html",
    chapterWise: "https://www.studiestoday.com/icse-board-books-pdf-download",
    alt: "https://www.vedantu.com/icse"
  },
  icseEngLitClass10: {
    title: "ICSE English Literature Class 10",
    publisher: "Collins / Longman",
    pdfUrl: "https://www.studiestoday.com/icse-class-10-24920.html",
    chapterWise: "https://www.studiestoday.com/icse-board-books-pdf-download",
    alt: "https://www.vedantu.com/icse"
  },
  icseHindiClass10: {
    title: "ICSE Hindi Class 10",
    publisher: "Rachana / Sugam",
    pdfUrl: "https://www.studiestoday.com/icse-class-10-24920.html",
    chapterWise: "https://www.studiestoday.com/icse-board-books-pdf-download",
    alt: "https://www.vedantu.com/icse"
  },
  icseHistCivClass10: {
    title: "Total History & Civics Class 10 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://wiki.rschooltoday.com/sites/libweb/596/452/aN166S/total__history_and_civics__10__icse-morning-star.pdf",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass10: {
    title: "Total Geography Class 10 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-class-10-24920.html",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },

  // ==================== ICSE CLASS 9 ====================
  icseMathClass9: {
    title: "Selina Concise Mathematics Class 9",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icsePhysicsClass9: {
    title: "Selina Concise Physics Class 9",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseChemistryClass9: {
    title: "Selina Concise Chemistry Class 9",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://online.fliphtml5.com/klqjr/qftl/"
  },
  icseBiologyClass9: {
    title: "Selina Concise Biology Class 9",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/997291416/858492187-ICSE-Class-10-Selina-Biology-Full-Book"
  },
  icseCompAppClass9: {
    title: "ICSE Computer Applications Class 9 (Sumita Arora)",
    publisher: "Sumita Arora / S. Chand",
    pdfUrl: "https://inventanteducation.com/wp-content/uploads/2024/11/Computer-Application.pdf",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-sumita-arora-computer-applications-bluej/content",
    alt: "https://www.scribd.com/document/831543169/Java-Sumita-Arora-ICSE-X-Chapter-2-edited"
  },
  icseHistCivClass9: {
    title: "Total History & Civics Class 9 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass9: {
    title: "Total Geography Class 9 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },

  // ==================== ICSE CLASS 8 ====================
  icseMathClass8: {
    title: "Selina Concise Mathematics Class 8",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass8: {
    title: "Selina Concise Science Class 8",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseHistCivClass8: {
    title: "Total History & Civics Class 8 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass8: {
    title: "Total Geography Class 8 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseCompAppClass8: {
    title: "ICSE Computer Applications Class 8 (Sumita Arora)",
    publisher: "Sumita Arora / S. Chand",
    pdfUrl: "https://inventanteducation.com/wp-content/uploads/2024/11/Computer-Application.pdf",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-sumita-arora-computer-applications-bluej/content",
    alt: "https://www.scribd.com/document/831543169/Java-Sumita-Arora-ICSE-X-Chapter-2-edited"
  },

  // ==================== ICSE CLASS 7 ====================
  icseMathClass7: {
    title: "Selina Concise Mathematics Class 7",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass7: {
    title: "Selina Concise Science Class 7",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseHistCivClass7: {
    title: "Total History & Civics Class 7 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass7: {
    title: "Total Geography Class 7 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },

  // ==================== ICSE CLASS 6 ====================
  icseMathClass6: {
    title: "Selina Concise Mathematics Class 6",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass6: {
    title: "Selina Concise Science Class 6",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseHistCivClass6: {
    title: "Total History & Civics Class 6 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-history-civics/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },
  icseGeographyClass6: {
    title: "Total Geography Class 6 (Morning Star)",
    publisher: "Morning Star Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.knowledgeboat.com/learn/class-10-icse-total-geography/content",
    alt: "https://www.scribd.com/document/808378003/History-and-Civics-10th-240915-212809"
  },

  // ==================== ICSE CLASS 5 ====================
  icseMathClass5: {
    title: "Selina Concise Mathematics Class 5",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass5: {
    title: "Selina Concise Science Class 5",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseEvsClass5: {
    title: "EVS Class 5",
    publisher: "ICSE",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.vedantu.com/icse"
  },

  // ==================== ICSE CLASS 4 ====================
  icseMathClass4: {
    title: "Selina Concise Mathematics Class 4",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass4: {
    title: "Selina Concise Science Class 4",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseEvsClass4: {
    title: "EVS Class 4",
    publisher: "ICSE",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.vedantu.com/icse"
  },

  // ==================== ICSE CLASS 3 ====================
  icseMathClass3: {
    title: "Selina Concise Mathematics Class 3",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },
  icseScienceClass3: {
    title: "Selina Concise Science Class 3",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://physicsinduction.com/class-10-physics-text-book-physics-icse/"
  },
  icseEvsClass3: {
    title: "EVS Class 3",
    publisher: "ICSE",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.vedantu.com/icse"
  },

  // ==================== ICSE CLASS 2 ====================
  icseMathClass2: {
    title: "Selina Concise Mathematics Class 2",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },

  // ==================== ICSE CLASS 1 ====================
  icseMathClass1: {
    title: "Selina Concise Mathematics Class 1",
    publisher: "Selina Publications",
    pdfUrl: "https://www.studiestoday.com/icse-board-books-pdf-download",
    chapterWise: "https://www.studiestoday.com/icse-class-10-24920.html",
    alt: "https://www.scribd.com/document/945782741/Selina-Concise-Physics-Class-10-1"
  },

  // ==================== ISC CLASS 12 ====================
  iscPhysicsClass12: {
    title: "ISC Physics Class 12 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://books.google.com/books/about/ISC_Physics_Book_1_XI.html?id=KEZxEAAAQBAJ"
  },
  iscChemistryClass12: {
    title: "ISC Chemistry Class 12 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://archive.org/details/dli.ernet.231685"
  },
  iscMathClass12: {
    title: "ISC Mathematics Class 12 (O.P. Malhotra / S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://books.google.com/books?id=DR8tDAAAQBAJ"
  },
  iscBiologyClass12: {
    title: "ISC Biology Class 12 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscCompSciClass12: {
    title: "ISC Computer Science Class 12 (Dheeraj Mehrotra)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscAccountancyClass12: {
    title: "ISC Accountancy Class 12 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscEconomicsClass12: {
    title: "ISC Economics Class 12 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscBizMgmtClass12: {
    title: "ISC Business Management Class 12 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscEnglishClass12: {
    title: "ISC English Class 12",
    publisher: "CISCE / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-12",
    chapterWise: "https://www.kopykitab.com/ISC/Class-12/Books/Textbook",
    alt: "https://www.vedantu.com/isc"
  },

  // ==================== ISC CLASS 11 ====================
  iscPhysicsClass11: {
    title: "ISC Physics Class 11 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://books.google.com/books/about/ISC_Physics_Book_1_XI.html?id=KEZxEAAAQBAJ"
  },
  iscChemistryClass11: {
    title: "ISC Chemistry Class 11 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://archive.org/details/dli.ernet.231685"
  },
  iscMathClass11: {
    title: "ISC Mathematics Class 11 (R.M. Bhandari / S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook"
  },
  iscBiologyClass11: {
    title: "ISC Biology Class 11 (Dharmaraj / S. Chand)",
    publisher: "Dharmaraj / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscCompSciClass11: {
    title: "ISC Computer Science Class 11 (Dheeraj Mehrotra)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscAccountancyClass11: {
    title: "ISC Accountancy Class 11 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscEconomicsClass11: {
    title: "ISC Economics Class 11 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscBizMgmtClass11: {
    title: "ISC Business Management Class 11 (S. Chand)",
    publisher: "S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.schandpublishing.com/uploads/DownloadCatalogue/ICSE_ISC_2022_Cataglogue02032022.pdf"
  },
  iscEnglishClass11: {
    title: "ISC English Class 11",
    publisher: "CISCE / S. Chand",
    pdfUrl: "https://www.schandpublishing.com/listbooknum/class-11",
    chapterWise: "https://www.kopykitab.com/ISC/Class-11/Books/Textbook",
    alt: "https://www.vedantu.com/isc"
  }
};

// ===== Chapter-wise PDF Database =====
// Real chapter-specific PDF links (jagranjosh.com) for ICSE Class 10 PCMB.
// Key: "{subjectKey}_ch{chapterNo}" → { title, pdfUrl }
const CHAPTER_PDFS = {
  // ==================== ICSE MATH CLASS 10 (Selina) ====================
  icseMathClass10_ch1: { title: "Ch 1: Compound Interest", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-2-banking--recurring-deposit-account-.pdf" },
  icseMathClass10_ch2: { title: "Ch 2: Banking (Recurring Deposit)", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-2-banking--recurring-deposit-account-.pdf" },
  icseMathClass10_ch3: { title: "Ch 3: Shares and Dividend", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-3-shares-and-dividend.pdf" },
  icseMathClass10_ch4: { title: "Ch 4: Linear Inequations", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-4-linear-inequations--in-one-variable-.pdf" },
  icseMathClass10_ch5: { title: "Ch 5: Quadratic Equations", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-5-quadratic-equations.pdf" },
  icseMathClass10_ch6: { title: "Ch 6: Arithmetic Progression", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-10-arithmetics-progression.pdf" },
  icseMathClass10_ch7: { title: "Ch 7: Matrices", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-9-matrices.pdf" },
  icseMathClass10_ch8: { title: "Ch 8: Reflection", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-12-reflection.pdf" },
  icseMathClass10_ch9: { title: "Ch 9: Ratio and Proportion", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-7-ration-and-proportion--including-properties-and-uses-.pdf" },
  icseMathClass10_ch10: { title: "Ch 10: Remainder and Factor Theorems", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-8-reminder-and-factor-theorems.pdf" },
  icseMathClass10_ch11: { title: "Ch 11: Section and Mid-Point Formula", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-13-section-and-mid-point-formula.pdf" },
  icseMathClass10_ch12: { title: "Ch 12: Equation of a Line", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-14-equation-of-a-line.pdf" },
  icseMathClass10_ch13: { title: "Ch 13: Similarity", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-15-similarity--with-applications-to-maps-and-models-.pdf" },
  icseMathClass10_ch14: { title: "Ch 14: Theorems on Areas", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-16-loci.pdf" },
  icseMathClass10_ch15: { title: "Ch 15: Circles", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-17-circles.pdf" },
  icseMathClass10_ch16: { title: "Ch 16: Constructions", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-19-constructions--circles-.pdf" },
  icseMathClass10_ch17: { title: "Ch 17: Mensuration - Solids", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-20-cylinder--cone-and-sphere--surface-area-and-volume-.pdf" },
  icseMathClass10_ch18: { title: "Ch 18: Trigonometry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-21-trigonometrical-identities.pdf" },
  icseMathClass10_ch19: { title: "Ch 19: Statistics", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-24-measures-of-central-tendency--mean--median--quartiles-and-mode-.pdf" },
  icseMathClass10_ch20: { title: "Ch 20: Probability", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-25-probability.pdf" },
  icseMathClass10_ch21: { title: "Ch 21: GST", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=chapter-1-value-added-tax.pdf" },

  // ==================== ICSE PHYSICS CLASS 10 (Selina) ====================
  icsePhysicsClass10_ch1: { title: "Ch 1: Force", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-1-force.pdf" },
  icsePhysicsClass10_ch2: { title: "Ch 2: Work, Energy and Power", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-2-work-energy-and-power.pdf" },
  icsePhysicsClass10_ch3: { title: "Ch 3: Machines", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-3-machines.pdf" },
  icsePhysicsClass10_ch4: { title: "Ch 4: Refraction of Light at Plane Surfaces", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-4-refraction-of-light-at-plane-surfaces.pdf" },
  icsePhysicsClass10_ch5: { title: "Ch 5: Refraction Through A Lens", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-5-refraction-through-a-lens.pdf" },
  icsePhysicsClass10_ch6: { title: "Ch 6: Spectrum", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-6-spectrum.pdf" },
  icsePhysicsClass10_ch7: { title: "Ch 7: Sound", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-7-sound.pdf" },
  icsePhysicsClass10_ch8: { title: "Ch 8: Current Electricity", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-8-current-electricity.pdf" },
  icsePhysicsClass10_ch9: { title: "Ch 9: Household Circuits", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-9-household-circuits.pdf" },
  icsePhysicsClass10_ch10: { title: "Ch 10: Electro Magnetism", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-10-electro-magnetism.pdf" },
  icsePhysicsClass10_ch11: { title: "Ch 11: Calorimetry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-11-calorimetry.pdf" },
  icsePhysicsClass10_ch12: { title: "Ch 12: Radioactivity", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-physics-chapter-12-radioactivity.pdf" },

  // ==================== ICSE CHEMISTRY CLASS 10 (Selina) ====================
  icseChemistryClass10_ch1: { title: "Ch 1: Periodic Table & Properties", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-1-periodic-table-periodic-properties-and-variations-of-properties.pdf" },
  icseChemistryClass10_ch2: { title: "Ch 2: Chemical Bonding", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-2-chemical-bonding.pdf" },
  icseChemistryClass10_ch3: { title: "Ch 3: Acids, Bases and Salts", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-3-acids-bases-and-salts.pdf" },
  icseChemistryClass10_ch4: { title: "Ch 4: Analytical Chemistry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-4-analytical-chemistry.pdf" },
  icseChemistryClass10_ch5: { title: "Ch 5: Mole Concept & Stoichiometry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-5-mole-concept-and-stoichiometry.pdf" },
  icseChemistryClass10_ch6: { title: "Ch 6: Electrolysis", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-6-electrolysis.pdf" },
  icseChemistryClass10_ch7: { title: "Ch 7: Metallurgy", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-7-metallurgy.pdf" },
  icseChemistryClass10_ch8: { title: "Ch 8: Hydrogen Chloride", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-8-study-of-compounds-hydrogen-chloride.pdf" },
  icseChemistryClass10_ch9: { title: "Ch 9: Ammonia", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-9-study-of-compounds-ammonia.pdf" },
  icseChemistryClass10_ch10: { title: "Ch 10: Nitric Acid", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-10-study-of-compounds-nitric-acid.pdf" },
  icseChemistryClass10_ch11: { title: "Ch 11: Sulphuric Acid", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-11-sulphuric-acid.pdf" },
  icseChemistryClass10_ch12: { title: "Ch 12: Organic Chemistry", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-12-organic-chemistry.pdf" },
  icseChemistryClass10_ch13: { title: "Ch 13: Practical Work", pdfUrl: "https://www.jagranjosh.com/free-pdf-page?file=selina-class-10-chemistry-chapter-13-practical-work.pdf" }
};

// Export
if (typeof module !== 'undefined') {
  module.exports = { TEXTBOOK_PDFS, CHAPTER_PDFS };
}
