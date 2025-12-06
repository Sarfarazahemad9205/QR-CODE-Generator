import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';

inquirer
  .prompt([
    {
      message: "Type in your URL:",
      name: "URL",
    },
  ])
  .then((answers) => {
    const url = answers.URL;

    // Generate QR code as PNG
    const qr_png = qr.image(url, { type: 'png' });
    qr_png.pipe(fs.createWriteStream('qr_img.png'));

    // Save the URL in a text file
    fs.writeFile("message.txt", url, (err) => {
      if (err) throw err;
      console.log("QR code generated and URL saved to message.txt!");
    });
  })
  .catch((error) => {
    console.error("Something went wrong:", error);
  });
