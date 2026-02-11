export const simulateLoading = (second: number = 5) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(null);
    }, second * 1000);
  });
};
