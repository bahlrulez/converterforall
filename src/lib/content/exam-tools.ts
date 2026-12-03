export const examToolsContent: Record<string, { sections: { title: string, content: string }[], disableAutoEnrich?: boolean }> = {
  "exam-photo-resizer": {
    disableAutoEnrich: true,
    sections: [
      {
        title: "How to Resize Your Passport Photo for Government Exam Forms",
        content: "<ol><li><strong>Upload Your Photograph:</strong> Select a recent front-facing passport photo (JPG, PNG, or WebP) from your phone or computer.</li><li><strong>Pick a Reference Exam Preset:</strong> Choose <strong>PSSSB</strong>, <strong>Punjab Police</strong>, <strong>SSC</strong>, <strong>UPSC</strong>, <strong>UP Police</strong>, or <strong>IBPS</strong> (plus Railway RRB, NTA, or GATE) to apply the preset crop aspect ratio, minimum source width, and target KB range (such as 20 KB – 50 KB).</li><li><strong>Adjust Crop &amp; Compress:</strong> Center your head and shoulders inside the crop frame and let browser compression target the selected KB range.</li><li><strong>Download &amp; Verify for Portal Upload:</strong> Save the compressed JPEG, inspect its displayed KB size, and confirm any exact pixel, centimetre, or DPI requirements in your current official notification.</li></ol>"
      },
      {
        title: "Why Applicants Use This Photo Resizer",
        content: "<ul><li><strong>Clearer Resizing from Phone Photos:</strong> Cropping and browser-side canvas compression reduce multi-megabyte mobile shots toward smaller KB targets while keeping facial features readable.</li><li><strong>Indian Exam Presets as Starting Points:</strong> Covers central (SSC, UPSC, IBPS, RRB, NTA, GATE) and state (PSSSB, Punjab Police, UP Police) presets as reference ratios and KB ranges.</li><li><strong>Browser-Based &amp; Free:</strong> Runs directly inside your browser using FileReader and canvas without sending your photo to a conversion API, with no sign-up or watermarks.</li></ul>"
      },
      {
        title: "Use the latest exam instructions",
        content: "<p>A preset controls the crop aspect ratio, minimum source width, and target KB range; it does not enforce fixed centimetre dimensions or DPI metadata, and exam bodies can update rules between notifications. Check your current advertisement and inspect the final downloaded JPEG size and quality before submitting.</p>"
      },
      {
        title: "Frequently Asked Questions",
        content: "<p><strong>Q: What photo size is required for SSC, UPSC, and PSSSB online forms?</strong><br>A: Many Indian exam portals request a JPG/JPEG passport photo—for example 20 KB to 50 KB around 3.5 cm × 4.5 cm for SSC and PSSSB, or a 1:1 square image (20 KB to 300 KB) for UPSC. Because rules change between notifications, always verify the exact pixel dimensions, KB limits, and date requirements in your official advertisement.</p><p><strong>Q: How do I reduce a 3 MB mobile photo to 20 KB–50 KB without making it blurry?</strong><br>A: Cropping neatly around your face and scaling down before applying controlled JPEG quality steps keeps details sharper than heavy compression on a full-resolution camera image. Inspect the downloaded file size and visual clarity before uploading, as a reference preset does not guarantee acceptance on its own.</p><p><strong>Q: What background color is best for Sarkari exam photos?</strong><br>A: Use a plain white or light-colored background with even lighting, no shadows behind your head, and both ears clearly visible. This tool runs directly inside your browser so your photos stay on your device rather than being sent to a conversion API.</p><p><strong>Q: What if my exam requires my name and date printed on the photo?</strong><br>A: If your notification mandates a name and photograph date strip at the bottom of the picture, prepare it with our <a href=\"/photo-name-date-stamper\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Photo Name &amp; Date Stamper</a> tool before resizing or compressing here.</p>"
      }
    ]
  },
  "photo-name-date-stamper": {
    disableAutoEnrich: true,
    sections: [
      {
        title: "How to Add Name and Date on a Passport Photo for Sarkari Exams",
        content: "<ol><li><strong>Upload Your Passport Photo:</strong> Select a clear, front-facing passport photograph (JPG, PNG, or WebP) from your phone or computer.</li><li><strong>Enter Your Name &amp; Photo Date:</strong> Type your full name (as printed on your Class 10th certificate or ID) and pick the <strong>Date of Photo (DOP)</strong> requested by your exam notification (the canvas renders it in <code>DD/MM/YYYY</code> format).</li><li><strong>Choose Strip Placement, Style &amp; Proportions:</strong> Pick <strong>Passport (3.5 × 4.5)</strong> or <strong>Keep Original</strong>, select <strong>White Strip (Standard)</strong> or <strong>Black Strip</strong>, adjust <strong>Text Size Scale</strong>, and choose between <strong>Overlay on Photo</strong> or <strong>Append to Bottom</strong> (or apply the <strong>UPSC Format</strong> / <strong>State / SSC Format</strong> presets) so your face and shoulders stay unobstructed.</li><li><strong>Download &amp; Resize if Needed:</strong> Click <strong>Download Stamped Photograph</strong> to save the labeled JPEG (quality 0.95). If your portal also enforces strict KB or pixel limits, pass it through our <a href=\"/exam-photo-resizer\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Exam Photo Resizer</a> and check all rules in your current notice.</li></ol>"
      },
      {
        title: "Why Candidates Use This Photo Name & Date Stamper",
        content: "<ul><li><strong>Built for Official Exam Formats:</strong> Adds a clean white bottom strip with clear black lettering commonly requested by SSC, UPSC, NDA, CDS, and state recruitment forms.</li><li><strong>Browser-Based Canvas Processing:</strong> Your photograph is drawn and labeled directly inside your browser using FileReader and HTML5 canvas without sending images to a conversion API or adding watermarks.</li><li><strong>Quick Mobile &amp; Desktop Workflow:</strong> Create a stamped JPEG right from your phone or laptop without photo-editing software or visiting a studio.</li></ul>"
      },
      {
        title: "Check portal rules and output size",
        content: "<p>Requirements and date formats can change across exam cycles. This tool exports a recompressed JPEG from the canvas (at quality 0.95) and does not verify current portal rules automatically—always confirm exact instructions in your official advertisement and inspect the downloaded dimensions and KB size.</p>"
      },
      {
        title: "Frequently Asked Questions",
        content: "<p><strong>Q: Which government exams require Name and Date printed on the passport photo?</strong><br>A: Several notifications from SSC, UPSC (NDA/CDS), state PSCs, and defense or police recruitment boards ask for a clear white strip at the bottom of the photograph displaying the candidate's name and the date the photograph was taken (DOP).</p><p><strong>Q: How recent should the Date of Photo (DOP) be on a Sarkari exam form?</strong><br>A: Most recruitment notifications specify that the photograph must not be more than <strong>3 months old</strong> from the closing date of the online application. Always verify the exact cutoff date in your current advertisement and enter the date the photo was actually taken.</p><p><strong>Q: Should the name and date strip be placed at the bottom or top of the photo?</strong><br>A: Standard Indian exam guidelines require the strip along the <strong>bottom edge</strong> of the passport photograph so your face, forehead, and shoulders remain completely unobstructed. In the controls above, you can choose whether the bottom strip overlays the lower border (<strong>Overlay on Photo</strong>) or extends below the image (<strong>Append to Bottom</strong>).</p><p><strong>Q: What if the stamped photo file size is too large for the exam portal?</strong><br>A: Because this tool exports a JPEG at quality 0.95, the file size may exceed 50 KB. After downloading your stamped image here, open our <a href=\"/exam-photo-resizer\" class=\"text-blue-600 dark:text-blue-400 hover:underline font-medium\">Exam Photo Resizer</a> to crop and compress it toward the target 20 KB–50 KB limit required by your application portal.</p>"
      }
    ]
  },
  "exam-signature-resizer": {
    disableAutoEnrich: true,
    sections: [
      {
        title: "How to Resize & Whiten Your Signature for Sarkari Exams",
        content: "<ol><li><strong>Upload Your Signature Photo:</strong> Take a clear photo of your signature on plain white paper using black or blue ink, then upload the JPG, PNG, or WebP file.</li><li><strong>Select Your Exam Preset:</strong> Pick a reference preset—such as <strong>PSSSB</strong>, <strong>Punjab Police</strong>, <strong>SSC (CGL/CHSL/GD)</strong>, <strong>UPSC</strong>, <strong>UP Police</strong>, or <strong>IBPS</strong>—to set the crop aspect ratio and target KB range (for example, 10 KB – 20 KB or 20 KB – 50 KB).</li><li><strong>Tune Paper Whitening &amp; Ink Style:</strong> Choose black-and-white or blue-ink treatment and adjust the paper-whitening slider to clear grey camera shadows while checking that thin pen strokes stay sharp.</li><li><strong>Download &amp; Verify File Size:</strong> Preview the result and displayed file size in KB, download the JPEG file, and confirm it matches your current portal notification rules.</li></ol>"
      },
      {
        title: "Key Features for Exam Aspirants",
        content: "<ul><li><strong>Reference KB &amp; Aspect Presets:</strong> Scales and compresses cropped signatures toward common portal limits (such as 10–20 KB or 20–50 KB) without unnecessary blurring.</li><li><strong>Built-In Background Whitener:</strong> Helps turn dim phone-camera photos into cleaner signatures on white backgrounds.</li><li><strong>Browser-Based Processing:</strong> Signature cropping and whitening run directly inside your browser via FileReader and canvas without sending your signature to a conversion API.</li></ul>"
      },
      {
        title: "Presets are reference values, not official requirements",
        content: "<p>The presets summarize common recruitment requirements as a starting point, not live portal rules. Check your latest advertisement for exact pixel dimensions, file format, ink color, and KB thresholds, and inspect the downloaded JPEG size and legibility before uploading.</p>"
      },
      {
        title: "Frequently Asked Questions",
        content: "<p><strong>Q: What is the required signature size for PSSSB and Punjab Police forms?</strong><br>A: Most PSSSB and Punjab Police recruitment portals specify a scanned signature in JPG/JPEG format between 10 KB and 20 KB (or up to 50 KB depending on the post) on a clean white background. Always verify the exact pixel dimensions and size limits in your latest advertisement before uploading.</p><p><strong>Q: What is the signature size rule for SSC and IBPS exams?</strong><br>A: SSC portals commonly list a signature between 10 KB and 20 KB around 140 × 60 pixels (roughly 4.0 cm × 2.0 cm), while IBPS banking forms typically specify 140 × 60 pixels under 20 KB in black ink on white paper. Because notifications can update rules, check your exported JPEG against the current notice.</p><p><strong>Q: Why does the exam portal reject my signature even when the file size is under 20 KB?</strong><br>A: Portals often reject signatures if the aspect ratio or pixel dimensions do not match, if the file is saved as .webp or .png instead of .jpg, or if the paper background is too dark or shadowed. Adjust the crop and paper-whitening slider, export as JPEG, and verify the dimensions against portal rules.</p><p><strong>Q: Should I sign with black ink or blue ink?</strong><br>A: Most Indian government exams (including IBPS, UPSC, and SSC) prefer black ballpoint or gel ink on plain unruled white paper for clear contrast, though you can check whether your advertisement allows blue ink.</p>"
      }
    ]
  },
  "compress-pdf-100kb": {
    disableAutoEnrich: true,
    sections: [
      {
        title: "Compress a PDF toward a target file size",
        content: "<p>This browser-based tool rasterizes each source Portable Document Format (<code>.pdf</code>) page onto a canvas image, recompresses the page images as JPEGs, and assembles them into a new PDF. It tries several page scales and JPEG quality levels to approach your selected target KB size.</p>"
      },
      {
        title: "Step-by-step guide",
        content: "<ol><li><strong>Choose a target KB cap:</strong> Pick the preset ceiling matching your application form limit (such as 100 KB, 200 KB, or 300 KB).</li><li><strong>Select your PDF document:</strong> Drop your <code>.pdf</code> file into the tool to start multi-pass page rasterization and compression in browser memory.</li><li><strong>Inspect the output:</strong> Download the smaller PDF, verify its final KB size, and zoom into small text and signatures before uploading to a portal.</li></ol>"
      },
      {
        title: "Important output limitations",
        content: "<p>The result is image-based: text is not retained as selectable or searchable text, and links, forms, bookmarks, accessibility structure, vector graphics, and original document metadata are not preserved as in the source PDF. Compression can reduce text legibility, especially at small file-size targets.</p>"
      },
      {
        title: "Check the final file size and every page",
        content: "<p>The tool makes up to five compression passes, but the final PDF can still remain above the selected target for some inputs. Check the displayed file size and inspect all pages at normal reading size before using the file. No portal acceptance or file-size limit is guaranteed.</p>"
      },
      {
        title: "Frequently Asked Questions",
        content: "<p><strong>Q: Are my documents sent to a conversion API?</strong><br>A: The compression code reads the file in the browser and uses PDF.js, canvas, and PDF assembly libraries locally; it does not send the selected PDF to a file-conversion API. The website may still load its normal page resources and analytics.</p><p><strong>Q: Will the output remain searchable?</strong><br>A: No. Pages are rasterized to JPEG images before being placed into the output PDF, so text is not retained as selectable text.</p><p><strong>Q: Will every file reach the selected KB target?</strong><br>A: No. The tool tries several scales and quality levels. Some PDFs cannot reach the requested size without unacceptable quality loss or may remain above the target.</p>"
      }
    ]
  },
  "image-dpi-converter": {
    disableAutoEnrich: true,
    sections: [
      {
        title: "Update JPG or PNG DPI metadata without resampling",
        content: "<p>This browser-based tool updates or inserts the DPI density header inside JPEG (<code>JFIF APP0</code>) and PNG (<code>pHYs</code>) files. You can choose a quick preset for <strong>72 DPI</strong>, <strong>96 DPI</strong>, <strong>200 DPI (Sarkari)</strong>, or <strong>300 DPI (Print)</strong>, or enter any custom positive DPI value. Only standard JPG/JPEG and PNG files are accepted; WEBP, AVIF, and SVG images are not supported here.</p>"
      },
      {
        title: "What DPI metadata changes — and what stays unchanged",
        content: "<p>Changing the DPI header only modifies how many dots per inch are recorded in the file metadata. It does <strong>not</strong> resize pixel width and height, crop your photo, compress the file to a target KB limit, or add visual detail to a blurry scan. Because the pixel buffer is copied directly rather than re-encoded on a canvas, your image resolution and compression quality stay untouched.</p>"
      },
      {
        title: "Step-by-step guide",
        content: "<ol><li><strong>Choose a target DPI:</strong> Pick 72, 96, 200, or 300 DPI, or enter a custom DPI value. You can also adjust the DPI after uploading and files will re-process automatically.</li><li><strong>Drop your JPG or PNG images:</strong> Select one or multiple JPEG or PNG files to update their metadata headers in a batch.</li><li><strong>Download and inspect:</strong> Save each updated file and check both the DPI metadata and exact pixel dimensions against your examination notice or print specifications.</li></ol>"
      },
      {
        title: "Frequently Asked Questions",
        content: "<p><strong>Q: Does changing DPI resize pixel dimensions or reduce file size?</strong><br>A: No. The tool updates the JFIF density bytes on JPEG files and the pHYs chunk on PNG files while leaving the pixel dimensions unchanged. If a portal also specifies pixel dimensions or a KB size limit, use a dedicated cropper or compressor afterward.</p><p><strong>Q: Are my photos sent to a conversion API?</strong><br>A: No. All binary header updates run directly in your browser using typed byte arrays; your selected JPG or PNG files are not sent to a file-conversion API. Normal website assets and analytics may still load.</p><p><strong>Q: Which image formats work with this DPI tool?</strong><br>A: Only JPEG (<code>.jpg</code>, <code>.jpeg</code>) and PNG (<code>.png</code>) files are accepted. WEBP, AVIF, and SVG files are rejected because they do not use JFIF or PNG pHYs density chunks.</p>"
      }
    ]
  }
};
