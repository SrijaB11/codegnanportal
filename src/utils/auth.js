// check if user is logged in
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

// get jwt token
export const getToken = () => {
  return localStorage.getItem("token");
};

// get logged in user role
export const getRole = () => {
  return localStorage.getItem("role");
};

// logout user
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};
