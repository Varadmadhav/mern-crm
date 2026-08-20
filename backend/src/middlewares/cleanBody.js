export const cleanBody = (req, res, next) => {
  const clean = (obj) => {
    for (const key in obj) {
      if (obj[key] === "") {
        obj[key] = null;
      } else if (Array.isArray(obj[key])) {
        obj[key] = obj[key].filter(val => val !== "");
      } else if (typeof obj[key] === 'object' && obj[key] !== null) {
        clean(obj[key]);
      }
    }
  };

  if (req.body) {
    clean(req.body);
  }
  next();
};
