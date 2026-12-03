export interface FontContentProfile {
  slug: string;
  fontName: string;
  direction: 'to-unicode' | 'from-unicode';
  description: string;
  primaryUseCases: string[];
  mappingConsiderations: string[];
  compatibilityNotes: string[];
  compatibilitySubsection?: {
    title: string;
    content: string;
  };
  howToSection?: {
    title: string;
    content: string;
  };
  whyUseSection?: {
    title: string;
    content: string;
  };
  relatedConverters: { slug: string; name: string }[];
  faqs?: { question: string; answer: string }[];
}

export function generatePunjabiFontContent(profile: FontContentProfile) {
  const isToUnicode = profile.direction === 'to-unicode';
  const directionLabel = isToUnicode
    ? profile.fontName + ' to Unicode'
    : 'Unicode to ' + profile.fontName;
  const sections: { title: string, content: string }[] = [];

  sections.push({
    title: directionLabel + ' Punjabi Text Converter',
    content: '<p>' + profile.description + '</p>'
  });

  if (profile.primaryUseCases && profile.primaryUseCases.length > 0) {
    sections.push({
      title: 'When to use this conversion',
      content: '<p>This text converter is intended for workflows that already contain text in the source encoding or need text in the selected legacy font encoding.</p><ul class="list-disc pl-5 mt-2 space-y-1">' +
        profile.primaryUseCases.map(uc => '<li>' + uc + '</li>').join('') + '</ul>'
    });
  }

  if (profile.mappingConsiderations && profile.mappingConsiderations.length > 0) {
    sections.push({
      title: 'How the ' + profile.fontName + ' character mapping works',
      content: '<p>The converter applies a character map for ' + profile.fontName + '. It changes character encoding; it does not translate Punjabi into another language or identify a font from an uploaded document. Mapping coverage can vary across font editions and custom layouts.</p><ul class="list-disc pl-5 mt-2 space-y-1">' +
        profile.mappingConsiderations.map(mc => '<li>' + mc + '</li>').join('') + '</ul>'
    });
  }

  if (profile.compatibilityNotes && profile.compatibilityNotes.length > 0) {
    const subsectionHtml = profile.compatibilitySubsection
      ? '<h3 class="text-lg font-bold text-slate-900 dark:text-white mt-5 mb-2">' +
        profile.compatibilitySubsection.title +
        '</h3>' +
        profile.compatibilitySubsection.content
      : '';
    sections.push({
      title: 'Compatibility and troubleshooting',
      content: '<ul class="list-disc pl-5 mt-2 space-y-1">' +
        profile.compatibilityNotes.map(cn => '<li>' + cn + '</li>').join('') + '</ul>' + subsectionHtml
    });
  }

  sections.push(
    profile.howToSection ?? {
      title: 'How to use this text converter',
      content: isToUnicode
        ? '<ol><li><strong>Copy the encoded text:</strong> In the original application, select the text that uses the ' + profile.fontName + ' font and copy it.</li><li><strong>Paste it here:</strong> Paste the copied characters into the input box. This page converts text, not the original document file.</li><li><strong>Review the Unicode result:</strong> Compare names, numbers, punctuation and less-common characters with the source before reusing the result.</li><li><strong>Copy or save:</strong> Copy the converted Gurmukhi Unicode text or use the available text export controls.</li></ol>'
        : '<ol><li><strong>Enter Unicode text:</strong> Paste standard Gurmukhi Unicode text into the input box.</li><li><strong>Review the converted characters:</strong> The output is encoded for the ' + profile.fontName + ' legacy font mapping.</li><li><strong>Copy the output:</strong> Copy it into the application where you need to use it.</li><li><strong>Apply the target font:</strong> Select the ' + profile.fontName + ' font in that application so its legacy character codes display as Gurmukhi.</li></ol>'
    }
  );

  if (profile.whyUseSection) {
    sections.push(profile.whyUseSection);
  }

  sections.push({
    title: 'Input, output and file limitations',
    content: '<p>This is a paste-text converter. It does not open or upload Word, PDF, PageMaker or other document files. It converts the characters entered in the text boxes; document layout, tables, images, styles and page formatting are not carried across. Conversion is performed in the browser using JavaScript.</p><p>The toolbar offers TXT and DOC-labelled downloads. The DOC-labelled option currently saves plain text with a <code>.doc</code> filename; it is not a formatted Microsoft Word document. Use the TXT option for a plain-text export, or paste the result into Word and save it in the document format you need.</p>'
  });

  if (profile.faqs && profile.faqs.length > 0) {
    sections.push({
      title: 'Frequently asked questions',
      content: profile.faqs.map(faq => '<p><strong>Q: ' + faq.question + '</strong><br>A: ' + faq.answer + '</p>').join('\n')
    });
  }

  if (profile.relatedConverters && profile.relatedConverters.length > 0) {
    sections.push({
      title: 'Related Punjabi converters',
      content: '<ul class="list-disc pl-5 mt-2 space-y-1">' +
        profile.relatedConverters.map(rc => '<li><a href="/' + rc.slug + '" class="text-blue-600 dark:text-blue-400 hover:underline">' + rc.name + '</a></li>').join('') + '</ul>'
    });
  }

  return { sections, disableAutoEnrich: true };
}

const punjabiProfiles: FontContentProfile[] = [
  {
    slug: "joy-to-unicode",
    fontName: "Joy",
    direction: "to-unicode",
    description: "Converts pasted text encoded with the legacy Joy Punjabi font mapping into standard Gurmukhi Unicode. The page accepts text in its input box; it does not import a complete document.",
    primaryUseCases: [
      "Converting text copied from a document that uses the Joy font before sharing the resulting Unicode text in a browser, WhatsApp, or social media.",
      "Converting copied passages from older Word or desktop-publishing documents when their underlying text uses the Joy mapping.",
      "Preparing text for modern data storage and search engines which require Unicode."
    ],
    mappingConsiderations: [
      "The converter uses the Joy character table present in the current mapping engine. Modified Joy fonts or text containing unsupported glyphs may not match this table.",
      "The shared conversion engine includes logic for repositioning pre-base Sihari (ਿ). Review words containing repeated Sihari marks because sequence edge cases may affect the result.",
      "The mapping includes selected subjoined-consonant and composed-character sequences; check uncommon conjuncts and symbols against the source text."
    ],
    compatibilityNotes: [
      "If copied text appears as Latin characters, it may have been typed with a legacy font. Conversion can decode characters covered by the Joy mapping; compare the result with the original.",
      "No specific font installation is required to read the generated Unicode text on iOS, Android, or Windows."
    ],
    relatedConverters: [
      { slug: "satluj-to-unicode", name: "Satluj to Unicode" },
      { slug: "asees-to-unicode", name: "Asees to Unicode" },
      { slug: "anmollipi-to-unicode", name: "AnmolLipi to Unicode" }
    ],
    faqs: [
      {
        question: "Why does Joy font text appear broken in modern applications?",
        answer: "Joy uses a legacy non-Unicode character mapping. Converting text covered by the current mapping produces Unicode Gurmukhi that can be used in applications supporting Gurmukhi Unicode; compare the result with the original for accuracy."
      },
      {
        question: "Do I need to install Joy font to read the converted text?",
        answer: "No. The converted output is standard Unicode Gurmukhi, which is natively supported on all modern computers, phones, and browsers."
      },
      {
        question: "Does Joy to Unicode keep Word formatting or export a formatted DOC file?",
        answer: "No. This page converts pasted text only, so bold styling, tables, images and layout are not preserved. Download .docx exports unformatted plain text paragraphs, and the toolbar DOC button saves plain text with a .doc extension."
      }
    ]
  },
  {
    slug: "unicode-to-satluj",
    fontName: "Satluj",
    direction: "from-unicode",
    description: "Converts pasted standard Gurmukhi Unicode text into character codes for the Satluj legacy font mapping. Apply the Satluj font in the destination application to view the output as Gurmukhi.",
    primaryUseCases: [
      "Preparing text for an existing Adobe PageMaker, CorelDraw, or desktop-publishing layout that specifically requires the Satluj font.",
      "Creating a Satluj-encoded text copy for a legacy print workflow while retaining the original Unicode text separately.",
      "Supplying text to a print template whose instructions explicitly specify Satluj font encoding."
    ],
    mappingConsiderations: [
      "Maps supported Unicode characters to the character codes in the current Satluj table. The result is legacy-font text, not standard Unicode.",
      "The converter applies sequence handling for selected Gurmukhi compositions. Check vowel signs, numbers and punctuation in the target Satluj font before relying on the output."
    ],
    compatibilityNotes: [
      "After conversion, select 'Satluj' in the destination application's font menu. Without the matching font, the legacy character codes may appear as Latin or extended characters.",
      "Satluj-encoded text is not as portable as Unicode. Use it only where the destination application and recipient workflow support the Satluj font; use Unicode for websites, messaging and cross-device sharing."
    ],
    relatedConverters: [
      { slug: "satluj-to-unicode", name: "Satluj to Unicode" },
      { slug: "asees-to-unicode", name: "Asees to Unicode" },
      { slug: "unicode-to-asees", name: "Unicode to Asees" }
    ],
    faqs: [
      {
        question: "When is Unicode to Satluj useful?",
        answer: "Use it when a specific legacy publishing or print workflow requires text encoded for the Satluj font. The converter outputs mapped character codes; select Satluj in the target application to display them as Gurmukhi. For websites, messaging and cross-device sharing, keep the standard Unicode text."
      },
      {
        question: "Why does the output look garbled until I select the Satluj font?",
        answer: "The output uses character codes intended for the Satluj font. Select Satluj in the destination application; without the matching font, the text may look like Latin or extended characters."
      },
      {
        question: "Is Satluj text suitable for websites or messaging apps?",
        answer: "Legacy-font text is not a substitute for Unicode on websites or messaging apps. Use Unicode for modern digital sharing; use Satluj output only where the receiving workflow supports that font."
      }
    ]
  },
  {
    slug: "satluj-to-unicode",
    fontName: "Satluj",
    direction: "to-unicode",
    description: "Converts pasted text encoded with the supported Satluj legacy character mapping into Gurmukhi Unicode. The converter processes text, not the original document or its formatting.",
    primaryUseCases: [
      "Converting text copied from older PageMaker layouts, newspaper archives or desktop-publishing files when it retains Satluj character codes.",
      "Converting text copied from older Punjabi PDFs when the copied characters retain the supported Satluj legacy encoding.",
      "Modernizing print-ready text for digital archiving and indexing."
    ],
    mappingConsiderations: [
      "Maps character codes in the current Satluj table to Gurmukhi Unicode. It does not read page layout or infer characters from an image of a document.",
      "Font editions, numeral conventions and documents with custom glyph substitutions can differ across legacy files; proofread numbers, vowel signs and uncommon characters against the source."
    ],
    compatibilityNotes: [
      "The output is standard Gurmukhi Unicode and is displayed using a Gurmukhi-capable Unicode font available to the app (for example, Raavi or Nirmala UI on Windows when installed).",
      "Formatting like bold or italics from PageMaker will be lost during plain-text conversion; only the character data is preserved."
    ],
    relatedConverters: [
      { slug: "unicode-to-satluj", name: "Unicode to Satluj" },
      { slug: "joy-to-unicode", name: "Joy to Unicode" },
      { slug: "asees-to-unicode", name: "Asees to Unicode" }
    ],
    faqs: [
      {
        question: "What kind of Satluj text can this converter handle?",
        answer: "It handles pasted text only when the copied characters use the Satluj character mapping supported by this tool. This can include text copied from some older PageMaker layouts or PDFs, but it does not open the original files or recover text from page images."
      },
      {
        question: "Will converting Satluj text to Unicode change its spelling?",
        answer: "The converter applies the character mappings available for Satluj. It does not proofread Punjabi spelling or guarantee that every font variant and special character is covered, so compare the output with the source."
      },
      {
        question: "Does the converted text need the Satluj font?",
        answer: "No. Standard Gurmukhi Unicode output does not require the legacy Satluj font. The device or app still needs a Gurmukhi-capable Unicode font to display the characters; if glyphs appear missing or incorrect, check font availability and rendering support."
      }
    ]
  },
  {
    slug: "asees-to-unicode",
    fontName: "Asees",
    direction: "to-unicode",
    description: "Converts pasted text encoded with the Asees Punjabi legacy font mapping into standard Gurmukhi Unicode. It is a text conversion utility, not an official examination typing or validation system.",
    primaryUseCases: [
      "Converting Asees practice passages into Unicode so the characters can be reviewed separately; this tool does not score typing speed or certify exam readiness.",
      "Converting text copied from older government documents that use the Asees legacy mapping into searchable Unicode text.",
      "Converting copied Asees-encoded text into Unicode before using it in mobile apps, websites or messaging services."
    ],
    mappingConsiderations: [
      "The current Asees table includes legacy character mappings and uses the shared engine for Gurmukhi sequence handling. Check words with repeated vowel signs and uncommon combinations against the source.",
      "The mapping includes entries for selected Pairi characters, Bindi, Tippi and Addak sequences. This should not be read as a guarantee that every Asees font edition or custom glyph is covered."
    ],
    compatibilityNotes: [
      "Converted text will automatically render using your system's default Gurmukhi font (such as Raavi on Windows or Nirmala UI).",
      "Check numbers and punctuation separately if the source mixes Western digits with legacy-font characters; the converter page does not provide a separate digit-conversion toggle."
    ],
    compatibilitySubsection: {
      title: "Using Asees output with Raavi (Unicode) on Windows",
      content: "<p>On Windows, <strong>Raavi (Unicode)</strong> and Nirmala UI are standard OpenType Gurmukhi Unicode fonts. Because Windows Raavi uses standard Gurmukhi Unicode rather than legacy ASCII encoding, converting Asees text into Unicode produces Raavi-compatible text directly—paste the result into Word or any editor and select Raavi if you need that font face.</p>"
    },
    howToSection: {
      title: "How to Convert Asees Font to Unicode Online",
      content: "<ol><li><strong>Paste Your Asees Text:</strong> Copy your Punjabi text typed in the legacy Asees font (from MS Word, PageMaker, or InDesign) and paste it into the input box above.</li><li><strong>Automatic Browser Conversion:</strong> As you type or paste, the converter processes characters locally in your browser—handling Gurmukhi matras like Sihari (ਿ), Bihari (ੀ), Tippi (ੰ), and Addak (ੱ)—and displays Raavi-compatible Unicode Punjabi in the output box.</li><li><strong>Copy or Export:</strong> Review the output, then click <strong>Copy</strong> to paste directly into WhatsApp, Google Docs, WordPress, or government portals, or save the converted plain text using <strong>Download .txt</strong> or <strong>Download .docx</strong>.</li></ol>"
    },
    whyUseSection: {
      title: "Why Use This Asees to Unicode Converter?",
      content: "<ul><li><strong>Browser-Based Processing:</strong> Conversion runs directly inside your browser so your text stays on your device—practical for office, legal, and press drafts.</li><li><strong>Accurate Gurmukhi Matra Mapping:</strong> Handles vowel-reordering issues (such as Sihari placement) that break standard copy-pasted Asees text.</li><li><strong>Works on Mobile &amp; Mac:</strong> Convert legacy Asees text on Android, iOS, or macOS without installing <code>.ttf</code> font files.</li></ul>"
    },
    relatedConverters: [
      { slug: "unicode-to-asees", name: "Unicode to Asees" },
      { slug: "satluj-to-unicode", name: "Satluj to Unicode" },
      { slug: "anmollipi-to-unicode", name: "AnmolLipi to Unicode" }
    ],
    faqs: [
      {
        question: "What is the difference between Asees and Raavi (Unicode) Punjabi fonts?",
        answer: "Asees is a legacy ASCII-based Gurmukhi font widely used in Punjab newspapers, DTP studios, and older office documents, which displays as garbled English letters on phones and websites. Unicode (used by Raavi, Noto Sans Gurmukhi, and AnmolUni) is the universal standard supported across modern devices and browsers."
      },
      {
        question: "Does converting Asees to Unicode work with Windows Raavi (Unicode) font?",
        answer: "Yes. Microsoft Windows Raavi is a standard OpenType Gurmukhi Unicode font, not a legacy ASCII mapping. Converting Asees-encoded text to Unicode produces Raavi-compatible Punjabi text directly—paste the converted result into MS Word and select Raavi for general writing or practice. For official PSSSB typing tests, check your latest notification for the prescribed input method and keyboard layout, as this tool converts practice text rather than grading typing speed."
      },
      {
        question: "Why do some old Asees files show broken Sihari (ਿ) or half-characters?",
        answer: "Legacy fonts store the Sihari vowel visually before the consonant, whereas Unicode stores it logically after the consonant. This converter reorders Gurmukhi matras (including Sihari, Bihari, Tippi, and Addak) and conjuncts during conversion."
      },
      {
        question: "Can I convert Asees text on my mobile phone without installing any font?",
        answer: "Yes. Because the conversion runs inside your browser without needing legacy .ttf font files, you can paste Asees text on Android, iOS, or macOS to view, copy, or export readable Punjabi Unicode."
      }
    ]
  },
  {
    slug: "unicode-to-asees",
    fontName: "Asees",
    direction: "from-unicode",
    description: "Converts pasted Gurmukhi Unicode text into character codes for the Asees legacy font mapping. Apply the Asees font in the destination application to display the output as Gurmukhi.",
    primaryUseCases: [
      "Preparing pasted Unicode Punjabi text for older software such as Adobe PageMaker 6.5 or CorelDraw that relies on the Asees font.",
      "Converting Unicode passages into Asees character codes for print templates that require the Asees font.",
      "Creating a legacy Asees text copy alongside existing publishing templates designed for the Asees font layout."
    ],
    mappingConsiderations: [
      "Maps supported Gurmukhi Unicode characters and sequences to the character codes in the current Asees table.",
      "Uses the shared conversion engine to handle selected pre-base vowel sequences. Check words with repeated Sihari and uncommon combinations after conversion.",
      "Includes selected subjoined-consonant and composed-character mappings; it may not cover every custom or modified Asees glyph."
    ],
    compatibilityNotes: [
      "Important: After pasting the converted text into Microsoft Word, PageMaker, or CorelDraw, you must highlight the text and choose 'Asees' from your font dropdown. If you do not have the Asees font selected, it will look like random English characters.",
      "Do not use Asees text for sending emails, web pages, or WhatsApp messages, as recipients without the Asees font installed will not be able to read it. Use Unicode for digital communication."
    ],
    relatedConverters: [
      { slug: "asees-to-unicode", name: "Asees to Unicode" },
      { slug: "unicode-to-satluj", name: "Unicode to Satluj" },
      { slug: "unicode-to-joy", name: "Unicode to Joy" }
    ],
    faqs: [
      {
        question: "Why does my converted text look like English letters after converting to Asees?",
        answer: "Asees is a legacy non-Unicode font. After converting, copy the output, paste it into your word processor or design application, and select the 'Asees' font from your font menu."
      },
      {
        question: "Should I use Asees or Unicode for typing Punjabi?",
        answer: "For almost all modern purposes—including websites, government portals, emails, and mobile phones—standard Unicode is recommended. Asees should only be used if you are working with older printing presses or legacy software like PageMaker."
      },
      {
        question: "Does Unicode to Asees keep Word formatting or create a formatted DOCX file?",
        answer: "No. The converter processes plain text and does not carry across Word layout, tables or styles. Download .docx exports plain text paragraphs without legacy formatting, and the toolbar DOC button saves plain text with a .doc filename; paste into Word or PageMaker and apply the Asees font there."
      }
    ]
  },
  {
    slug: "anmollipi-to-unicode",
    fontName: "AnmolLipi",
    direction: "to-unicode",
    description: "Converts pasted text encoded with the AnmolLipi legacy character mapping into standard Gurmukhi Unicode. It does not import a complete Word, PDF or PageMaker document.",
    primaryUseCases: [
      "Converting passages copied from Punjabi documents, notes or books that use the AnmolLipi character mapping into Unicode.",
      "Converting AnmolLipi-encoded text copied from Word or another document editor when it appears as Latin or extended characters.",
      "Preparing Punjabi text for publishing on websites, blogs, and social media platforms."
    ],
    mappingConsiderations: [
      "The converter uses the AnmolLipi character table in the current engine to map legacy character codes to Gurmukhi Unicode.",
      "The shared conversion engine includes pre-base Sihari (ਿ) repositioning. Repeated Sihari sequences are a known edge case and should be checked in the result.",
      "The table includes mappings for selected subjoined consonants, Bindi, Tippi and Addak. This does not guarantee full coverage of every font edition or custom glyph."
    ],
    compatibilityNotes: [
      "Once converted, your text does not need the AnmolLipi font installed to be viewed. It will display in system fonts like Raavi or Nirmala UI.",
      "Original formatting like text color and table borders is not preserved during plain text conversion; copy the converted text back into Word to reapply styling."
    ],
    howToSection: {
      title: "How to Convert AnmolLipi Font to Unicode Online",
      content: "<ol><li><strong>Paste Your AnmolLipi Punjabi Text:</strong> Copy Gurmukhi text typed in the legacy AnmolLipi font and paste it into the input box above. <em>(Paste-text input only; it converts copied characters rather than uploading complete document files.)</em></li><li><strong>Automatic Unicode Conversion:</strong> The converter translates AnmolLipi character codes into standard Unicode Punjabi inside your browser—handling Sihari (ਿ), Bihari (ੀ), Tippi (ੰ), Addak (ੱ), and subjoined conjuncts.</li><li><strong>Copy or Export:</strong> Click <strong>Copy</strong> to copy the Raavi-compatible Unicode Punjabi text, or save plain text using <strong>Download .txt</strong> or <strong>Download .docx</strong>.</li></ol>"
    },
    whyUseSection: {
      title: "Why Use This AnmolLipi to Unicode Converter?",
      content: "<ul><li><strong>Accurate Gurmukhi Vowel Reordering:</strong> Properly handles pre-consonant Sihari (<code>ਿ</code>) repositioning and selected subjoined conjunct characters (<code>੍ਰ</code>, <code>੍ਹ</code>, <code>੍ਵ</code>).</li><li><strong>Raavi &amp; Mobile Ready:</strong> Output displays cleanly in Raavi on Windows, Noto Sans Gurmukhi on Android, and across WhatsApp and websites.</li><li><strong>Zero Font Installation Needed:</strong> Convert old AnmolLipi text directly in your browser without installing <code>.ttf</code> fonts.</li></ul>"
    },
    relatedConverters: [
      { slug: "asees-to-unicode", name: "Asees to Unicode" },
      { slug: "satluj-to-unicode", name: "Satluj to Unicode" },
      { slug: "joy-to-unicode", name: "Joy to Unicode" }
    ],
    faqs: [
      {
        question: "What is AnmolLipi font and why does it break on mobile phones?",
        answer: "AnmolLipi is a popular legacy Gurmukhi font created by Dr. Kulbir Singh Thind for Punjabi typing and publishing. Because it uses custom ASCII character mapping rather than Unicode, phones and browsers without AnmolLipi installed show garbled English letters."
      },
      {
        question: "Is converted AnmolLipi Unicode compatible with Raavi font?",
        answer: "Yes. Once converted to Unicode, the text works cleanly in Raavi, AnmolUni, Noto Sans Gurmukhi, and modern Punjabi websites and portals."
      },
      {
        question: "What is the difference between AnmolLipi and Asees Punjabi fonts?",
        answer: "Both are legacy non-Unicode Gurmukhi fonts, but they use different keyboard layouts and character mappings. If your source text is in Asees font instead, use our dedicated <a href=\"/asees-to-unicode\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Asees to Unicode Converter</a>."
      },
      {
        question: "Can I convert AnmolLipi text on iPhone, Mac, or Android?",
        answer: "Yes. The conversion runs directly inside your web browser without needing any .ttf font files installed on your device."
      }
    ]
  },
  {
    slug: "gurbani-akhar-to-unicode",
    fontName: "Gurbani Akhar",
    direction: "to-unicode",
    description: "Converts pasted text using this route's current GurbaniLipi-based mapping profile into Gurmukhi Unicode. It is not established as a complete mapping for every font distributed under the Gurbani Akhar or GurbaniLipi names.",
    primaryUseCases: [
      "Converting copied Gurbani Shabad, Steek or Nitnem passages only when their text uses the character mapping supported by this route.",
      "Preparing copied passages for Unicode-based websites and mobile apps after checking the converted text against a trusted copy of the source.",
      "Creating a Unicode text copy for sharing or archiving while retaining the original legacy-encoded text for reference."
    ],
    mappingConsiderations: [
      "In the current implementation, the Gurbani Akhar route selects the GurbaniLipi profile, which reuses the AnmolLipi base character table and overlays GurbaniLipi-specific numeral entries. This is not evidence of a separately verified full mapping for every Gurbani Akhar font edition.",
      "The shared engine includes sequence handling for selected pre-base vowels and subjoined characters. Review religious text against the original, particularly repeated vowel signs, uncommon ligatures and punctuation.",
      "Do not assume every poetic ligature, custom punctuation mark or nonstandard glyph is covered; compare each converted passage with a trusted copy of the source."
    ],
    compatibilityNotes: [
      "The output is Gurmukhi Unicode. It can be displayed in an application that has a Gurmukhi-capable Unicode font available; the original legacy Gurbani font is not required to read the converted text.",
      "If a recipient device or app shows missing glyphs, check its Gurmukhi font availability and text-rendering support. Compare religious text with the original before publishing or quoting it."
    ],
    relatedConverters: [
      { slug: "asees-to-unicode", name: "Asees to Unicode" },
      { slug: "anmollipi-to-unicode", name: "AnmolLipi to Unicode" },
      { slug: "satluj-to-unicode", name: "Satluj to Unicode" }
    ],
    faqs: [
      {
        question: "Is this converter compatible with every font called Gurbani Akhar?",
        answer: "No universal compatibility is established. This route uses the current GurbaniLipi mapping profile, which reuses the AnmolLipi base character table and overlays GurbaniLipi-specific numeral entries. Different font builds or custom glyphs may use different character codes; compare output from your actual source font with a trusted copy before relying on it."
      },
      {
        question: "Does the current mapping include Ek Onkar (ੴ)?",
        answer: "The current mapping includes an Ek Onkar composition. Still compare the converted symbol and surrounding passage with the original, because custom ligatures, punctuation and font-specific variants may not be represented."
      },
      {
        question: "Why does this page mention both GurbaniLipi and AnmolLipi?",
        answer: "The route is labelled Gurbani Akhar, but its current implementation selects the GurbaniLipi profile. That profile reuses the AnmolLipi base character table and adds GurbaniLipi-specific numeral entries; it is not a separately verified full mapping for every Gurbani Akhar font edition."
      }
    ]
  },
  {
    slug: "unicode-to-anmollipi",
    fontName: "AnmolLipi",
    direction: "from-unicode",
    description: "Converts pasted Gurmukhi Unicode text into character codes for the AnmolLipi legacy font mapping. Select the AnmolLipi font in the destination application to view the output as Punjabi.",
    primaryUseCases: [
      "Preparing Unicode Punjabi text for an existing document template that requires AnmolLipi.",
      "Moving text into legacy desktop-publishing workflows that still use the AnmolLipi font.",
      "Creating a legacy-font text copy while retaining the original Unicode version separately."
    ],
    mappingConsiderations: [
      "The converter uses the AnmolLipi character table in the current engine; unsupported characters may remain unchanged or may not have a matching legacy glyph.",
      "The shared engine handles selected Gurmukhi compositions and vowel sequences, but repeated Sihari sequences and uncommon characters should be reviewed.",
      "The output is legacy-font character data, not Unicode Punjabi. Apply the AnmolLipi font to display the intended Gurmukhi glyphs."
    ],
    compatibilityNotes: [
      "Use the output only in an application where the AnmolLipi font is installed and available.",
      "The converter produces plain text. It does not create a formatted Word or PageMaker document or preserve layout, tables, images or styles."
    ],
    relatedConverters: [
      { slug: "anmollipi-to-unicode", name: "AnmolLipi to Unicode" },
      { slug: "unicode-to-asees", name: "Unicode to Asees" },
      { slug: "unicode-to-joy", name: "Unicode to Joy" }
    ],
    faqs: [
      {
        question: "Why does the output look like English or extended characters?",
        answer: "That is expected for legacy-font encoding. Select the AnmolLipi font in the application where you pasted the output so its character codes render as Gurmukhi."
      },
      {
        question: "Can I use AnmolLipi output on WhatsApp or a website?",
        answer: "Use standard Unicode for websites, WhatsApp and modern messaging. Legacy AnmolLipi text generally requires the matching font to display as intended."
      },
      {
        question: "Does this create a formatted Word document?",
        answer: "No. The converter processes plain text and does not preserve original Word layout, styles or tables. Download .docx saves unformatted plain text paragraphs, and the toolbar DOC button exports plain text with a .doc extension."
      }
    ]
  },
  {
    slug: "unicode-to-joy",
    fontName: "Joy",
    direction: "from-unicode",
    description: "Converts pasted Gurmukhi Unicode text into character codes for the Joy legacy font mapping. Select the Joy font in the destination application to view the output as Punjabi.",
    primaryUseCases: [
      "Preparing Unicode Punjabi text for an existing document template that requires Joy.",
      "Moving text into legacy desktop-publishing workflows that still use the Joy font.",
      "Creating a legacy-font text copy while retaining the original Unicode version separately."
    ],
    mappingConsiderations: [
      "The converter uses the Joy character table in the current engine; it does not translate language or infer a font from a document.",
      "The shared engine handles selected Gurmukhi compositions and vowel sequences. Check repeated Sihari sequences, uncommon conjuncts and unsupported characters.",
      "The result is legacy-font character data, not Unicode Punjabi. Apply the Joy font to display the intended Gurmukhi glyphs."
    ],
    compatibilityNotes: [
      "Use the output only in an application where the Joy font is installed and available.",
      "The converter produces plain text; it does not preserve the source document's layout, tables, images or styles."
    ],
    relatedConverters: [
      { slug: "joy-to-unicode", name: "Joy to Unicode" },
      { slug: "unicode-to-asees", name: "Unicode to Asees" },
      { slug: "unicode-to-satluj", name: "Unicode to Satluj" }
    ],
    faqs: [
      {
        question: "Why does the output look like English or extended characters?",
        answer: "That is expected for legacy-font encoding. Select the Joy font in the application where you pasted the output so its character codes render as Gurmukhi."
      },
      {
        question: "Can I use Joy output on WhatsApp or a website?",
        answer: "Use standard Unicode for websites, WhatsApp and modern messaging. Legacy Joy text generally requires the matching font to display as intended."
      },
      {
        question: "Does this create a formatted Word document?",
        answer: "No. The converter processes plain text and does not preserve original Word layout, styles or tables. Download .docx saves unformatted plain text paragraphs, and the toolbar DOC button exports plain text with a .doc extension."
      }
    ]
  }
];

export const generatedPunjabiProfiles: Record<string, { sections: { title: string, content: string }[], disableAutoEnrich: boolean }> = {};
for (const profile of punjabiProfiles) {
  generatedPunjabiProfiles[profile.slug] = generatePunjabiFontContent(profile);
}
