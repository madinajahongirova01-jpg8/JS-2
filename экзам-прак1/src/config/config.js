const config = {
  url: "https://6a2d4aba2edd4cb330d0fb2d.mockapi.io/data",
  base64: (files) => {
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

export const { base64, url } = config; 