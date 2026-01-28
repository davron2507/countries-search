import loaderToggle from './loader.js'

const request = async (resource) => {
  loaderToggle(true);
  const cleanResource = resource.trim();
  const req = await fetch(cleanResource);
  if (!req.ok) {
    loaderToggle(false);
    throw new Error("something went wrong");
  }
  const data = await req.json();
  loaderToggle(false);
  return data;
};

export default request;
