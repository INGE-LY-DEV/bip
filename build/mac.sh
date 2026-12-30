#!/bin/bash
# Fabrique, signe (ad hoc), essaie et emballe Bip sur un Mac. Prépare aussi un ZIP de chaque DMG.
set -euo pipefail
cd "$(dirname "$0")/.."; V=$(node -p 'require("./package.json").version'); E=$(node -p 'require("electron/package.json").version')
for A in arm64 x64; do
  [ $A = arm64 ] && N=Apple-Silicon || N=Intel
  npx electron-packager . Bip --platform=darwin --arch=$A --electron-version=$E --app-bundle-id=fr.bip.taches \
    --app-category-type=public.app-category.productivity --icon=build/icon.icns --extend-info=build/info.plist \
    --app-version=$V --asar --out=dist/$A --overwrite --ignore='^/(build|dist|node_modules|\.git|\.github|README|package-lock)' --quiet
  APP=dist/$A/Bip-darwin-$A/Bip.app
  find "$APP" -name '*.lproj' ! -name fr.lproj ! -name en.lproj ! -name Base.lproj -prune -exec rm -rf {} +
  codesign --force --deep --sign - "$APP"; codesign --verify --deep --strict "$APP"
  if [ $A = "$(node -p process.arch)" ]; then
    # Essai réel : l'app doit démarrer et confirmer que son interface est chargée.
    "$APP/Contents/MacOS/Bip" --essai > dist/essai.log 2>&1 & P=$!
    for _ in $(seq 30); do kill -0 $P 2>/dev/null || break; sleep 1; done
    kill $P 2>/dev/null || true; cat dist/essai.log; grep -q 'essai: interface prête' dist/essai.log
  fi
  D=dist/$A/img; mkdir -p $D; cp -R "$APP" $D/; ln -s /Applications $D/Applications; cp build/Lisez-moi.txt $D/
  hdiutil create -volname Bip -srcfolder $D -fs HFS+ -format UDZO -ov "dist/Bip-$V-$N.dmg" -quiet
  (cd dist && zip -q0 "Bip-$V-$N.zip" "Bip-$V-$N.dmg")
done
