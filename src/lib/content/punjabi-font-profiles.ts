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
    howToSection: {
      title: "How to Convert Joy Font to Unicode Online",
      content: "<ol><li><strong>Paste Your Joy Punjabi Text:</strong> Copy Gurmukhi text typed in the legacy Joy font and paste it into the input box above. <em>(Paste-text input only; the converter processes copied characters rather than uploading complete document files.)</em></li><li><strong>Automatic Unicode Translation:</strong> The tool maps Joy ASCII character codes into standard Unicode Punjabi inside your browser—handling Sihari (ਿ), Bihari (ੀ), Tippi (ੰ), Addak (ੱ), and pairi letters.</li><li><strong>Copy or Export:</strong> Click <strong>Copy</strong> for the Raavi-compatible Unicode Punjabi text, or export plain text using <strong>Download .txt</strong> or <strong>Download .docx</strong>.</li></ol>"
    },
    whyUseSection: {
      title: "Why Use This Joy to Unicode Converter?",
      content: "<ul><li><strong>Preserves Older Punjabi Archives:</strong> Turns legacy Joy passages into standard Unicode searchable across web, mobile, and cloud apps.</li><li><strong>Handles Complex Gurmukhi Matras:</strong> Adjusts pre-consonant Sihari (<code>ਿ</code>) vowels and selected subjoined conjuncts cleanly.</li><li><strong>Zero Font Installation Required:</strong> Convert Joy text on Android, iPhone, Mac, or Windows directly inside your browser.</li></ul>"
    },
    relatedConverters: [
      { slug: "satluj-to-unicode", name: "Satluj to Unicode" },
      { slug: "asees-to-unicode", name: "Asees to Unicode" },
      { slug: "anmollipi-to-unicode", name: "AnmolLipi to Unicode" }
    ],
    faqs: [
      {
        question: "What is Joy font in Punjabi typing?",
        answer: "Joy is a legacy non-Unicode Gurmukhi font historically used in Punjabi newspapers, magazines, and DTP studios before Unicode became the universal standard."
      },
      {
        question: "Will converted Joy text display properly in Raavi and on WhatsApp?",
        answer: "Yes. Once converted to Unicode, the text works across WhatsApp, websites, Google Docs, and MS Word using Raavi, Nirmala UI, or any standard Gurmukhi Unicode font."
      },
      {
        question: "Can I convert Unicode Punjabi back to Joy font?",
        answer: "Yes. Use our companion <a href=\"/unicode-to-joy\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Unicode to Joy Converter</a> when you need legacy Joy encoding for older print files."
      },
      {
        question: "What if I am not sure whether my garbled Punjabi text is Joy, Asees, or AnmolLipi?",
        answer: "Paste a short sample into our <a href=\"/font-detector\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Font Detector</a> first to identify which legacy Gurmukhi font encoding (Joy, Asees, Satluj, or AnmolLipi) your text uses."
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
    howToSection: {
      title: "How to Convert Unicode Punjabi Text to Satluj Font",
      content: "<ol><li><strong>Paste Your Unicode Gurmukhi Text:</strong> Copy readable Punjabi text from Raavi documents, Google Docs, or websites and paste it into the input box above.</li><li><strong>Automatic Satluj Encoding:</strong> The converter translates standard Unicode Punjabi characters into legacy Satluj ASCII codes inside your browser with proper matra positioning.</li><li><strong>Copy &amp; Apply Satluj Font:</strong> Click <strong>Copy</strong> (or export plain text via <strong>Download .txt</strong> / <strong>Download .docx</strong>), paste into MS Word, PageMaker, or CorelDRAW, and set the font to <strong>Satluj</strong> to view the formatted Gurmukhi output.</li></ol>"
    },
    whyUseSection: {
      title: "Key Features for Publishers & DTP Operators",
      content: "<ul><li><strong>Legacy Layout Compatibility:</strong> Converts modern Unicode copy into Satluj encoding required by older print templates and publishing files.</li><li><strong>Fast Browser Conversion:</strong> Process paragraphs directly in your web browser without external desktop software installs.</li><li><strong>Paired Two-Way Conversion:</strong> Switch smoothly between Satluj and Unicode alongside our <a href=\"/satluj-to-unicode\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Satluj to Unicode Converter</a>.</li></ul>"
    },
    relatedConverters: [
      { slug: "satluj-to-unicode", name: "Satluj to Unicode" },
      { slug: "asees-to-unicode", name: "Asees to Unicode" },
      { slug: "unicode-to-asees", name: "Unicode to Asees" }
    ],
    faqs: [
      {
        question: "Why does converted Satluj text appear as English characters before I change the font?",
        answer: "Legacy Satluj encoding stores Gurmukhi glyphs in standard ASCII character positions. After pasting the text into your desktop editor, select Satluj from the font dropdown to render proper Punjabi script."
      },
      {
        question: "Do I need the Satluj .ttf font installed to print or edit the converted output?",
        answer: "You do not need Satluj installed to run the conversion here, but the target computer where you open MS Word, PageMaker, or CorelDRAW must have the Satluj font installed to display it visually."
      },
      {
        question: "Can I convert Raavi or Noto Sans Gurmukhi text to Satluj?",
        answer: "Yes. Both Raavi and Noto Sans Gurmukhi use standard Unicode encoding and convert cleanly to Satluj."
      },
      {
        question: "How do I convert Satluj text back into universal Unicode?",
        answer: "Open our <a href=\"/satluj-to-unicode\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Satluj to Unicode Converter</a> to turn legacy Satluj text back into readable Unicode Punjabi."
      },
      {
        question: "When is Unicode to Satluj useful?",
        answer: "Use it when a specific legacy publishing or print workflow requires text encoded for the Satluj font. For websites, messaging and cross-device sharing, keep the standard Unicode text."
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
    howToSection: {
      title: "How to Convert Satluj Font to Unicode Online",
      content: "<ol><li><strong>Paste Your Satluj Punjabi Text:</strong> Copy Gurmukhi text typed in the legacy Satluj font and paste it into the input box above. <em>(Paste-text input only; it converts copied characters rather than opening original files.)</em></li><li><strong>Automatic Unicode Conversion:</strong> The tool maps Satluj ASCII character codes into standard Unicode Punjabi inside your browser—handling Sihari (ਿ), Bihari (ੀ), Tippi (ੰ), Addak (ੱ), and conjunct characters.</li><li><strong>Copy or Export:</strong> Click <strong>Copy</strong> for the Raavi-compatible Unicode text to paste into websites, WhatsApp, or MS Word, or save plain text using <strong>Download .txt</strong> or <strong>Download .docx</strong>.</li></ol>"
    },
    whyUseSection: {
      title: "Why Use This Satluj to Unicode Converter?",
      content: "<ul><li><strong>Fixes Broken Legacy Gurmukhi Files:</strong> Turns unreadable Satluj passages into universal Unicode text that opens cleanly on modern devices.</li><li><strong>Accurate Vowel &amp; Conjunct Handling:</strong> Automatically reorders pre-consonant matras and subjoined Gurmukhi characters.</li><li><strong>Works Without Installing Satluj Font:</strong> Read and convert Satluj text on mobile phones, Mac, and Windows directly inside your browser.</li></ul>"
    },
    relatedConverters: [
      { slug: "unicode-to-satluj", name: "Unicode to Satluj" },
      { slug: "joy-to-unicode", name: "Joy to Unicode" },
      { slug: "asees-to-unicode", name: "Asees to Unicode" }
    ],
    faqs: [
      {
        question: "What is Satluj font and why does it look like English letters on modern devices?",
        answer: "Satluj is a legacy non-Unicode Gurmukhi font widely used in older Punjabi publishing and typing workflows. Because it maps Punjabi letters onto standard English keyboard codes, devices without the Satluj .ttf font display garbled Latin characters."
      },
      {
        question: "Is the converted output compatible with Raavi font?",
        answer: "Yes. The converted output is standard Gurmukhi Unicode, which renders properly in Raavi on Windows, Noto Sans Gurmukhi on Android, and across modern browsers."
      },
      {
        question: "Can I convert Unicode Punjabi text back into Satluj font?",
        answer: "Yes. Use our companion <a href=\"/unicode-to-satluj\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Unicode to Satluj Converter</a> whenever you need legacy Satluj encoding for older DTP layouts."
      },
      {
        question: "How is Satluj different from Asees and AnmolLipi fonts?",
        answer: "All three are legacy ASCII-based Gurmukhi fonts, but each uses a distinct character-to-key mapping table. Always match the converter to the exact font used in your original document."
      },
      {
        question: "What kind of Satluj text can this converter handle?",
        answer: "It handles pasted text only when the copied characters use the Satluj character mapping supported by this tool (including copied PageMaker or PDF text), and it does not open the original files or recover text from page images."
      },
      {
        question: "Does the converted text need the Satluj font?",
        answer: "No. Standard Gurmukhi Unicode output does not require the legacy Satluj font, though the viewing device still needs a Gurmukhi-capable Unicode font such as Raavi or Nirmala UI."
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
    howToSection: {
      title: "How to Convert Unicode (Raavi) Punjabi Text to Asees Font",
      content: "<ol><li><strong>Paste Your Unicode Punjabi Text:</strong> Copy readable Gurmukhi text from WhatsApp, Google Docs, websites, or Raavi font documents and paste it into the input box above.</li><li><strong>Automatic Legacy Asees Mapping:</strong> The converter translates standard Unicode Gurmukhi characters into legacy Asees ASCII encoding inside your browser—repositioning Sihari (<code>ਿ</code>) and pairi conjuncts for traditional DTP rendering.</li><li><strong>Copy &amp; Apply Asees Font:</strong> Click <strong>Copy</strong> (or export plain text via <strong>Download .txt</strong> / <strong>Download .docx</strong>), paste into MS Word, PageMaker, or CorelDRAW, and select <strong>Asees</strong> from your font menu.</li></ol>"
    },
    whyUseSection: {
      title: "Why Use This Unicode to Asees Converter?",
      content: "<ul><li><strong>Ready for Punjab Print &amp; DTP Workflows:</strong> Prepares modern Unicode Punjabi text for older newspaper, printing press, and office templates that require Asees font.</li><li><strong>No Desktop Software Needed:</strong> Runs directly inside your browser without third-party converter utilities.</li><li><strong>Two-Way Punjabi Workflow:</strong> Works alongside our <a href=\"/asees-to-unicode\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Asees to Unicode Converter</a> for clean round-trip editing.</li></ul>"
    },
    relatedConverters: [
      { slug: "asees-to-unicode", name: "Asees to Unicode" },
      { slug: "unicode-to-satluj", name: "Unicode to Satluj" },
      { slug: "unicode-to-joy", name: "Unicode to Joy" }
    ],
    faqs: [
      {
        question: "Why does the converted Asees output look like English letters on this webpage?",
        answer: "Asees is a legacy ASCII-mapped font that stores Punjabi glyphs inside standard English character slots. Once you paste the output into MS Word, CorelDRAW, or PageMaker and change the font to \"Asees\", it displays proper Gurmukhi text."
      },
      {
        question: "Which software programs still require Asees font instead of Raavi Unicode?",
        answer: "Legacy versions of Adobe PageMaker, CorelDRAW, older printing press layouts, and certain Punjab district or office templates still rely on Asees .ttf fonts."
      },
      {
        question: "Does this converter support Punjabi text copied from WhatsApp or Google Input Tools?",
        answer: "Yes. Standard Gurmukhi Unicode text (including Raavi, Noto Sans Gurmukhi, WhatsApp messages, and Punjabi websites) converts cleanly into Asees encoding."
      },
      {
        question: "How do I convert Asees text back into readable Unicode Punjabi?",
        answer: "Use our <a href=\"/asees-to-unicode\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Asees to Unicode Converter</a> to convert legacy Asees text back into universal Raavi-compatible Unicode."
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
    howToSection: {
      title: "How to Convert Unicode Punjabi Text to Joy Font",
      content: "<ol><li><strong>Paste Your Unicode Punjabi Text:</strong> Copy standard Gurmukhi Unicode text from websites, WhatsApp, or Raavi documents and paste it into the input box above.</li><li><strong>Automatic Legacy Joy Encoding:</strong> The converter maps Unicode Punjabi characters back into legacy Joy ASCII character codes inside your browser with proper matra placement.</li><li><strong>Copy &amp; Apply Joy Font:</strong> Click <strong>Copy</strong> (or export plain text via <strong>Download .txt</strong> / <strong>Download .docx</strong>), paste into MS Word, PageMaker, or CorelDRAW, and apply the <strong>Joy</strong> font to render Gurmukhi script.</li></ol>"
    },
    whyUseSection: {
      title: "Key Features for Print & Editorial Teams",
      content: "<ul><li><strong>Supports Legacy Newspaper &amp; DTP Templates:</strong> Converts modern Unicode drafts into Joy encoding for older publishing pipelines.</li><li><strong>Browser-Based Workflow:</strong> Fast, local character conversion without installing legacy desktop conversion utilities.</li><li><strong>Complete Two-Way Support:</strong> Pairs cleanly with our <a href=\"/joy-to-unicode\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Joy to Unicode Converter</a>.</li></ul>"
    },
    relatedConverters: [
      { slug: "joy-to-unicode", name: "Joy to Unicode" },
      { slug: "unicode-to-asees", name: "Unicode to Asees" },
      { slug: "unicode-to-satluj", name: "Unicode to Satluj" }
    ],
    faqs: [
      {
        question: "Why does the converted Joy output look like English letters in my browser?",
        answer: "Joy is an ASCII-mapped legacy font, so browsers display its underlying Latin character codes. Once you paste the output into MS Word, CorelDRAW, or PageMaker and apply the Joy font, it displays proper Punjabi text."
      },
      {
        question: "Can I convert text typed in Raavi or Google Punjabi Input to Joy?",
        answer: "Yes. Standard Gurmukhi Unicode input converts cleanly to Joy font encoding."
      },
      {
        question: "Does the target computer need Joy font installed to view the final document?",
        answer: "Yes. While conversion runs in your browser without any font installed, the software where you format or print the final file needs the Joy .ttf font installed."
      },
      {
        question: "How do I convert Joy font text back to Unicode?",
        answer: "Use our <a href=\"/joy-to-unicode\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Joy to Unicode Converter</a> to convert Joy text back into readable Unicode Punjabi."
      }
    ]
  }
];

export const generatedPunjabiProfiles: Record<string, { sections: { title: string, content: string }[], disableAutoEnrich: boolean }> = {};
for (const profile of punjabiProfiles) {
  generatedPunjabiProfiles[profile.slug] = generatePunjabiFontContent(profile);
}
