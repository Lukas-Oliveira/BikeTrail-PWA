import path from "path";

import { src, dest, watch } from "gulp";
import htmlmin from "gulp-htmlmin";

import { glob } from "glob";
import { deleteSync } from "del";

const paths = {
  src : "src/pages/*.html",
  dest: "dist/"
};

function minifySingleHtmlPageTask(filePath)
{
  return src(filePath)
    .pipe(htmlmin({ collapseWhitespace: true, removeComments: true }))
    .pipe(dest(paths.dest));
}

function minifyAllHtmlPagesTask()
{
  const pageFilesPath = glob.sync(paths.src);
  pageFilesPath.forEach(filePath => minifySingleHtmlPageTask(filePath));

  return Promise.resolve();
}

function watchEachHtmlPageTask()
{
  const pageFilesPath = glob.sync(paths.src);
  pageFilesPath.forEach(filePath => watch(filePath, () => minifySingleHtmlPageTask(filePath)));
}

function deleteMinifiedFilesTask()
{
  deleteSync(path.join(paths.dest, "*"), { onlyFiles: true });
  return Promise.resolve();
}

export {
  minifySingleHtmlPageTask,
  minifyAllHtmlPagesTask,
  watchEachHtmlPageTask,
  deleteMinifiedFilesTask
};
