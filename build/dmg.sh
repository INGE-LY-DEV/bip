#!/bin/bash
# Secours hors Mac ; les versions publiées sont faites par .github/workflows/publier.yml.
# Fabrique l'app et le DMG depuis Linux. Usage : build/dmg.sh arm64|x64
# Attend ELECTRON_ZIPS (zips officiels), DMGTOOLS (dossier compilé de libdmg-hfsplus) et rcodesign dans le PATH.
set -euo pipefail
cd "$(dirname "$0")/.."; A=$1; V=$(node -p 'require("./package.json").version')
[ $A = arm64 ] && N="Apple-Silicon" || N="Intel"
O=dist/$A; rm -rf $O; mkdir -p $O/img
mkdir -p $O/tmp
TMPDIR="$PWD/$O/tmp" npx electron-packager . Bip --platform=darwin --arch=$A --electron-version=45.8.3 --electron-zip-dir="$ELECTRON_ZIPS" \
  --app-bundle-id=fr.bip.taches --app-category-type=public.app-category.productivity --icon=build/icon.icns \
  --app-version=$V --asar --out=$O --extend-info=build/info.plist --ignore='^/(build|dist|node_modules|\.git|\.github|README|package-lock)' --quiet
APP="$O/Bip-darwin-$A/Bip.app"
find "$APP" -name '*.lproj' ! -name 'fr.lproj' ! -name 'en.lproj' ! -name 'Base.lproj' -prune -exec rm -rf {} +
rcodesign sign "$APP" > $O/sign.log 2>&1
mv "$APP" $O/img/; ln -s /Applications $O/img/Applications; cp build/Lisez-moi.txt $O/img/
python3 - $O/img/.DS_Store <<'P'
import sys
from ds_store import DSStore
with DSStore.open(sys.argv[1],'w+') as d:
    d['.']['bwsp']={'ShowStatusBar':False,'ShowToolbar':False,'ShowTabView':False,'ShowPathbar':False,'ShowSidebar':False,'WindowBounds':'{{200, 160}, {560, 400}}'}
    d['.']['icvp']={'viewOptionsVersion':1,'backgroundType':1,'backgroundColorRed':1.0,'backgroundColorGreen':0.93,'backgroundColorBlue':0.68,'iconSize':96.0,'textSize':13.0,'arrangeBy':'none','gridSpacing':100.0,'gridOffsetX':0.0,'gridOffsetY':0.0,'labelOnBottom':True,'showIconPreview':True,'showItemInfo':False,'scrollPositionX':0.0,'scrollPositionY':0.0}
    d['Bip.app']['Iloc']=(150,130); d['Applications']['Iloc']=(410,130); d['Lisez-moi.txt']['Iloc']=(280,280)
P
S=$(( $(du -sm $O/img | cut -f1) * 115 / 100 + 20 ))
truncate -s ${S}M $O/raw.img; mkfs.hfsplus -v Bip $O/raw.img >/dev/null
"$DMGTOOLS/hfs/hfsplus" $O/raw.img addall $O/img >/dev/null
"$DMGTOOLS/dmg/dmg" dmg $O/raw.img "dist/Bip-$V-$N.dmg" >/dev/null
rm $O/raw.img; ls -la "dist/Bip-$V-$N.dmg"
