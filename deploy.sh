
#!/bin/bash

set -e

echo "Building Flutter web..."
flutter build web --release --base-href /

echo "Copying build files..."
mkdir -p docs
rm -rf docs/*
cp -R build/web/. docs/
touch docs/.nojekyll

echo "Committing changes..."
git add docs

if git diff --cached --quiet; then
  echo "No changes to deploy."
  exit 0
fi

git commit -m "Deploy website update"

echo "Pushing to GitHub..."
git push origin main

echo "Deployment completed!"
