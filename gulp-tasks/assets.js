import path from "path";
import { src, dest, watch } from "gulp";
import terser from "gulp-terser";
import { deleteSync } from "del";

const paths = {
  img: {
    src : "src/img/*",
    dest: "dist/img/"
  },
  icons: {
    src : "src/icons/*",
    dest: "dist/icons/"
  },
  serviceWorker: {
    src : "src/service-worker.js",
    dest: "dist/"
  },
  manifest: {
    src : "src/manifest.json",
    dest: "dist/manifest/"
  }
};

function updateImgsTask()
{
  return src(paths.img.src, { encoding: false })
    .pipe(dest(paths.img.dest));
}

function watchImgsFolderTask()
{
  watch(paths.img.src, updateImgsTask);
}

function deleteImgsTask()
{
  deleteSync(path.join(paths.img.dest));

  return Promise.resolve();
}

function updateIconsTask()
{
  return src(paths.icons.src, { encoding: false })
    .pipe(dest(paths.icons.dest));
}

function watchIconsTask()
{
  watch(paths.icons.src, updateIconsTask);
}

function deleteIconsTask()
{
  deleteSync(path.join(paths.icons.dest));

  return Promise.resolve();
}

function updateServiceWorkerFileTask()
{
  return src(paths.serviceWorker.src)
    .pipe(terser({ mangle: { toplevel: true }}))
    .pipe(dest(paths.serviceWorker.dest));
}

function watchServiceWorkerFileTask()
{
  watch(paths.serviceWorker.src, updateServiceWorkerFileTask);
}

function deleteServiceWorkerFileTask()
{
  deleteSync(path.join(paths.serviceWorker.dest));
  return Promise.resolve();
}

function updateManifestFileTask()
{
  return src(paths.manifest.src)
    .pipe(dest(paths.manifest.dest));
}

function watchManifestTask()
{
  watch(paths.manifest.src, updateManifestFileTask);
}

function deleteManifestFileTask()
{
  deleteSync(path.join(paths.manifest.dest));
  return Promise.resolve();
}

function updateAssetsTask()
{
  updateImgsTask();
  updateIconsTask();
  updateServiceWorkerFileTask();
  updateManifestFileTask();

  return Promise.resolve();
}

function watchAssetsTask()
{
  watchImgsFolderTask();
  watchIconsTask();
  watchServiceWorkerFileTask();
  watchManifestTask();
}

function deleteAssetsTask()
{
  deleteImgsTask();
  deleteIconsTask();
  deleteServiceWorkerFileTask();
  deleteManifestFileTask();

  return Promise.resolve();
}

export { updateAssetsTask, watchAssetsTask, deleteAssetsTask };
