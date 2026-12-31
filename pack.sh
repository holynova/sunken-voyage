set -eu
mkdir -p dist/blender
cp blender/Voyage.blend dist/blender/
for file in blender/renders/*.png; do
  cwebp -quiet -q 87 "$file" -o "dist/blender/$(basename "$file" .png).webp"
done
