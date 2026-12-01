SK="C:/Users/hrudai_04/.claude/plugins/cache/hyperframes/hyperframes/0.9.72/skills"
for d in quote-to-cash purchase-to-pay lead-to-customer; do
  (cd "$d" && node "$SK/hyperframes/scripts/plugin-cli.mjs" render --skill=hyperframes --video-frame-format png --quality delivery -o "renders/ealsuite-uae-$d.mp4" --quiet) && echo "RENDERED $d"
done
(cd tour && node "$SK/hyperframes/scripts/plugin-cli.mjs" render --skill=hyperframes --quality delivery -o renders/ealsuite-uae-product-tour.mp4 --quiet) && echo "RENDERED tour"
