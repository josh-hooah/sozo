export const saveUser = (user) => {
  localStorage.setItem("sozo_user", JSON.stringify(user));
};

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("sozo_user"));
  } catch {
    return null;
  }
};

export const logout = () => {
  localStorage.removeItem("sozo_user");
};