export function generateUID() {
  var firstPart = (Math.random() * 46656) | 0;
  var secondPart = (Math.random() * 46656) | 0;
  firstPart = ("000" + firstPart.toString(36)).slice(-3);
  secondPart = ("000" + secondPart.toString(36)).slice(-3);
  return firstPart + secondPart;
}

export const Format = {
  toDecimal: (number, places = 2) => {
    return Number(number.toFixed(places));
  },
};

export function normalDateConvertor(dateString) {
  const dateObject = new Date(dateString);

  function padWithZero(number) {
    return number.toString().padStart(2, "0");
  }

  function convertTime24to12(time) {
    const [hours, minutes] = time.split(":");
    const timeObj = new Date();
    timeObj.setHours(hours);
    timeObj.setMinutes(minutes);
    const ampm = timeObj.getHours() >= 12 ? "PM" : "AM";
    let hours12 = timeObj.getHours() % 12;
    hours12 = hours12 ? hours12 : 12;
    return ` (${hours12}:${minutes} ${ampm})`;
  }

  const formattedDate = `${padWithZero(dateObject.getDate())}/${padWithZero(
    dateObject.getMonth() + 1
  )}/${dateObject.getFullYear()}${convertTime24to12(
    `${padWithZero(dateObject.getHours())}:${padWithZero(
      dateObject.getMinutes()
    )}`
  )}`;
  return formattedDate;
}

