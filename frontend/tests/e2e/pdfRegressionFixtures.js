import { Buffer } from "node:buffer";

export function largePdf(name = "PDF kho lon.pdf") {
  const pages = [
    {
      width: 1600,
      height: 2400,
      color: "1 0 0",
    },
    {
      width: 400,
      height: 300,
      color: "0 0 1",
    },
    {
      width: 2400,
      height: 1600,
      color: "0 1 0",
    },
  ];

  const pageCount = pages.length;
  const firstPageId = 3;
  const firstStreamId = firstPageId + pageCount;
  const fontId = firstStreamId + pageCount;

  const pageIds = pages.map((_, index) => `${firstPageId + index} 0 R`);

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",

    `<< /Type /Pages /Kids [${pageIds.join(" ")}] /Count ${pageCount} >>`,

    ...pages.map((page, index) => {
      return [
        "<< /Type /Page",
        "/Parent 2 0 R",
        `/MediaBox [0 0 ${page.width} ${page.height}]`,
        `/Resources << /Font << /F1 ${fontId} 0 R >> >>`,
        `/Contents ${firstStreamId + index} 0 R >>`,
      ].join(" ");
    }),

    ...pages.map((page, index) => {
      const stream = [
        `${page.color} rg`,
        `0 0 ${page.width} ${page.height} re f`,
        "1 1 1 rg",
        "BT",
        "/F1 24 Tf",
        `24 ${page.height - 50} Td`,
        `(EduDrive Regression - Page ${index + 1}) Tj`,
        "ET",
      ].join("\n");

      return [
        `<< /Length ${Buffer.byteLength(stream)} >>`,
        "stream",
        stream,
        "endstream",
      ].join("\n");
    }),

    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];

  let pdf = "%PDF-1.4\n";

  const offsets = [0];

  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf));

    pdf += `${index + 1} 0 obj\n`;
    pdf += `${object}\n`;
    pdf += "endobj\n";
  });

  const xref = Buffer.byteLength(pdf);

  pdf += `xref\n0 ${offsets.length}\n`;
  pdf += "0000000000 65535 f \n";

  for (const offset of offsets.slice(1)) {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }

  pdf += "trailer\n";
  pdf += `<< /Size ${offsets.length} /Root 1 0 R >>\n`;
  pdf += `startxref\n${xref}\n%%EOF\n`;

  return {
    name,
    mimeType: "application/pdf",
    buffer: Buffer.from(pdf),
  };
}
