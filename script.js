const input           = document.getElementById("input");
const output          = document.getElementById("output");
const statusEl        = document.getElementById("status");
const junk            = document.getElementById("junk");
const exe             = document.getElementById("exe");
const copyBtn         = document.getElementById("copy");
const tabInput        = document.getElementById("tabInput");
const tabOutput       = document.getElementById("tabOutput");
const panelInput      = document.getElementById("panelInput");
const panelOutput     = document.getElementById("panelOutput");
const versionDropdown = document.getElementById("versionDropdown");
const versionBtn      = document.getElementById("versionBtn");
const versionMenu     = document.getElementById("versionMenu");
const versionValue    = document.getElementById("versionValue");
const versionItems    = document.querySelectorAll("[data-version]");

let version = "v1";

const domainWeb = "luaushield-obf.vercel.app";

const alphabet91 =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" +
  "0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~\"";

const namaTerlarang = new Set([
  "do", "if", "in", "or",
  "and", "end", "for", "nil",
  "not", "then", "else", "true",
  "false", "local", "while", "break",
  "return", "repeat", "until", "function",
  "game", "workspace", "script", "plugin",
  "shared", "settings", "UserSettings", "Instance",
  "Enum", "math", "string", "table",
  "coroutine", "os", "utf8", "bit32",
  "buffer", "task", "typeof", "print",
  "pairs", "ipairs", "next", "type",
  "select", "unpack", "pcall", "xpcall",
  "error", "assert", "tostring", "tonumber",
  "require", "getfenv", "setfenv", "loadstring",
  "load", "getgenv", "gcinfo", "collectgarbage",
  "newproxy"
]);

function acak(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function teksAcak(n) {
  const a = "abcdefghijklmnopqrstuvwxyz";
  let s = "";

  for (let i = 0; i < n; i++) {
    s += a[acak(0, a.length - 1)];
  }

  return s;
}

function namaDari(i) {
  const huruf = "abcdefghijklmnopqrstuvwxyz";
  let panjang = 1;
  let total = 26;

  while (i >= total) {
    i -= total;
    panjang += 1;
    total *= 26;
  }

  let nama = "";

  for (let pos = 0; pos < panjang; pos++) {
    nama = huruf[i % 26] + nama;
    i = Math.floor(i / 26);
  }

  return nama;
}

function namaBaru(state) {
  while (true) {
    const nama = namaDari(state.n);

    state.n += 1;

    if (namaTerlarang.has(nama)) {
      continue;
    }

    if (state.pakai.has(nama)) {
      continue;
    }

    state.pakai.add(nama);
    return nama;
  }
}

function angka(list) {
  return list.join(",");
}

function luaLong(s) {
  let level = 0;

  while (
    s.includes("]" + "=".repeat(level) + "]") ||
    s.endsWith("]" + "=".repeat(level))
  ) {
    level++;
  }

  const eq = "=".repeat(level);
  const isi = s.startsWith("\n") ? "\n" + s : s;

  return "[" + eq + "[" + isi + "]" + eq + "]";
}


function hexAngka(n) {
  return "0x" + n.toString(16);
}

function xorAngka(vXor, n) {
  const kunci = acak(0x1111, 0xffff);
  const enc = (n ^ kunci) >>> 0;

  return vXor + "(" + hexAngka(enc) + "," +
    hexAngka(kunci) + ")";
}

function buatXor(namaState) {
  const vXor  = namaBaru(namaState);
  const vP    = namaBaru(namaState);
  const vQ    = namaBaru(namaState);
  const vOut  = namaBaru(namaState);
  const vBit  = namaBaru(namaState);
  const vI    = namaBaru(namaState);
  const vPb   = namaBaru(namaState);
  const vQb   = namaBaru(namaState);

  const code =
    "local " + vXor +
    "=(bit32 and bit32.bxor) or function(" +
    vP + "," + vQ + ") " +
    "local " + vOut + "=0;" +
    "local " + vBit + "=1;" +
    "for " + vI + "=1,32 do " +
    "local " + vPb + "=" + vP + "%2;" +
    "local " + vQb + "=" + vQ + "%2;" +
    "if " + vPb + "~=" + vQb + " then " +
    vOut + "=" + vOut + "+" + vBit + " end;" +
    vP + "=math.floor(" + vP + "/2);" +
    vQ + "=math.floor(" + vQ + "/2);" +
    vBit + "=" + vBit + "*2 end;" +
    "return " + vOut + " end";

  return { nama: vXor, code: code };
}

function buatCFF(namaState, vXor, blokList) {
  const vState   = namaBaru(namaState);
  const vHandler = namaBaru(namaState);
  const vFn      = namaBaru(namaState);
  const vJunk    = namaBaru(namaState);
  const pakaiId  = new Set();
  const ids      = [];

  function idBaru() {
    let id = acak(0x10000, 0xfffff);

    while (pakaiId.has(id)) {
      id = acak(0x10000, 0xfffff);
    }

    pakaiId.add(id);
    return id;
  }

  for (let i = 0; i < blokList.length; i++) {
    ids.push(idBaru());
  }

  const idJunk = idBaru();
  const idFake = [idBaru(), idBaru(), idBaru()];
  const entries = [];

  blokList.forEach(function (blok, i) {
    let next = 0;

    if (i === 0 && blokList.length > 1) {
      next = idJunk;
    } else if (i + 1 < blokList.length) {
      next = ids[i + 1];
    }

    entries.push({ id: ids[i], code: blok, next: next });
  });

  entries.push({
    id: idJunk,
    code:
      vJunk + "=(" + vJunk + "*33+17)%997;" +
      "if (" + vJunk + "*" + vJunk + "+" + vJunk +
      ")%2~=0 then " + vJunk + "=" + vJunk + "+1 end",
    next: ids[1]
  });

  idFake.forEach(function (id, i) {
    entries.push({
      id: id,
      code:
        vJunk + "=(" + vJunk + "+" +
        (i + 3) * 17 + ")%997",
      next: idFake[(i + 1) % idFake.length]
    });
  });

  for (let i = entries.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = entries[i];

    entries[i] = entries[j];
    entries[j] = tmp;
  }

  const handler = entries.map(function (entry) {
    const next = entry.next ?
      xorAngka(vXor, entry.next) : "0";

    return "[" + xorAngka(vXor, entry.id) +
      "]=function() " + entry.code +
      ";return " + next + " end";
  }).join(",");

  return "local " + vJunk + "=" +
    xorAngka(vXor, acak(10, 999)) + ";" +
    "local " + vHandler + "={" + handler + "};" +
    "local " + vState + "=" +
    xorAngka(vXor, ids[0]) + ";" +
    "while " + vState + "~=0 do " +
    "local " + vFn + "=" + vHandler +
    "[" + vState + "];" +
    "if not " + vFn + " then break end;" +
    vState + "=" + vFn + "() or 0 end";
}

function ubahNumberHex(code) {
  let hasil = "";
  let i = 0;

  while (i < code.length) {
    const sisa = code.slice(i);
    const long = sisa.match(/^(--)?\[(=*)\[/);

    if (long) {
      const tutup = "]" + long[2] + "]";
      const akhir = code.indexOf(
        tutup, i + long[0].length
      );

      if (akhir >= 0) {
        hasil += code.slice(i, akhir + tutup.length);
        i = akhir + tutup.length;
        continue;
      }
    }

    const ch = code[i];

    if (ch === '"' || ch === "'") {
      let j = i + 1;

      while (j < code.length) {
        if (code[j] === "\\") {
          j += 2;
        } else if (code[j] === ch) {
          j += 1;
          break;
        } else {
          j += 1;
        }
      }

      hasil += code.slice(i, j);
      i = j;
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;

      while (j < code.length &&
             /[A-Za-z0-9_]/.test(code[j])) {
        j += 1;
      }

      hasil += code.slice(i, j);
      i = j;
      continue;
    }

    if (/[0-9]/.test(ch)) {
      const hex = sisa.match(/^0[xX][0-9a-fA-F]+/);

      if (hex) {
        hasil += hex[0];
        i += hex[0].length;
        continue;
      }

      const num = sisa.match(
        /^[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/
      );
      const teks = num[0];

      if (/^[0-9]+$/.test(teks)) {
        hasil += hexAngka(Number(teks));
      } else {
        hasil += teks;
      }

      i += teks.length;
      continue;
    }

    hasil += ch;
    i += 1;
  }

  return hasil;
}

function buatJunkFuse(namaState, vXor) {
  const parts = [];
  const opcode = [];
  const kodeHuruf = [];
  const konstanta = [];

  for (let i = 0; i < 18; i++) {
    opcode.push(acak(1, 4));
  }

  for (let i = 0; i < 12; i++) {
    kodeHuruf.push(acak(97, 122));
  }

  for (let i = 0; i < 8; i++) {
    konstanta.push(acak(10, 999));
  }

  const vOp  = namaBaru(namaState);
  const vH   = namaBaru(namaState);
  const vPc  = namaBaru(namaState);
  const vAcc = namaBaru(namaState);
  const vX   = namaBaru(namaState);

  const handler = [];

  for (let i = 0; i < 4; i++) {
    handler.push(
      "function(" + vX + ") return ((" + vX + "+" +
      acak(3, 97) + ")*" + acak(3, 17) + "-" +
      acak(1, 89) + ")%997 end"
    );
  }

  const kunciOpJunk = acak(0x40, 0xff);
  const opcodeEnc = opcode.map(function (op) {
    return op ^ kunciOpJunk;
  });

  parts.push(
    "do local " + vOp + "={" + opcodeEnc.join(",") + "};" +
    "local " + vH + "={" + handler.join(",") + "};" +
    "local " + vPc + "=1;" +
    "local " + vAcc + "=" +
    xorAngka(vXor, acak(10, 999)) + ";" +
    "while " + vPc + "<=#" + vOp + " do " +
    vAcc + "=" + vH + "[" + vXor + "(" + vOp +
    "[" + vPc + "]," + kunciOpJunk + ")](" +
    vAcc + ");" +
    vPc + "=" + vPc + "+1 end;" +
    "if " + vAcc + "==12345 then " +
    vAcc + "=" + vAcc + "+1 end end"
  );

  const vSeed    = namaBaru(namaState);
  const vOpaque  = namaBaru(namaState);
  const vEnvJunk = namaBaru(namaState);
  const vCheck   = namaBaru(namaState);

  parts.push(
    "do local " + vSeed + "=" + acak(100, 9999) + ";" +
    "local " + vOpaque + "=(" + vSeed + "*" + vSeed +
    "+" + vSeed + ")%2;" +
    "local " + vEnvJunk + "=getfenv and getfenv();" +
    "local " + vCheck + "=0;" +
    "if " + vEnvJunk + " then " +
    vCheck + "=" + vCheck + "+1 end;" +
    "if type(string.find)==[[function]] then " +
    vCheck + "=" + vCheck + "+2 end;" +
    "if type(table.concat)==[[function]] then " +
    vCheck + "=" + vCheck + "+4 end;" +
    "if " + vOpaque + "~=0 then " +
    vCheck + "=" + vCheck + "+999 end;" +
    "if " + vCheck + "==999 then " + vCheck + "=0 end end"
  );

  const vStateJunk = namaBaru(namaState);
  const vAccJunk   = namaBaru(namaState);

  const idJunk1 = acak(0x100, 0x1ff);
  const idJunk2 = acak(0x200, 0x2ff);
  const idJunk3 = acak(0x300, 0x3ff);
  const idJunkFake = acak(0x900, 0x9ff);

  parts.push(
    "do local " + vStateJunk + "=" +
    xorAngka(vXor, idJunk1) + ";" +
    "local " + vAccJunk + "=0;" +
    "while " + vStateJunk + "~=0 do " +
    "if " + vStateJunk + "==" +
    xorAngka(vXor, idJunk2) + " then " +
    vAccJunk + "=(" + vAccJunk + "*3+7)%997;" +
    vStateJunk + "=" + xorAngka(vXor, idJunk3) + " " +
    "elseif " + vStateJunk + "==" +
    xorAngka(vXor, idJunk1) + " then " +
    vAccJunk + "=" + vAccJunk + "+" + acak(10, 999) + ";" +
    vStateJunk + "=" + xorAngka(vXor, idJunk2) + " " +
    "elseif " + vStateJunk + "==" +
    xorAngka(vXor, idJunkFake) + " then " +
    vAccJunk + "=" + vAccJunk + "+999;" +
    vStateJunk + "=0 " +
    "elseif " + vStateJunk + "==" +
    xorAngka(vXor, idJunk3) + " then " +
    vAccJunk + "=(" + vAccJunk + "+" + vAccJunk + ")%997;" +
    vStateJunk + "=0 end end;" +
    "if " + vAccJunk + "<0 then " + vAccJunk + "=0 end end"
  );

  const vConst = namaBaru(namaState);
  const vSum   = namaBaru(namaState);
  const vI     = namaBaru(namaState);
  const vTxt   = namaBaru(namaState);

  parts.push(
    "do local " + vConst + "={" + konstanta.join(",") +
    "," + luaLong(teksAcak(12)) + ",true,false};" +
    "local " + vSum + "=0;" +
    "for " + vI + "=1,#" + vConst + " do " +
    "if type(" + vConst + "[" + vI + "])==[[number]] then " +
    vSum + "=" + vSum + "+" + vConst + "[" + vI + "] end end;" +
    "local " + vTxt + "=string.char(" +
    angka(kodeHuruf) + ");" +
    "if type(" + vTxt + ")==[[string]] then " +
    vSum + "=" + vSum + "+#" + vTxt + " end;" +
    "if " + vSum + "==123456 then " +
    vSum + "=" + vSum + "+1 end end"
  );

  return parts;
}

function encodeBase91(bytes) {
  let b = 0;
  let n = 0;
  let out = "";

  for (let i = 0; i < bytes.length; i++) {
    b |= bytes[i] << n;
    n += 8;

    if (n > 13) {
      let v = b & 8191;

      if (v > 88) {
        b >>= 13;
        n -= 13;
      } else {
        v = b & 16383;
        b >>= 14;
        n -= 14;
      }

      out += alphabet91[v % 91];
      out += alphabet91[Math.floor(v / 91)];
    }
  }

  if (n > 0) {
    out += alphabet91[b % 91];

    if (n > 7 || b > 90) {
      out += alphabet91[Math.floor(b / 91)];
    }
  }

  return out;
}

function decodeBase91(enc) {
  const bersih = enc.replace(/'/g, "");
  const hasil = [];
  let b = 0;
  let n = 0;
  let v = -1;

  for (let i = 0; i < bersih.length; i++) {
    const c = alphabet91.indexOf(bersih[i]);

    if (c < 0) {
      continue;
    }

    if (v < 0) {
      v = c;
    } else {
      v += c * 91;
      b |= v << n;
      n += (v & 8191) > 88 ? 13 : 14;

      while (n >= 8) {
        hasil.push(b & 255);
        b >>= 8;
        n -= 8;
      }

      v = -1;
    }
  }

  if (v >= 0) {
    hasil.push((b | (v << n)) & 255);
  }

  hasil.reverse();
  return new TextDecoder().decode(new Uint8Array(hasil));
}

function testObfV1(src, enc, code) {
  if (!code) {
    return false;
  }

  return decodeBase91(enc) === src;
}

function buatObfV1(src, pakaiJunk, exeOnly) {
  const bytes = new TextEncoder().encode(src);
  const reversed = Array.from(bytes).reverse();
  const namaState = {
    n: 0,
    pakai: new Set()
  };
  const encRaw = encodeBase91(reversed);
  let enc = encRaw;

  if (pakaiJunk) {
    let mixed = "";
    let i = 0;

    while (i < encRaw.length) {
      const ambil = acak(6, 12);

      mixed += encRaw.slice(i, i + ambil);
      i += ambil;

      if (i < encRaw.length) {
        mixed += "'";
      }
    }

    enc = mixed;
  }

  const usedList = alphabet91.split("").filter(
    function (ch) {
      return encRaw.includes(ch);
    }
  );

  for (let i = usedList.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = usedList[i];

    usedList[i] = usedList[j];
    usedList[j] = tmp;
  }

  const hurufChunks = [];
  let posHuruf = 0;

  while (posHuruf < usedList.length) {
    const ambilHuruf = acak(1, 3);

    hurufChunks.push(
      usedList.slice(posHuruf, posHuruf + ambilHuruf).join("")
    );
    posHuruf += ambilHuruf;
  }

  const usedAlphabet = hurufChunks.join(", ");
  const usedIndex = usedList.map(
    function (ch) {
      return alphabet91.indexOf(ch) + 1;
    }
  );
  const kunciIndex = acak(0x40, 0xff);
  const usedIndexEnc = usedIndex.map(function (n) {
    return n ^ kunciIndex;
  });

  const chunks = [];

  for (let i = 0; i < enc.length; i += 96) {
    chunks.push(luaLong(enc.slice(i, i + 96)));
  }

  const xor = buatXor(namaState);
  const vXor = xor.nama;
  const vData  = namaBaru(namaState);
  const vHuruf = namaBaru(namaState);
  const vIndex = namaBaru(namaState);
  const vOut   = namaBaru(namaState);
  const vDataProxy1  = namaBaru(namaState);
  const vDataProxy2  = namaBaru(namaState);
  const vHurufProxy1 = namaBaru(namaState);
  const vHurufProxy2 = namaBaru(namaState);
  const vIndexProxy1 = namaBaru(namaState);
  const vIndexProxy2 = namaBaru(namaState);
  const vOutProxy1   = namaBaru(namaState);
  const vOutProxy2   = namaBaru(namaState);
  const vHurufClean  = namaBaru(namaState);
  const vClean  = namaBaru(namaState);
  const vPos    = namaBaru(namaState);
  const vText   = namaBaru(namaState);
  const vEnv    = namaBaru(namaState);
  const vFn     = namaBaru(namaState);
  const vGen    = namaBaru(namaState);
  const vRun    = namaBaru(namaState);
  const vArgs   = namaBaru(namaState);
  const vRet    = namaBaru(namaState);

  const blokInit = [
    vData + "=" + chunks.join(".."),
    vHuruf + "=" + luaLong(usedAlphabet),
    vIndex + "={" + usedIndexEnc.join(",") + "}",
    "for " + vPos + "=1,#" + vIndex + " do " +
      vIndex + "[" + vPos + "]=" + vXor + "(" +
      vIndex + "[" + vPos + "]," + kunciIndex +
      ") end",
    vOut + "={}",
    vDataProxy1 + "=" + vData,
    vDataProxy2 + "=" + vDataProxy1,
    vHurufProxy1 + "=" + vHuruf,
    vHurufProxy2 + "=" + vHurufProxy1,
    vIndexProxy1 + "=" + vIndex,
    vIndexProxy2 + "=" + vIndexProxy1,
    vOutProxy1 + "=" + vOut,
    vOutProxy2 + "=" + vOutProxy1,
    vHurufClean + "=string.gsub(" +
      vHurufProxy2 + ",[[, ]],[[]])",
    vClean + "=[[]]",
    vText + "=[[]]"
  ].join(";");

  const blokJunkExe = [];

  if (pakaiJunk) {
    const vJunk = namaBaru(namaState);

    blokJunkExe.push(
      "local " + vJunk + "=string.gsub(" +
      luaLong(teksAcak(48)) +
      "," + luaLong("[aeiou]") + ",[[]])"
    );

    for (const p of buatJunkFuse(namaState, vXor)) {
      blokJunkExe.push(p);
    }
  }

  if (exeOnly) {
    const vGame = namaBaru(namaState);
    const vSvc  = namaBaru(namaState);

    blokJunkExe.push("local " + vGame + "=game");
    blokJunkExe.push(
      "if not " + vGame + " then return 0 end"
    );
    blokJunkExe.push(
      "local " + vSvc + "=" + vGame +
      "[string.char(" +
      angka([71, 101, 116, 83, 101, 114, 118, 105, 99, 101]) +
      ")]"
    );
    blokJunkExe.push(
      "if not " + vSvc + " then return 0 end"
    );
    blokJunkExe.push(
      vSvc + "(" + vGame + ",string.char(" +
      angka([80, 108, 97, 121, 101, 114, 115]) +
      "))"
    );
  }

  if (blokJunkExe.length === 0) {
    blokJunkExe.push(vClean + "=" + vClean);
  }

  const vAcc  = namaBaru(namaState);
  const vBits = namaBaru(namaState);
  const vA    = namaBaru(namaState);
  const vB    = namaBaru(namaState);
  const vVal  = namaBaru(namaState);
  const vLow  = namaBaru(namaState);

  const blokDecode =
    vClean + "=string.gsub(" + vDataProxy2 + ",[[']],[[]]);" +
    "local " + vAcc + "=0;" +
    "local " + vBits + "=0;" +
    "for " + vPos + "=1,#" + vClean + ",2 do " +
    "local " + vA + "=" + vIndexProxy2 +
    "[string.find(" +
    vHurufClean + ",string.sub(" +
    vClean + "," + vPos + "," + vPos + "),1,true)]-1;" +
    "if " + vPos + "+1<=#" + vClean + " then " +
    "local " + vB + "=" + vIndexProxy2 +
    "[string.find(" +
    vHurufClean + ",string.sub(" +
    vClean + "," + vPos + "+1," + vPos + "+1),1,true)]-1;" +
    "local " + vVal + "=" + vA + "+" + vB + "*91;" +
    "local " + vLow + "=" + vVal + "%8192;" +
    vAcc + "=" + vAcc + "+" + vVal + "*(2^" + vBits + ");" +
    "if " + vLow + ">88 then " +
    vBits + "=" + vBits + "+13 " +
    "else " + vBits + "=" + vBits + "+14 end;" +
    "while " + vBits + ">=8 do " +
    vOutProxy2 + "[#" + vOutProxy2 + "+1]=string.char(" +
    vAcc + "%256);" +
    vAcc + "=math.floor(" + vAcc + "/256);" +
    vBits + "=" + vBits + "-8 end " +
    "else " +
    vAcc + "=" + vAcc + "+" + vA + "*(2^" + vBits + ");" +
    vBits + "=" + vBits + "+7;" +
    "if " + vBits + ">=8 then " +
    vOutProxy2 + "[#" + vOutProxy2 + "+1]=string.char(" +
    vAcc + "%256) end end end;" +
    vText + "=string.reverse(table.concat(" +
    vOutProxy2 + "))";

  const vGenEnv = namaBaru(namaState);

  const blokEnv =
    vEnv + "=getfenv and getfenv();" +
    vFn + "=" + vEnv + " and (" +
    vEnv + "[string.char(" +
    angka([108, 111, 97, 100, 115, 116, 114, 105, 110, 103]) +
    ")] or " +
    vEnv + "[string.char(" +
    angka([108, 111, 97, 100]) +
    ")]);" +
    vGen + "=(" + vEnv + " and " +
    vEnv + "[string.char(" +
    angka([103, 101, 116, 103, 101, 110, 118]) +
    ")]) or getgenv;" +
    "if " + vGen + " then " +
    "local " + vGenEnv + "=" + vGen + "();" +
    vFn + "=" + vFn + " or " +
    vGenEnv + "[string.char(" +
    angka([108, 111, 97, 100, 115, 116, 114, 105, 110, 103]) +
    ")] or " +
    vGenEnv + "[string.char(" +
    angka([108, 111, 97, 100]) +
    ")] end;" +
    vFn + "=" + vFn + " or load;" +
    "loadstring=loadstring or " + vFn;

  const blokRun =
    "if not " + vFn + " then return 0 end;" +
    vRun + "=" + vFn + "(" + vText + ");" +
    "if not " + vRun + " then return 0 end;" +
    vRet + "=table.pack(" + vRun +
    "((table.unpack or unpack)(" +
    vArgs + ",1," + vArgs + ".n)))";

  const parts = [];

  parts.push(xor.code);
  parts.push("local " + vArgs + "=table.pack(...)");
  parts.push(
    "local " + [
      vData, vHuruf, vIndex, vOut,
      vDataProxy1, vDataProxy2,
      vHurufProxy1, vHurufProxy2
    ].join(",")
  );
  parts.push(
    "local " + [
      vIndexProxy1, vIndexProxy2,
      vOutProxy1, vOutProxy2,
      vHurufClean, vClean, vPos, vText
    ].join(",")
  );
  parts.push(
    "local " + [vEnv, vFn, vGen, vRun, vRet].join(",")
  );
  parts.push(buatCFF(namaState, vXor, [
    blokInit,
    blokJunkExe.join(";"),
    blokDecode,
    blokEnv,
    blokRun
  ]));
  parts.push(
    "if " + vRet + " then return " +
    "(table.unpack or unpack)(" +
    vRet + ",1," + vRet + ".n) end"
  );
  parts.push("return nil");

  const code = ubahNumberHex(parts.join(";") + ";");

  if (!testObfV1(src, enc, code)) {
    throw new Error("test obf gagal");
  }

  return code;
}

function hashTeks(s) {
  let h = 5381;

  for (let i = 0; i < s.length; i++) {
    h = (h * 33 + s.charCodeAt(i)) % 4294967296;
  }

  return h;
}

function randomSeed() {
  if (typeof crypto !== "undefined" &&
      crypto.getRandomValues) {
    const a = new Uint32Array(1);

    crypto.getRandomValues(a);
    return a[0];
  }

  return Math.floor(Math.random() * 4294967296);
}

function keyDariSeed(seed) {
  const key = [];
  let state = seed;

  for (let i = 0; i < 32; i++) {
    state = (state * 1664525 + 1013904223) % 4294967296;
    key.push(Math.floor(state / 16777216) % 256);
  }

  return key;
}

function encryptVM(bytes, key) {
  const enc = [];
  let state = (key[0] * 37 + key[1]) % 256;

  for (let i = 0; i < bytes.length; i++) {
    const pos = i + 1;
    const k = key[i % 32];
    const c = (bytes[i] + k + pos * 17 + state) % 256;

    enc.push(c);
    state = (state * 33 + c + k) % 256;
  }

  return enc;
}

function decryptVM(enc, key) {
  const hasil = [];
  let state = (key[0] * 37 + key[1]) % 256;

  for (let i = 0; i < enc.length; i++) {
    const pos = i + 1;
    const k = key[i % 32];
    const c = enc[i];
    const p = (c - k - pos * 17 - state) % 256;

    hasil.push((p + 256) % 256);
    state = (state * 33 + c + k) % 256;
  }

  return hasil;
}

function buatVM(src) {
  const bytes = Array.from(new TextEncoder().encode(src));
  const seed = randomSeed();
  const key = keyDariSeed(seed);
  const enc = encryptVM(bytes, key);
  const testBytes = decryptVM(enc, key);

  if (testBytes.join(",") !== bytes.join(",")) {
    throw new Error("test vm gagal");
  }

  let checksum = 5381;

  for (const byte of bytes) {
    checksum = (checksum * 33 + byte) % 4294967296;
  }

  const chunks = [];

  for (let i = 0; i < enc.length; i += 24) {
    chunks.push(enc.slice(i, i + 24));
  }

  const namaOpcode = [
    "init", "decrypt", "concat", "check",
    "load", "call", "return", "fake", "fail"
  ];
  const poolOpcode = [];

  for (let i = 11; i <= 240; i++) {
    poolOpcode.push(i);
  }

  for (let i = poolOpcode.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = poolOpcode[i];

    poolOpcode[i] = poolOpcode[j];
    poolOpcode[j] = tmp;
  }

  const opcode = {};

  namaOpcode.forEach(function (nama, i) {
    opcode[nama] = poolOpcode[i];
  });

  const logical = [];

  logical.push({ op: opcode.init, a: 5381, b: 0 });

  chunks.forEach(function (chunk, i) {
    logical.push({
      op: opcode.decrypt,
      a: i + 1,
      b: 5
    });
    logical.push({
      op: opcode.concat,
      a: 1,
      b: 5
    });

    if ((i + 1) % 3 === 0) {
      logical.push({
        op: opcode.fake,
        a: acak(10, 999),
        b: 9
      });
    }
  });

  const posCheck = logical.length;

  logical.push({ op: opcode.check, a: checksum, b: 0 });
  logical.push({ op: opcode.load, a: 3, b: 1 });
  logical.push({ op: opcode.call, a: 4, b: 3 });
  logical.push({ op: opcode.return, a: 4, b: 0 });

  const posFail = logical.length;

  logical.push({ op: opcode.fail, a: 0, b: 0 });

  const physical = logical.map(function (x, i) {
    return i;
  });

  for (let i = physical.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = physical[i];

    physical[i] = physical[j];
    physical[j] = tmp;
  }

  const posOf = [];

  physical.forEach(function (logicalPos, physicalPos) {
    posOf[logicalPos] = physicalPos + 1;
  });

  logical[posCheck].b = posOf[posFail];

  const opArray = [];
  const aArray = [];
  const bArray = [];
  const nArray = [];

  physical.forEach(function (logicalPos) {
    const ins = logical[logicalPos];

    opArray.push(ins.op);
    aArray.push(ins.a);
    bArray.push(ins.b);

    if (ins.op === opcode.return ||
        ins.op === opcode.fail) {
      nArray.push(0);
    } else {
      nArray.push(posOf[logicalPos + 1]);
    }
  });

  const kunciOp = acak(0x100, 0xffff);
  const kunciA = acak(0x100, 0xffff);
  const kunciB = acak(0x100, 0xffff);
  const kunciN = acak(0x100, 0xffff);
  const kunciChunk = acak(0x10, 0xff);

  function encArray(list, kunci) {
    return list.map(function (n) {
      return (n ^ kunci) >>> 0;
    });
  }

  const opEnc = encArray(opArray, kunciOp);
  const aEnc = encArray(aArray, kunciA);
  const bEnc = encArray(bArray, kunciB);
  const nEnc = encArray(nArray, kunciN);
  const chunkEnc = chunks.map(function (chunk) {
    return chunk.map(function (byte) {
      return byte ^ kunciChunk;
    });
  });

  const domainHash = hashTeks(domainWeb);
  const target = (seed - domainHash + 4294967296) %
    4294967296;
  const share1 = acak(0, 65535);
  const share2 = acak(0, 65535);
  const combined = share1 * 65536 + share2;
  const share3 = (combined ^ target) >>> 0;

  const namaState = {
    n: 0,
    pakai: new Set()
  };
  const xor = buatXor(namaState);
  const vXor = xor.nama;
  const vR      = namaBaru(namaState);
  const vOp     = namaBaru(namaState);
  const vA      = namaBaru(namaState);
  const vB      = namaBaru(namaState);
  const vN      = namaBaru(namaState);
  const vChunk  = namaBaru(namaState);
  const vKey    = namaBaru(namaState);
  const vDomain = namaBaru(namaState);
  const vHash   = namaBaru(namaState);
  const vSeed   = namaBaru(namaState);
  const vState  = namaBaru(namaState);
  const vStream = namaBaru(namaState);
  const vPc     = namaBaru(namaState);
  const vI      = namaBaru(namaState);
  const vJ      = namaBaru(namaState);
  const vArgs   = namaBaru(namaState);
  const vRet    = namaBaru(namaState);

  const chunkText = chunkEnc.map(function (chunk) {
    return "{" + chunk.join(",") + "}";
  }).join(",");

  const blokInit = [
    vR + "={}",
    vOp + "={" + opEnc.join(",") + "}",
    vA + "={" + aEnc.join(",") + "}",
    vB + "={" + bEnc.join(",") + "}",
    vN + "={" + nEnc.join(",") + "}",
    vChunk + "={" + chunkText + "}",
    "for " + vI + "=1,#" + vOp + " do " +
      vOp + "[" + vI + "]=" + vXor + "(" +
      vOp + "[" + vI + "]," + kunciOp + ");" +
      vA + "[" + vI + "]=" + vXor + "(" +
      vA + "[" + vI + "]," + kunciA + ");" +
      vB + "[" + vI + "]=" + vXor + "(" +
      vB + "[" + vI + "]," + kunciB + ");" +
      vN + "[" + vI + "]=" + vXor + "(" +
      vN + "[" + vI + "]," + kunciN + ") end",
    "for " + vI + "=1,#" + vChunk + " do " +
      "for " + vJ + "=1,#" + vChunk + "[" + vI +
      "] do " + vChunk + "[" + vI + "][" + vJ +
      "]=" + vXor + "(" + vChunk + "[" + vI +
      "][" + vJ + "]," + kunciChunk + ") end end",
    vKey + "={}",
    vDomain + "=" + luaLong(domainWeb),
    vHash + "=5381",
    "for " + vI + "=1,#" + vDomain + " do " +
      vHash + "=(" + vHash + "*33+string.byte(" +
      vDomain + "," + vI + "))%4294967296 end",
    vSeed + "=" + vXor + "(" +
      share1 + "*65536+" + share2 + "," + share3 + ")",
    vSeed + "=(" + vSeed + "+" + vHash +
      ")%4294967296",
    vState + "=" + vSeed,
    "for " + vI + "=1,32 do " +
      vState + "=(" + vState +
      "*1664525+1013904223)%4294967296;" +
      vKey + "[" + vI + "]=math.floor(" +
      vState + "/16777216)%256 end",
    vStream + "=(" +
      vKey + "[1]*37+" + vKey + "[2])%256"
  ].join(";");

  const blokCheck =
    "if type(string.char)~=[[function]] then " +
    "return 0 end;" +
    "if type(table.concat)~=[[function]] then " +
    "return 0 end;" +
    "if not (loadstring or load) then return 0 end;" +
    vPc + "=" + posOf[0];

  const vKode = namaBaru(namaState);
  const vIsi  = namaBaru(namaState);
  const vOut  = namaBaru(namaState);
  const vBase = namaBaru(namaState);
  const vPos  = namaBaru(namaState);
  const vK    = namaBaru(namaState);
  const vC    = namaBaru(namaState);
  const vByte = namaBaru(namaState);

  const blokPc =
    "while " + vPc + "~=0 do " +
    "local " + vKode + "=" + vOp + "[" + vPc + "];" +
    "if " + vKode + "==" + opcode.init + " then " +
    vR + "[2]=" + vA + "[" + vPc + "];" +
    vR + "[1]=[[]];" +
    vPc + "=" + vN + "[" + vPc + "] " +
    "elseif " + vKode + "==" + opcode.decrypt +
    " then " +
    "local " + vIsi + "=" + vChunk + "[" +
    vA + "[" + vPc + "]];" +
    "local " + vOut + "={};" +
    "local " + vBase + "=(" +
    vA + "[" + vPc + "]-1)*24;" +
    "for " + vI + "=1,#" + vIsi + " do " +
    "local " + vPos + "=" + vBase + "+" + vI + ";" +
    "local " + vK + "=" + vKey + "[(" +
    vPos + "-1)%32+1];" +
    "local " + vC + "=" + vIsi + "[" + vI + "];" +
    "local " + vByte + "=(" +
    vC + "-" + vK + "-" + vPos + "*17-" +
    vStream + ")%256;" +
    vStream + "=(" + vStream + "*33+" +
    vC + "+" + vK + ")%256;" +
    vR + "[2]=(" + vR + "[2]*33+" +
    vByte + ")%4294967296;" +
    vOut + "[#" + vOut + "+1]=string.char(" +
    vByte + ") end;" +
    vR + "[" + vB + "[" + vPc + "]]=" +
    "table.concat(" + vOut + ");" +
    vPc + "=" + vN + "[" + vPc + "] " +
    "elseif " + vKode + "==" + opcode.concat +
    " then " +
    vR + "[" + vA + "[" + vPc + "]]=" +
    vR + "[" + vA + "[" + vPc + "]].." +
    vR + "[" + vB + "[" + vPc + "]];" +
    vPc + "=" + vN + "[" + vPc + "] " +
    "elseif " + vKode + "==" + opcode.fake +
    " then " +
    vR + "[9]=(" + vR + "[9] or 0)+" +
    vA + "[" + vPc + "];" +
    vPc + "=" + vN + "[" + vPc + "] " +
    "elseif " + vKode + "==" + opcode.check +
    " then " +
    "if " + vR + "[2]~=" + vA + "[" + vPc +
    "] then " +
    vPc + "=" + vB + "[" + vPc + "] " +
    "else " + vPc + "=" + vN + "[" + vPc +
    "] end " +
    "elseif " + vKode + "==" + opcode.load +
    " then " +
    vR + "[" + vA + "[" + vPc + "]]=" +
    "(loadstring or load)(" +
    vR + "[" + vB + "[" + vPc + "]]);" +
    "if not " + vR + "[" + vA + "[" + vPc +
    "]] then return 0 end;" +
    vPc + "=" + vN + "[" + vPc + "] " +
    "elseif " + vKode + "==" + opcode.call +
    " then " +
    vR + "[" + vA + "[" + vPc + "]]=" +
    "table.pack(" + vR + "[" + vB + "[" + vPc +
    "]]((table.unpack or unpack)(" +
    vArgs + ",1," + vArgs + ".n)));" +
    vPc + "=" + vN + "[" + vPc + "] " +
    "elseif " + vKode + "==" + opcode.return +
    " then " +
    vRet + "=" + vR + "[" + vA + "[" + vPc + "]];" +
    vPc + "=0 " +
    "elseif " + vKode + "==" + opcode.fail +
    " then " + vPc + "=0 " +
    "else " + vPc + "=0 end end";

  const parts = [];

  parts.push(xor.code);
  parts.push("local " + vArgs + "=table.pack(...)");
  parts.push(
    "local " + [
      vR, vOp, vA, vB, vN, vChunk, vKey, vDomain
    ].join(",")
  );
  parts.push(
    "local " + [
      vHash, vSeed, vState, vStream,
      vPc, vI, vJ, vRet
    ].join(",")
  );
  parts.push(buatCFF(namaState, vXor, [
    blokInit,
    blokCheck,
    blokPc
  ]));
  parts.push(
    "if " + vRet + " then return " +
    "(table.unpack or unpack)(" +
    vRet + ",1," + vRet + ".n) end"
  );
  parts.push("return nil");

  return ubahNumberHex(parts.join(";") + ";");
}

function buatLoaderVM(buildId) {
  const namaState = {
    n: 0,
    pakai: new Set()
  };
  const xor = buatXor(namaState);
  const vXor   = xor.nama;
  const vUrl   = namaBaru(namaState);
  const vRes   = namaBaru(namaState);
  const vOk    = namaBaru(namaState);
  const vData  = namaBaru(namaState);
  const vSeed  = namaBaru(namaState);
  const vSplit = namaBaru(namaState);
  const vKey   = namaBaru(namaState);
  const vState = namaBaru(namaState);
  const vI     = namaBaru(namaState);
  const vStream = namaBaru(namaState);
  const vOut   = namaBaru(namaState);
  const vPos   = namaBaru(namaState);
  const vByte  = namaBaru(namaState);
  const vK     = namaBaru(namaState);
  const vChar  = namaBaru(namaState);
  const vFn    = namaBaru(namaState);
  const vArgs  = namaBaru(namaState);
  const vRet   = namaBaru(namaState);

  const url = "https://" + domainWeb +
    "/api/session?id=" + buildId;

  const blokFetch = [
    vUrl + "=" + luaLong(url),
    vRes + "=nil",
    "if game and game.HttpGet then " +
      "local " + vOk + "," + vData +
      "=pcall(function() return game:HttpGet(" +
      vUrl + ") end);" +
      "if " + vOk + " then " +
      vRes + "=" + vData + " end end",
    "if not " + vRes + " and request then " +
      "local " + vOk + "," + vData +
      "=pcall(function() return request({Url=" +
      vUrl + ",Method=[[GET]]}) end);" +
      "if " + vOk + " and " + vData + " then " +
      vRes + "=" + vData + ".Body or " +
      vData + ".body end end",
    "if not " + vRes + " and HttpGet then " +
      "local " + vOk + "," + vData +
      "=pcall(function() return HttpGet(" +
      vUrl + ") end);" +
      "if " + vOk + " then " +
      vRes + "=" + vData + " end end",
    "if not " + vRes + " then return 0 end"
  ].join(";");

  const blokDecrypt = [
    vSeed + "=tonumber(string.match(" +
      vRes + ",[[^%d+]]))",
    vSplit + "=string.find(" +
      vRes + ",string.char(10),1,true)",
    "if not " + vSeed + " or not " + vSplit +
      " then return 0 end",
    vKey + "={}",
    vState + "=" + vSeed,
    "for " + vI + "=1,32 do " +
      vState + "=(" + vState +
      "*1664525+1013904223)%4294967296;" +
      vKey + "[" + vI + "]=math.floor(" +
      vState + "/16777216)%256 end",
    vStream + "=(" +
      vKey + "[1]*37+" + vKey + "[2])%256",
    vOut + "={}",
    vPos + "=0",
    "for " + vData + " in string.gmatch(" +
      "string.sub(" + vRes + "," + vSplit +
      "+1),[[%d+]]) do " +
      vPos + "=" + vPos + "+1;" +
      "local " + vByte + "=tonumber(" + vData + ");" +
      "local " + vK + "=" + vKey + "[(" +
      vPos + "-1)%32+1];" +
      "local " + vChar + "=(" +
      vByte + "-" + vK + "-" + vPos + "*17-" +
      vStream + ")%256;" +
      vStream + "=(" + vStream + "*33+" +
      vByte + "+" + vK + ")%256;" +
      vOut + "[#" + vOut + "+1]=string.char(" +
      vChar + ") end",
    vFn + "=(loadstring or load)(table.concat(" +
      vOut + "))",
    "if not " + vFn + " then return 0 end"
  ].join(";");

  const blokRun =
    vRet + "=table.pack(" + vFn +
    "((table.unpack or unpack)(" +
    vArgs + ",1," + vArgs + ".n)))";

  const parts = [];

  parts.push(xor.code);
  parts.push("local " + vArgs + "=table.pack(...)");
  parts.push(
    "local " + [
      vUrl, vRes, vSeed, vSplit,
      vKey, vState, vI, vStream
    ].join(",")
  );
  parts.push(
    "local " + [vOut, vPos, vFn, vRet].join(",")
  );
  parts.push(buatCFF(namaState, vXor, [
    blokFetch,
    blokDecrypt,
    blokRun
  ]));
  parts.push(
    "if " + vRet + " then return " +
    "(table.unpack or unpack)(" +
    vRet + ",1," + vRet + ".n) end"
  );
  parts.push("return nil");

  return ubahNumberHex(parts.join(";") + ";");
}

async function buatObfV2(src, pakaiJunk, exeOnly) {
  const vmCode = buatVM(src);
  const res = await fetch(
    "https://" + domainWeb + "/api/build",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ vm: vmCode })
    }
  );

  if (!res.ok) {
    let detail = "";

    try {
      const dataError = await res.json();

      detail = dataError.error || "";
    } catch {
      detail = "";
    }

    throw new Error(
      "server balas " + res.status +
      (detail ? ", " + detail.slice(0, 80) : "")
    );
  }

  const data = await res.json();

  if (!data.id) {
    throw new Error("build id ga ada");
  }

  const loader = buatLoaderVM(data.id);

  return buatObfV1(loader, pakaiJunk, exeOnly);
}

function setStatus(t) {
  statusEl.textContent = t;
}

function pilihTab(nama) {
  const inputAktif = nama === "input";

  tabInput.classList.toggle("active", inputAktif);
  tabOutput.classList.toggle("active", !inputAktif);
  tabInput.setAttribute(
    "aria-selected",
    inputAktif ? "true" : "false"
  );
  tabOutput.setAttribute(
    "aria-selected",
    inputAktif ? "false" : "true"
  );
  panelInput.hidden = !inputAktif;
  panelOutput.hidden = inputAktif;
}

function salinManual() {
  output.select();

  if (document.execCommand("copy")) {
    setStatus("udah ke copy");
  } else {
    setStatus("output nya udah ke-select, copy manual ya");
  }
}

function copyOutput() {
  if (!output.value) {
    setStatus("output nya masih kosong");
    return;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(output.value)
      .then(function () {
        setStatus("udah ke copy");
      })
      .catch(salinManual);
  } else {
    salinManual();
  }
}

function tutupVersion() {
  versionMenu.hidden = true;
  versionDropdown.classList.remove("open");
  versionBtn.setAttribute("aria-expanded", "false");
}

function toggleVersion() {
  if (versionMenu.hidden) {
    versionMenu.hidden = false;
    versionDropdown.classList.add("open");
    versionBtn.setAttribute("aria-expanded", "true");
  } else {
    tutupVersion();
  }
}

function pilihVersion(item) {
  version = item.dataset.version;
  versionValue.textContent = version;

  versionItems.forEach(function (x) {
    const aktif = x === item;

    x.classList.toggle("selected", aktif);
    x.setAttribute(
      "aria-selected",
      aktif ? "true" : "false"
    );

    const tick = x.querySelector(".tick");

    if (tick) {
      tick.textContent = aktif ? "✓" : "";
    }
  });

  tutupVersion();

  if (version === "v2") {
    setStatus(
      "version nya v2, VM nya di server, " +
      "key nya sekali pakai"
    );
  } else {
    setStatus("version nya " + version);
  }
}

document.getElementById("buat").addEventListener(
  "click",
  async function () {
    if (!input.value.trim()) {
      output.value = "";
      pilihTab("input");
      setStatus("input nya masih kosong, taro code dulu");
      return;
    }

    let code = "";

    try {
      if (version === "v1") {
        code = buatObfV1(
          input.value,
          junk.checked,
          exe.checked
        );
      } else if (version === "v2") {
        code = await buatObfV2(
          input.value,
          junk.checked,
          exe.checked
        );
      }
    } catch (e) {
      output.value = "";
      pilihTab("input");

      if (version === "v2") {
        setStatus(
          "server key nya ga bisa dihubungi, " +
          e.message + ", output ga di taro"
        );
      } else {
        setStatus("test obf nya gagal, output ga di taro");
      }

      return;
    }

    if (!code) {
      setStatus("version nya belum ada");
      return;
    }

    output.value = code;
    pilihTab("output");

    if (version === "v2") {
      setStatus(
        "udah jadi, key nya sekali pakai, klik Copy"
      );
    } else {
      setStatus("udah jadi, test nya lolos, klik Copy");
    }
  }
);

copyBtn.addEventListener("click", copyOutput);

document.getElementById("hapus").addEventListener(
  "click",
  function () {
    input.value  = "";
    output.value = "";
    pilihTab("input");
    setStatus("udah di hapus semua");
    input.focus();
  }
);

tabInput.addEventListener("click", function () {
  pilihTab("input");
});

tabOutput.addEventListener("click", function () {
  pilihTab("output");
});

versionBtn.addEventListener("click", toggleVersion);

versionItems.forEach(function (item) {
  item.addEventListener("click", function () {
    pilihVersion(item);
  });
});

document.addEventListener("click", function (event) {
  if (!versionDropdown.contains(event.target)) {
    tutupVersion();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    tutupVersion();
  }
});
