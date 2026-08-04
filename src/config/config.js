const config = {
  url: "https://6a2d4ab82edd4cb330d0fb26.mockapi.io/users",
  fileToBase64: (files) => {
    let currentFile = files[0];
    let reader = new FileReader();
    reader.readAsDataURL(currentFile);

    return new Promise((res) => {
      reader.onload = () => {
        res(reader.result);
      };
    });
  },
};

export const { fileToBase64, url } = config;
