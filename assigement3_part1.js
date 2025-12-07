// //part 1
// //(1)
// const fs = require("fs");
// const stream = fs.createReadStream("./big.txt", {
//   highWaterMark: 10000,
// });
// stream.on("data", (chunk) => {
//   console.log("Chunk received:", chunk.toString());
// });
// stream.on("end", () => {
//   console.log("Finished reading file.");
// });
// stream.on("error", (err) => {
//   console.error("Error:", err);
// });

// // (2)
// const fs = require("fs");
// const sourcePath = "./source.txt";
// const destPath = "./dest.txt";
// const readable = fs.createReadStream(sourcePath);
// const writable = fs.createWriteStream(destPath);
// readable.pipe(writable);
// readable.on("end", () => {
//   console.log("File copied using streams");
// });
// readable.on("error", (err) => {
//   console.error("Read Error:", err);
// });
// writable.on("error", (err) => {
//   console.error("Write Error:", err);
// });

// // (3)
// const fs = require("fs");
// const zlib = require("zlib");
// const { pipeline } = require("stream");
// const source = "./data.txt";
// const destination = "./data.txt.gz";
// const readStream = fs.createReadStream(source);
// const gzip = zlib.createGzip();
// const writeStream = fs.createWriteStream(destination);
// pipeline(readStream, gzip, writeStream, (err) => {
//   if (err) {
//     console.error("Pipeline failed:", err);
//   } else {
//     console.log("File compressed successfully!");
//   }
// });


