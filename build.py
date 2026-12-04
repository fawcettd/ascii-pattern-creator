#!/usr/bin/env python3
"""Build index.html (the pattern creator) from src/template.html, icon-field.js and src/prune.js.

Run:  python3 build.py
"""
import pathlib

root = pathlib.Path(__file__).parent
template = (root / 'src' / 'template.html').read_text()
lib = (root / 'icon-field.js').read_text()
prune = (root / 'src' / 'prune.js').read_text()

# The library runs as a plain script inside the page, so the module export is removed.
inline = lib.replace('export function iconField', 'function iconField', 1) + '\n' + prune
# The raw library text is kept in the page too. Export HTML trims it to one pattern.
out = template.replace('/*__ICON_FIELD__*/', inline).replace('/*__ICON_FIELD_TEXT__*/', lib)
(root / 'index.html').write_text(out)
print('Wrote index.html (%d bytes)' % len(out))
