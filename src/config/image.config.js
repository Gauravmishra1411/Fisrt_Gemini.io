 
 const ImageKit = require("imagekit");
 const imagekit = new ImageKit({
  publicKey: process.env.publicKey,
  privateKey: process.env.privateKey,
  urlEndpoint: process.env.urlEndpoint,
});
const fileUpload = (file) => {
  return new Promise((resolve, reject) => {
    imagekit.upload(
      {
        file: file.buffer, // file buffer
        fileName: "anything", // required
        folder: "image-io",
      },
      (error, result) => {
        if (error) {
          console.error(error);
          return reject(error);
        }
        resolve(result);
      },
    );
  });
};
module.exports = fileUpload;
