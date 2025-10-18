import path from "path";

import { src, dest, watch } from "gulp";

import terser from "gulp-terser";
import concat from "gulp-concat";
import rename from "gulp-rename";

import { glob } from "glob";
import { deleteSync } from "del";


const paths = {
  mainJs : "src/js/global.js",
  pagesJs: "src/js/pages/*.js",
  dest   : "dist/js"
}

function minifyJsForSinglePageTask(filePath)
{
  const filename = path.basename(filePath, ".js");

  return src([paths.mainJs, filePath])
    .pipe(concat(`${filename}.js`))
    .pipe(terser({ mangle: { toplevel: true } }))
    .pipe(rename({ suffix: ".min" }))
    .pipe(dest(paths.dest));
}

function minifyAllJsPagesTask()
{
  const pageFiles = glob.sync(paths.pagesJs);
  for (const pageFilePath of pageFiles)
    minifyJsForSinglePageTask(pageFilePath);

  return Promise.resolve();
}

function watchMainJsTask()
{
  watch(paths.mainJs, minifyAllJsPagesTask);
}

function watchEachJsPageFilesTask()
{
  const scriptPagesPath = glob.sync(paths.pagesJs);
  for (const scriptPath of scriptPagesPath)
    watch(scriptPath, () => minifyJsForSinglePageTask(scriptPath));

  // pageFiles.forEach(filePath => {
  //   const pathParts  = filePath.split(path.sep);
  //   const cleanParts = pathParts.filter(part => part !== "");
  //   cleanParts.splice(4, cleanParts.length - 4);
  //   const indexPath = path.join(cleanParts.join(path.sep), "index.js");
  //   console.log(`indexPath: ${indexPath}`);
  //   minifyJsForSinglePageTask(indexPath);
  // });
}

function deleteJsFiles()
{
  deleteSync(path.join(paths.dest));

  return Promise.resolve();
}

function watchJsTask()
{
  watchMainJsTask();
  watchEachJsPageFilesTask();
}

export {
  minifyJsForSinglePageTask,
  minifyAllJsPagesTask,
  watchMainJsTask,
  watchEachJsPageFilesTask,
  watchJsTask,
  deleteJsFiles
};
