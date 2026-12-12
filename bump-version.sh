#!/bin/bash
# ===================== ОБНОВЛЕНИЕ ВЕРСИИ САЙТА =====================
# Меняет ?v=N во всех HTML/JS файлах проекта, включая tools/.
# Запускать перед каждым деплоем: bash bump-version.sh
# ======================================================================

set -e

CURRENT=$(grep -rhoE '\?v=[0-9]+' --include='*.html' --include='*.js' . \
  | grep -oE '[0-9]+' | sort -nr | head -1)

if [ -z "$CURRENT" ]; then
  echo "Не нашёл ?v= в файлах. Проверь вручную."
  exit 1
fi

NEW=$((CURRENT + 1))

find . -maxdepth 2 -type f \( -name '*.html' -o -name '*.js' \) \
  -not -path './.git/*' \
  -exec sed -i -E "s/(\?v=)[0-9]+/\1$NEW/g" {} +

echo "Версия: $CURRENT → $NEW"
echo "Готово. Закоммить и запушь изменения."
