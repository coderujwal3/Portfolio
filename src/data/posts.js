export const posts = [
  {
    slug: "building-image-forensic",
    title: "Beyond EXIF: Building forensic-image - A Python Digital Image Forensics Framework",
    description:
      "How forensic-image combines binary parsing, evidence preservation, cryptographic hashing, image fingerprints, statistical analysis, and structured reports.",
    excerpt:
      "A Python framework for examining images beyond their visible pixels, while separating observations, derived values, inferences, and unavailable evidence.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    category: "Digital Forensics",
    tags: ["Python", "JPEG", "PNG", "WebP", "EXIF", "XMP", "IPTC", "ICC", "Image Forensics"],
    readingTime: 12,
    featured: true,
    cover: "/ujwal.png",
    coverAlt: "Ujwal Singh portfolio portrait",
    summary:
      "An image can look ordinary while retaining binary structures, metadata records, compression parameters, colour profiles, embedded thumbnails, and other evidence. forensic-image is a Python-based digital image forensics library that preserves the original bytes and combines container parsing, cryptographic hashing, perceptual fingerprinting, statistical analysis, and structured reporting. It is an evidence and triage framework, not an automatic authenticity detector.",
    classificationSystem: [
      { label: "OBSERVED", meaning: "Directly extracted from the image file", example: "A JPEG DQT marker was found" },
      { label: "DERIVED", meaning: "Deterministically calculated from observed data", example: "SHA-256 digest or aspect ratio" },
      { label: "INFERRED", meaning: "A conclusion based on statistical or reference analysis", example: "Characteristics consistent with a recompression profile" },
      { label: "NOT_AVAILABLE", meaning: "Expected information is absent", example: "GPS metadata is not present" },
    ],
    architecture: [
      { id: "input", label: "Image input", detail: "Filesystem path or bytes", position: { x: 230, y: 0 } },
      { id: "evidence", label: "Evidence core", detail: "Preserve original; identify evidence", position: { x: 230, y: 110 } },
      { id: "manifest", label: "Hashes + manifest", detail: "Integrity, acquisition, and audit trail", position: { x: 0, y: 230 } },
      { id: "reader", label: "Safe binary reader", detail: "Bounds-checked reads and seeks", position: { x: 230, y: 230 } },
      { id: "parsers", label: "Container parsers", detail: "JPEG, PNG, and WebP structures", position: { x: 230, y: 350 } },
      { id: "metadata", label: "Metadata + fingerprints", detail: "EXIF, XMP, hashes, and visual similarity", position: { x: 0, y: 470 } },
      { id: "analyzers", label: "Forensic analyzers", detail: "Compression, image, and statistical signals", position: { x: 230, y: 470 } },
      { id: "findings", label: "Structured findings", detail: "Observed, derived, inferred, unavailable", position: { x: 230, y: 590 } },
      { id: "reports", label: "Forensic reports", detail: "Terminal, JSON, and HTML", position: { x: 230, y: 710 } },
    ],
    architectureEdges: [
      { id: "input-evidence", source: "input", target: "evidence" },
      { id: "evidence-manifest", source: "evidence", target: "manifest" },
      { id: "evidence-reader", source: "evidence", target: "reader" },
      { id: "reader-parsers", source: "reader", target: "parsers" },
      { id: "parsers-metadata", source: "parsers", target: "metadata" },
      { id: "parsers-analyzers", source: "parsers", target: "analyzers" },
      { id: "metadata-analyzers", source: "metadata", target: "analyzers" },
      { id: "analyzers-findings", source: "analyzers", target: "findings" },
      { id: "findings-reports", source: "findings", target: "reports" },
    ],
    architectureLayers: [
      {
        title: "1. Evidence ingestion and preservation",
        text: "ImageEvidence accepts an image path or in-memory byte buffer, reads the original bytes once, calculates cryptographic hashes, creates an evidence identifier and manifest, detects the format, and records acquisition.",
      },
      {
        title: "2. Defensive binary parsing",
        text: "SafeBinaryReader performs bounds-checked reads and seeks. Format-specific parsers inspect JPEG markers and tables, PNG chunks and CRC32 values, and WebP RIFF chunks without trusting malformed offsets or lengths.",
      },
      {
        title: "3. Metadata and image fingerprinting",
        text: "The project parses EXIF/TIFF, GPS, XMP, IPTC-NAA, ICC profiles, and thumbnails, while producing exact cryptographic hashes and perceptual hashes for visual similarity.",
      },
      {
        title: "4. Forensic analysis engine",
        text: "Registered analyzers examine JPEG quantization, recompression indicators, chroma subsampling, dimensions and orientation, screenshots, reference profiles, ELA, and spatial noise variance.",
      },
      {
        title: "5. Structured reporting",
        text: "The engine converts component results into classified findings and exports rich terminal, machine-readable JSON, or standalone interactive HTML reports.",
      },
    ],
    codeExamples: [
      {
        title: "Python API",
        code: `from forensic_image import analyze\n\nreport = analyze("evidence.jpg")\n\nprint("SHA-256:", report.hashes.sha256)\nprint("Dimensions:", report.file.width, "x", report.file.height)\n\nfor finding in report.findings.items:\n    print(finding.status.value, finding.severity.value, finding.title)\n\nreport.save_json("forensic_report.json")\nreport.save_html("forensic_report.html")`,
      },
      {
        title: "Command line",
        code: `forensic-image analyze evidence.jpg\nforensic-image metadata evidence.jpg\nforensic-image jpeg evidence.jpg\nforensic-image compare original.jpg shared.jpg\nforensic-image verify evidence.jpg --sha256 <expected_hash>\nforensic-image report evidence.jpg --format html --output report.html`,
      },
    ],
    techStack: [
      { name: "Python 3.10+", role: "Core implementation" },
      { name: "Pillow", role: "Image decoding and operations" },
      { name: "NumPy", role: "Numerical processing" },
      { name: "SciPy", role: "Statistics and signal analysis" },
      { name: "Pydantic", role: "Structured models and validation" },
      { name: "Click", role: "Command-line interface" },
      { name: "Rich", role: "Terminal reporting" },
      { name: "Jinja2", role: "HTML report generation" },
      { name: "defusedxml", role: "Defensive XML parsing" },
      { name: "pytest", role: "Testing" },
    ],
    projectLinks: [
      { label: "GitHub repository", url: "https://github.com/coderujwal3/Image-Forensic" },
      { label: "PyPI package", url: "https://pypi.org/project/forensic-image/" },
      { label: "TestPyPI package", url: "https://test.pypi.org/project/forensic-image/" },
      { label: "Architecture", url: "https://github.com/coderujwal3/Image-Forensic/blob/main/docs/ARCHITECTURE.md" },
      { label: "Forensic methodology", url: "https://github.com/coderujwal3/Image-Forensic/blob/main/docs/METHODOLOGY.md" },
      { label: "Limitations and caveats", url: "https://github.com/coderujwal3/Image-Forensic/blob/main/docs/LIMITATIONS.md" },
    ],
    sections: [
      {
        heading: "1. Where the Idea Started",
        paragraphs: [
          "My interest began at the gap between ordinary image inspection and digital image forensics. Basic tools can report camera manufacturer and model, dimensions, timestamps, GPS coordinates, or editing software, but those fields are not always available or trustworthy.",
          "Metadata can be removed, modified, or lost when an image passes through messaging services, social platforms, editors, or conversion tools. Some file characteristics may survive anyway, including JPEG quantization tables, chroma subsampling, compression artefacts, container structure, embedded thumbnails, colour profiles, and trailing data.",
          "The objective was not to create a tool that magically identifies every manipulated image. It was to collect evidence, analyse technical characteristics, and present findings with appropriate levels of certainty.",
        ],
      },
      {
        heading: "2. Evidence Is Not Interpretation",
        paragraphs: [
          "One important design decision was to distinguish an observed fact from an analytical conclusion. The framework uses four primary finding categories.",
        ],
        list: [
          "OBSERVED: directly extracted from the image file, such as a JPEG DQT marker.",
          "DERIVED: deterministically calculated from observed data, such as SHA-256 or aspect ratio.",
          "INFERRED: a conclusion based on statistical or reference-based analysis.",
          "NOT_AVAILABLE: expected information is absent, such as GPS metadata.",
        ],
      },
      {
        heading: "3. Evidence-First Architecture",
        paragraphs: [
          "Rather than placing every operation inside one analysis function, the project is split into independent components with clearly defined responsibilities.",
          "The workflow begins with an image path or in-memory byte buffer, creates an evidence core and manifest, performs defensive binary parsing and metadata extraction, runs registered forensic analyzers, produces structured findings, and exports the report to the terminal, JSON, or HTML.",
        ],
      },
      {
        heading: "4. Evidence Ingestion and Preservation",
        paragraphs: [
          "The ImageEvidence component reads the original bytes, calculates cryptographic hashes, generates an evidence identifier, detects the format, creates an evidence manifest, and records the acquisition event.",
          "The original byte buffer remains unchanged throughout analysis. This is important because forensic software should not accidentally modify the evidence being examined.",
        ],
      },
      {
        heading: "5. Defensive Binary Parsing",
        paragraphs: [
          "A bounded binary reader called SafeBinaryReader controls reading, seeking, segment extraction, and integer interpretation. It performs bounds checks before operations and is intended to make malformed or hostile input more predictable.",
          "Format parsers inspect JPEG markers and tables, PNG chunks and CRC32 values, and WebP RIFF structure. Defensive parsing includes size and dimension thresholds, a maximum decoded pixel count, segment limits, protected XML parsing, explicit corrupt-file handling, and no execution of embedded binary data.",
        ],
      },
      {
        heading: "6. Metadata and Image Fingerprinting",
        paragraphs: [
          "The metadata layer can parse EXIF and TIFF IFD structures, GPS coordinates, Adobe XMP history, IPTC-NAA records, ICC profiles, and embedded thumbnails.",
          "Cryptographic fingerprints such as SHA-256, SHA-1, MD5, and SHA-512 identify exact file bytes. Even one changed byte produces a different cryptographic identity.",
          "The library also implements perceptual hashes: pHash, dHash, aHash, and wHash. These estimate visual similarity across resizing, re-encoding, metadata removal, and other transformations. Cryptographic and perceptual hashes answer different questions and should not be treated as interchangeable.",
        ],
      },
      {
        heading: "7. The Forensic Analysis Engine",
        paragraphs: [
          "JPEG quantization analysis extracts DQT tables and compares them with Independent JPEG Group reference tables, calculating mean absolute error and estimating a quality factor.",
          "Recompression analysis explores DCT coefficient periodicity and first-digit Benford patterns. Chroma analysis reads frame headers to identify configurations such as 4:4:4, 4:2:2, and 4:2:0.",
          "The framework also checks dimension mismatches, orientation inconsistencies, resizing indicators, editing-software signatures, screenshot dimensions, and consistency with reference profiles. Error Level Analysis and spatial noise variance are included as explicitly experimental pixel-forensics techniques.",
        ],
      },
      {
        heading: "8. Structured Reporting",
        paragraphs: [
          "The analysis engine produces structured findings instead of an unstructured collection of print statements. Reports can be consumed through the Python API or exported as Rich terminal output, machine-readable JSON, or standalone interactive HTML.",
          "A finding should report what was observed, how it was derived or inferred, and where the inference becomes uncertain.",
        ],
      },
      {
        heading: "9. Evidence Integrity and Chain of Custody",
        paragraphs: [
          "The evidence manifest records the evidence identifier, original filename, acquisition source and timestamp, cryptographic hashes, tool and environment information, processing events, and analysis history. Its canonical contents receive a SHA-256 digest that can be used for integrity verification.",
          "The application-level manifest is useful audit information, but it is not a complete legally validated or tamper-proof chain-of-custody system. Demand-driven forensic workflows still need secure storage, authenticated timestamps, access controls, and independently retained evidence records.",
        ],
      },
      {
        heading: "10. Defensive Engineering: Images Are Not Harmless Inputs",
        paragraphs: [
          "Malformed or unusually large files can contain corrupted offsets, inconsistent dimensions, invalid chunk lengths, unexpected trailing bytes, or XML metadata containing hostile structures.",
          "The safeguards improve predictability when processing untrusted evidence, but defensive parsing is not a complete security guarantee. Continued fuzz testing, malformed-file testing, and independent security review remain valuable work.",
        ],
      },
      {
        heading: "11. Practical Applications",
        paragraphs: [
          "In DFIR, investigators can collect image characteristics, identify inconsistencies, preserve original hashes, and generate reports. OSINT researchers can inspect surviving metadata and compare variants. Known digests can verify that a later file matches original evidence byte for byte.",
          "Compression characteristics, embedded thumbnails, metadata inconsistencies, and perceptual similarity can add context to media verification and investigative research. The modular parsers can also support security education and automated image-analysis pipelines.",
        ],
      },
      {
        heading: "12. Testing and Learning",
        paragraphs: [
          "The repository tests container parsing, evidence integrity, EXIF and metadata parsing, forensic analyzers, perceptual hashing, CLI operations, and report generation. Synthetic fixtures cover JPEG, PNG, and WebP files, synthetic EXIF and GPS structures, trailing bytes, screenshot dimensions, and malformed binary structures.",
          "Benchmarks cover resizing, JPEG recompression, screenshot simulation, and trailing-payload injection. One observation was that perceptual similarity remained high across tested transformations while cryptographic identity changed.",
          "These tests validate the implementation, but they are not universal accuracy measurements across every camera, editor, platform, and manipulation technique.",
        ],
      },
      {
        heading: "Using the Framework",
        paragraphs: [
          "The Python API exposes structured analysis results and JSON/HTML exports. The command-line interface can analyze evidence, inspect metadata and JPEG structures, compare files, verify an expected SHA-256, and generate reports.",
        ],
        list: [
          "Install with: python -m pip install forensic-image",
          "Analyse evidence with: forensic-image analyze evidence.jpg",
          "Inspect metadata with: forensic-image metadata evidence.jpg",
          "Inspect JPEG structures with: forensic-image jpeg evidence.jpg",
          "Compare two files with: forensic-image compare original.jpg shared.jpg",
          "Generate an HTML report with: forensic-image report evidence.jpg --format html --output report.html",
        ],
      },
      {
        heading: "Technology and Distribution",
        paragraphs: [
          "The framework is released under the Apache License 2.0. It combines Python image and numerical libraries with structured models and validation, a Click-based command-line interface, Rich terminal reports, Jinja2 HTML reports, defensive XML parsing, and pytest coverage.",
          "Taking the project to PyPI began with installing and testing the package locally, organizing the source under a reusable Python package, declaring dependencies and supported Python versions, and configuring build metadata. I then produced source distributions and wheels, tested installation and imports in an isolated environment, and published version 0.1.0 to TestPyPI before releasing 0.1.1 to the public package index.",
          "The public 0.1.1 release made the project installable outside the source checkout with python -m pip install forensic-image. TestPyPI remains useful for validating package artifacts and release configuration without using the primary public package namespace.",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "Building forensic-image strengthened my understanding of binary programming, offsets, endianness, segments, file signatures, evidence integrity, image processing, defensive parsing, and scientific reasoning.",
          "The strongest lesson was to avoid treating suspicious characteristics as proof. A useful forensic tool should show what it observed, explain how it reached an inference, and identify where that inference begins.",
        ],
      },
      {
        heading: "What Comes Next",
        paragraphs: [
          "Future work includes more malformed-image testing and fuzzing, broader reference datasets, stronger recompression validation, additional image formats, externally verifiable evidence mechanisms, trusted package publishing, and more reproducible benchmarks.",
        ],
        list: [
          "Expand malformed-file and parser-fuzzing coverage.",
          "Improve reference datasets and recompression validation.",
          "Add support for more image formats.",
          "Strengthen evidence audit and package-publishing workflows.",
        ],
      },
    ],
    keyTakeaways: [
      "Preserve the original evidence bytes and record acquisition context.",
      "Separate observed, derived, inferred, and unavailable findings.",
      "Use cryptographic hashes for exact identity and perceptual hashes for visual similarity.",
      "Treat malformed or untrusted image files as defensive parsing problems.",
      "Do not interpret a suspicious pattern as definitive proof of manipulation.",
      "Provide structured evidence and clear uncertainty in reports.",
    ],
    faq: [
      {
        question: "Can forensic-image prove that an image is authentic?",
        answer:
          "No. It is an evidence collection and triage framework. Metadata and statistical characteristics can provide context, but authenticity requires additional evidence and investigation.",
      },
      {
        question: "What is the difference between a cryptographic and perceptual hash?",
        answer:
          "A cryptographic hash identifies exact file bytes, while a perceptual hash estimates visual similarity after transformations such as resizing or re-encoding.",
      },
      {
        question: "Is an evidence manifest a complete chain of custody?",
        answer:
          "No. It provides useful application-level audit information, but secure external storage, access controls, authenticated timestamps, and independent evidence records are still required for demanding forensic workflows.",
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(post, limit = 2) {
  return posts
    .filter((candidate) => candidate.slug !== post.slug)
    .sort((left, right) => {
      const sharedTags = (item) =>
        item.tags.filter((tag) => post.tags.includes(tag)).length;
      return sharedTags(right) - sharedTags(left);
    })
    .slice(0, limit);
}
