// ! Request with callback
const requestCallback = (url, res, err) => {
  const delay = Math.floor(Math.random() * 4500) + 10;
  setTimeout(() => {
    if (delay > 4000) {
      res(`Error, connection timeout (${delay} ms)`);
    } else {
      err(`Connect to ${url} (${delay} ms)`);
    }
  }, delay);
};
// requestCallback(
//   "kayboc.site",
//   function (res) {
//     console.log(res);
//   },
//   function (err) {
//     console.log(err);
//   },
// );

// ! Request with promise
const requestPromise = (url) => {
  return new Promise((res, err) => {
    const delay = Math.floor(Math.random() * 4500) + 500;
    setTimeout(() => {
      if (delay > 4000) {
        err(`Error, connection timeout (${delay} ms)`);
      } else {
        res(`Connect to ${url} (${delay} ms)`);
      }
    }, delay);
  });
};

// ! pemanggilan
// requestPromise("kayboc.com")
//   .then((res) => {
//     console.log("page 1");
//     console.log(res);
//     return requestPromise("kayboc.id");
//   })
//   .then((res) => {
//     console.log("page 2");
//     console.log(res);
//     return requestPromise("kayboc.site");
//   })
//   .then((res) => {
//     console.log("page 3");
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// ! promise again with async

// ! Rainbow Color
const delayColor = (color, delay) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      document.body.style.backgroundColor = color;
      resolve();
    }, delay);
  });
};

const changeColor = async () => {
  await delayColor("red", 1000);
  await delayColor("blue", 1000);
  await delayColor("purple", 1000);
  await delayColor("green", 1000);
  await delayColor("cyan", 1000);
  return "kelar bos";
};

// changeColor().then((res) => alert(res) + console.log(res));

const requestHandler = async () => {
  // ? ambil function dari requestPromise()
  try {
    const res = await requestPromise("kayboc.com");
    console.log(res);
  } catch (err) {
    console.error(err);
  }
};

requestHandler();
