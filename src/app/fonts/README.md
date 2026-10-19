# Site fonts

- Satoshi: original variable WOFF2 files from [Fontshare](https://www.fontshare.com/fonts/satoshi), used for headings. See `Satoshi-LICENSE.txt`.
- Source Sans 3: original upright and italic variable WOFF2 files from [Adobe's release repository](https://github.com/adobe-fonts/source-sans/tree/release/WOFF2/VF), used for body text and controls. See `SourceSans3-LICENSE.md`.

The root layout loads these files with `next/font/local`. Language-specific system font stacks are defined in `globals.css` for Arabic, Chinese, and Japanese; Russian headings use Source Sans 3.
