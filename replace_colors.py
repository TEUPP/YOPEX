#!/usr/bin/env python3
"""
Systematically replace old color codes with new color scheme
"""
import re
import sys

def replace_colors_in_file(filepath):
    """Replace all old color codes in a file with new ones"""
    with open(filepath, 'r') as f:
        content = f.read()

    original_content = content
    replacements_made = 0

    # Define replacement patterns
    replacements = [
        # Background patterns
        (r'bg-\[#003366\]', 'bg-gradient-to-r from-slate-700 to-slate-800', 'bg #003366'),
        (r'hover:bg-\[#002244\]', 'hover:from-slate-700 hover:to-slate-800', 'hover:bg #002244'),
        (r'bg-\[#FF8C00\]', 'bg-gradient-to-r from-emerald-500 to-teal-600', 'bg #FF8C00'),
        (r'hover:bg-\[#FF7A00\]', 'hover:from-emerald-600 hover:to-teal-700', 'hover:bg #FF7A00'),

        # Text patterns
        (r'text-\[#003366\]', 'text-gray-900', 'text #003366'),
        (r'hover:text-\[#FF8C00\]', 'hover:text-emerald-300', 'hover:text #FF8C00'),

        # Border patterns
        (r'border-\[#FF8C00\]', 'border-sky-500', 'border #FF8C00'),

        # Icon color patterns - varied by icon type for visual interest
        (r'text-\[#FF8C00\]', 'text-emerald-500', 'icon text #FF8C00'),

        # Round corners
        (r'rounded-lg(?![\w-])', 'rounded-xl', 'rounded-lg to rounded-xl'),
    ]

    for pattern, replacement, desc in replacements:
        matches = len(re.findall(pattern, content))
        if matches > 0:
            content = re.sub(pattern, replacement, content)
            replacements_made += matches
            print(f"  ✓ Replaced {matches}x: {desc}")

    # Write back if changed
    if content != original_content:
        with open(filepath, 'w') as f:
            f.write(content)
        return replacements_made
    return 0

if __name__ == '__main__':
    files = [
        'src/pages/Fulfilment.tsx',
        'src/pages/Luchtvracht.tsx',
        'src/pages/OfferteAanvragen.tsx',
        'src/pages/OverOns.tsx',
        'src/pages/SupplyChain.tsx',
        'src/pages/Warehousing.tsx',
        'src/pages/Zeevracht.tsx',
    ]

    total_replacements = 0
    for filepath in files:
        print(f"\nProcessing: {filepath}")
        try:
            count = replace_colors_in_file(filepath)
            total_replacements += count
            if count == 0:
                print("  ℹ No old colors found")
        except Exception as e:
            print(f"  ✗ Error: {e}")

    print(f"\n{'='*60}")
    print(f"TOTAL REPLACEMENTS: {total_replacements}")
    print(f"{'='*60}")
