const getInstalledApp = () => {
  const installedApp = localStorage.getItem("installationApp");

  if (installedApp) {
    const storedAppData = JSON.parse(installedApp);
    return storedAppData;
  } else {
    return [];
  }
};

const setInstalledApp = (app) => {
  const storedAppData = getInstalledApp();

  storedAppData.push(app);
  const data = JSON.stringify(storedAppData);
  localStorage.setItem("installationApp", data);
};

export { setInstalledApp, getInstalledApp };
