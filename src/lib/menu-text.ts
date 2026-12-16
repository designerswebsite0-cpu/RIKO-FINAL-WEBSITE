const repairs: [string, string][] = [
  ["Cl\uFFFDsicas", "Cl\u00E1sicas"],
  ["Camar\uFFFDn", "Camar\u00F3n"],
  ["At\uFFFDn", "At\u00FAn"],
  ["pur\uFFFDe", "pur\u00E9e"],
  ["saut\uFFFDed", "saut\u00E9ed"],
  ["cr\uFFFDme", "cr\u00E8me"],
  ["br\uFFFDl\uFFFDe", "br\u00FBl\u00E9e"],
  ["Sand\uFFFDa", "Sand\u00EDa"],
  ["Ki\uFFFDn", "Ki\u00F3n"],
];

export function repairMenuText(value: string) {
  return repairs.reduce((text, [broken, fixed]) => text.replaceAll(broken, fixed), value)
    .replace(/^Ensalad de /, "Ensalada de ");
}
