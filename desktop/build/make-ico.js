const fs = require("fs");
const { default: pngToIco } = require("png-to-ico");
(async () => {
  const files = ["extension/icons/icon-16.png", "extension/icons/icon-32.png", "extension/icons/icon-48.png", "extension/icons/icon-128.png"];
  const buf = await pngToIco(files);
  fs.writeFileSync("build/icon.ico", buf);
  console.log("ico size", buf.length);
})();
