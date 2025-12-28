#!/bin/bash
echo "=== FINAL VERIFICATION ==="
echo ""
echo "Checking all 9 files for remaining old colors..."
echo ""

files=(
  "src/pages/Contact.tsx"
  "src/pages/CustomerService.tsx"
  "src/pages/Fulfilment.tsx"
  "src/pages/Luchtvracht.tsx"
  "src/pages/OfferteAanvragen.tsx"
  "src/pages/OverOns.tsx"
  "src/pages/SupplyChain.tsx"
  "src/pages/Warehousing.tsx"
  "src/pages/Zeevracht.tsx"
)

total_remaining=0

for file in "${files[@]}"; do
  count=$(grep -c "#003366\|#FF8C00\|#FF7A00\|#002244" "$file" 2>/dev/null || echo "0")
  total_remaining=$((total_remaining + count))

  if [ "$count" = "0" ]; then
    echo "✓ $file: CLEAN"
  else
    echo "✗ $file: $count old colors remaining"
  fi
done

echo ""
echo "============================================"
if [ "$total_remaining" = "0" ]; then
  echo "SUCCESS! ALL OLD COLORS REPLACED"
else
  echo "TOTAL OLD COLORS REMAINING: $total_remaining"
fi
echo "============================================"
