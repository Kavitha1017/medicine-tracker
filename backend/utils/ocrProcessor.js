/**
 * ocrProcessor.js
 * Uses tesseract.js to perform OCR on an image URL.
 *
 * Note: tesseract.js in Node may download language data on first run and could be slow.
 * Consider using a hosted OCR service for better reliability & speed in production.
 */

import Tesseract from "tesseract.js";

export const recognizePrescription = async (imageUrl) => {
  try {
    const { data: { text } } = await Tesseract.recognize(imageUrl, "eng", {
      logger: m => {
        // console.log(m);
      }
    });
    // basic cleanup
    return text.replace(/\r/g, "\n");
  } catch (err) {
    console.error("OCR error:", err);
    return "";
  }
};
