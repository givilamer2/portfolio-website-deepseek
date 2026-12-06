export const asset = (path: string) => {
  const clean = path.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${clean}`;
};

export const cvUrl = asset("Jiaqi-Zhao-CV.pdf");
