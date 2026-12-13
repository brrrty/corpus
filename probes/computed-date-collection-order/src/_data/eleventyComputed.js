export const date = (data) => (data.page.filePathStem.startsWith("/pages/galleries/") ? data.when : data.date);
export const seen = (data) => "computed:" + data.page.filePathStem;
