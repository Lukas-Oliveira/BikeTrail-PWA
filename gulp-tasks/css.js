import path from "path";

import { src, dest, watch } from "gulp";

import sassCompiler from "sass";
import gulpSass from "gulp-sass";
import cleanCss from "gulp-clean-css";
import rename from "gulp-rename";
import concat from "gulp-concat";

import { glob } from "glob";
import { deleteSync } from "del";

const sass = gulpSass(sassCompiler);

const paths = {
  global: "src/scss/global.scss",
  pages : "src/scss/pages/*.scss",
  dest  : "dist/css/"
}

function transpileSingleScssPageTask(filePath)
{
  const filename = path.basename(filePath, ".scss");

  return src([paths.global, filePath])
    .pipe(concat(`${filename}.scss`))
    .pipe(sass().on("error", sass.logError))
    .pipe(cleanCss())
    .pipe(rename({ suffix: ".min" }))
    .pipe(dest(paths.dest));
}

function transpileAllScssPagesTask()
{
  const pageFiles = glob.sync(paths.pages);
  pageFiles.forEach(file => transpileSingleScssPageTask(file));

  return Promise.resolve();
}

function watchGlobalScssTask()
{
  watch(paths.global, transpileAllScssPagesTask);
}

function watchEachScssPageFileTask()
{
  const pageFiles = glob.sync(paths.pages);
  pageFiles.forEach(file => watch(file, () => transpileSingleScssPageTask(file)));
}

function watchScssTask()
{
  watchGlobalScssTask();
  watchEachScssPageFileTask();
}

function deleteTranspiledCssFiles()
{
  deleteSync(path.join(paths.dest));
  return Promise.resolve();
}

export {
  transpileSingleScssPageTask,
  transpileAllScssPagesTask,
  watchGlobalScssTask,
  watchEachScssPageFileTask,
  watchScssTask,
  deleteTranspiledCssFiles
};
