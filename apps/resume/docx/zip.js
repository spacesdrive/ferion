// a minimal zip writer: a .docx is a zip of XML files, and Word opens it fine without compression

const CRC_TABLE = Array.from({ length: 256 }, (_, index) => {
  let crc = index;
  for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
  return crc >>> 0;
});

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

// packs numbers little-endian, each as 2 or 4 bytes, in the order given
function pack(fields) {
  const view = new DataView(new ArrayBuffer(fields.reduce((total, [, size]) => total + size, 0)));
  let position = 0;
  for (const [value, size] of fields) {
    if (size === 2) view.setUint16(position, value, true);
    else view.setUint32(position, value, true);
    position += size;
  }
  return new Uint8Array(view.buffer);
}

const STORED = 0;
const VERSION = 20;
// file names are UTF-8
const FLAGS = 0x0800;
// 1 Jan 1980, the earliest date a zip entry can hold; a fixed date keeps every download byte for byte the same
const DOS_DATE = 0x0021;

// files maps a path inside the zip to its text; returns the zip as a Blob
export default function zip(files) {
  const encoder = new TextEncoder();
  const entries = [];
  const directory = [];
  let offset = 0;

  for (const [path, text] of Object.entries(files)) {
    const name = encoder.encode(path);
    const data = encoder.encode(text);
    const crc = crc32(data);
    const shared = [[FLAGS, 2], [STORED, 2], [0, 2], [DOS_DATE, 2], [crc, 4], [data.length, 4], [data.length, 4], [name.length, 2]];

    entries.push(pack([[0x04034b50, 4], [VERSION, 2], ...shared, [0, 2]]), name, data);
    directory.push(pack([[0x02014b50, 4], [VERSION, 2], [VERSION, 2], ...shared, [0, 2], [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), name);
    offset += 30 + name.length + data.length;
  }

  const directorySize = directory.reduce((total, part) => total + part.length, 0);
  const count = Object.keys(files).length;
  const end = pack([[0x06054b50, 4], [0, 2], [0, 2], [count, 2], [count, 2], [directorySize, 4], [offset, 4], [0, 2]]);
  return new Blob([...entries, ...directory, end]);
}
