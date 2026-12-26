cd ~/w; rm -f sh/*; PW=/opt/node-tools/node_modules/playwright node src/sheet.mjs "$1" sh; ffmpeg -v error -y -i sh/%03d.jpg -vf "scale=${2:-640}:-1,tile=${3:-3}x${4:-10}" sh/S%d.jpg; ls sh/S*
