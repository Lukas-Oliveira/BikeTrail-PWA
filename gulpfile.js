import {
  minifyAllHtmlPagesTask,
  watchEachHtmlPageTask,
  deleteMinifiedFilesTask
} from "./gulp-tasks/html.js";

import {
  transpileAllScssPagesTask,
  watchScssTask,
  deleteTranspiledCssFiles
} from "./gulp-tasks/css.js";

import {
  minifyAllJsPagesTask,
  watchJsTask,
  deleteJsFiles
} from "./gulp-tasks/javascript.js";

import {
  updateAssetsTask,
  watchAssetsTask,
  deleteAssetsTask
} from "./gulp-tasks/assets.js";

function cleanAll()
{
  deleteMinifiedFilesTask();
  deleteTranspiledCssFiles();
  deleteJsFiles();
  deleteAssetsTask();

  return Promise.resolve();
}

function build()
{
  minifyAllHtmlPagesTask();
  transpileAllScssPagesTask();
  minifyAllJsPagesTask();
  updateAssetsTask();

  return Promise.resolve();
}

function watch()
{
  watchEachHtmlPageTask();
  watchScssTask();
  watchJsTask();
  watchAssetsTask();
}

function development()
{
  build();
  watch();
}

export { minifyAllHtmlPagesTask as "generate:html" };
export { watchEachHtmlPageTask as "watch:html" };
export { deleteMinifiedFilesTask as "clean:html" };

export { transpileAllScssPagesTask as "generate:css" };
export { watchScssTask as "watch:css" };
export { deleteTranspiledCssFiles as "clean:css" };

export { minifyAllJsPagesTask as "generate:js" };
export { watchJsTask as "watch:js" };
export { deleteJsFiles as "clean:js" };

export { updateAssetsTask as "generate:assets" };
export { watchAssetsTask as "watch:assets" };
export { deleteAssetsTask as "clean:assets" };

export { build as "generate" };
export { watch as "watch" };
export { cleanAll as "clean" };

export { development };
