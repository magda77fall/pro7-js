const dataUrl = "./db-1.json";
const sendUrl = "https://jsonplaceholder.typicode.com/posts";

const getData = (url) => {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка загрузки данных: ${response.status}`);
    }

    return response.json();
  });
};

const sendData = (url, data) => {
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка отправки данных: ${response.status}`);
    }

    return response.json();
  });
};

getData(dataUrl)
  .then((data) => sendData(sendUrl, data))
  .then((result) => {
    console.log("Данные успешно отправлены:", result);
  })
  .catch((error) => {
    console.error(error.message);
  });
