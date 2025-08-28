
const DATE_FORMAT: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };

// #region generateID
export const generateID = (...args: string[]) => {
  return `${Date.now()}`.concat(...args)
}

// #region getDateToday
export default () => {
  const today = new Date();
  return today.toLocaleDateString("en-US", DATE_FORMAT);
};
// #endregion