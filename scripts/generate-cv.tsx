import React from "react";
import { renderToFile } from "@react-pdf/renderer";
import { resolve } from "node:path";
import { CVDocument } from "../src/cv/CVDocument";

const output = resolve(process.cwd(), "public/Jiaqi-Zhao-CV.pdf");

await renderToFile(<CVDocument />, output);
console.log(`CV written to ${output}`);
