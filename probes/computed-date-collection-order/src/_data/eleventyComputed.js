export const date = (data) => (data.page.filePathStem.startsWith("/g/") ? data.when : data.date);
export const seen = (data) => "computed:" + data.page.filePathStem;
