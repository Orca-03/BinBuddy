export default async function ImageValidator(file) {
  if (!file) {
    throw new Error("No image provided");
  }


  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Image is too large");
  }

  const validTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!validTypes.includes(file.type)) {
    throw new Error("Invalid image type");
  }

  const url = URL.createObjectURL(file);

  try {
    const img = new Image();
    img.src = url;

    await img.decode();


    if (img.width < 100 || img.height < 100) {
      throw new Error("Image resolution too low");
    }

    // Canvas for pixel analysis
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = img.width;
    canvas.height = img.height;

    ctx.drawImage(img, 0, 0);

    const imageData = ctx.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    );


    validateBrightness(imageData);
    validateSharpness(imageData);


    return true;

  } finally {
    URL.revokeObjectURL(url);
  }
}


function validateBrightness(imageData) {
  const { data } = imageData;

  let brightness = 0;

  for (let i = 0; i < data.length; i += 4) {
    brightness += (
      data[i] +
      data[i + 1] +
      data[i + 2]
    ) / 3;
  }

  brightness /= data.length / 4;


  if (brightness > 240) {
    throw new Error("Image is too bright");
  }

  if (brightness < 20) {
    throw new Error("Image is too dark");
  }
}


function validateSharpness(imageData) {
  const { data, width, height } = imageData;

  let difference = 0;
  let count = 0;


  for (let y = 1; y < height; y++) {
    for (let x = 1; x < width; x++) {

      const current =
        data[(y * width + x) * 4];

      const previous =
        data[((y - 1) * width + (x - 1)) * 4];


      difference += Math.abs(current - previous);
      count++;
    }
  }


  const sharpness = difference / count;


  if (sharpness < 3) {
    throw new Error("Image is too blurry");
  }
}