const input           = document.getElementById("input");
const output          = document.getElementById("output");
const statusEl        = document.getElementById("status");
const junk            = document.getElementById("junk");
const exe             = document.getElementById("exe");
const exeRow          = document.getElementById("exeRow");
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

let version = "v3";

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


function kodeWarn(system) {
  return "if warn then warn(" +
    luaLong("[LuauShield] bug " + system) +
    ") end";
}

function kodeWarnErr(system, vErr) {
  return "if warn then warn(" +
    luaLong("[LuauShield] bug " + system + " ") +
    "..tostring(" + vErr + ")) end";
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

function buatCFF(namaState, vXor, blokList, skala) {
  const vState   = namaBaru(namaState);
  const vHandler = namaBaru(namaState);
  const vFn      = namaBaru(namaState);
  const vJunk    = namaBaru(namaState);
  const pakaiId  = new Set();

  function idBaru() {
    let id = acak(0x10000, 0xfffff);

    while (pakaiId.has(id)) {
      id = acak(0x10000, 0xfffff);
    }

    pakaiId.add(id);
    return id;
  }

  function kodeJunkCFF() {
    const vTmp = namaBaru(namaState);
    const vI   = namaBaru(namaState);

    return "local " + vTmp + "=string.reverse(" +
      luaLong(teksAcak(18)) + ");" +
      vJunk + "=(" + vJunk + "*33+#" + vTmp +
      ")%997;" +
      "for " + vI + "=1,24 do " +
      vJunk + "=(" + vJunk + "*33+" + vI +
      "+string.byte(" + vTmp + ",(" + vI +
      "-1)%#" + vTmp + "+1))%997 end;" +
      "if (" + vJunk + "*" + vJunk + "+" + vJunk +
      ")%2~=0 then " + vJunk + "=" + vJunk +
      "+1 end";
  }

  const sequence = [];

  blokList.forEach(function (blok, i) {
    sequence.push(blok);

    if (i + 1 < blokList.length && (i + 1) % 2 === 0) {
      sequence.push(kodeJunkCFF());
    }
  });

  const ids = sequence.map(function () {
    return idBaru();
  });
  const fakeCount = 5 + Math.min(
    7,
    Math.floor(blokList.length / 2) +
      Math.floor((skala || 0) / 1024)
  );
  const idFake = [];

  for (let i = 0; i < fakeCount; i++) {
    idFake.push(idBaru());
  }

  const entries = [];

  sequence.forEach(function (blok, i) {
    entries.push({
      id: ids[i],
      code: blok,
      next: i + 1 < ids.length ? ids[i + 1] : 0
    });
  });

  idFake.forEach(function (id, i) {
    entries.push({
      id: id,
      code: kodeJunkCFF(),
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
    "if not " + vFn + " then " +
    kodeWarn("cff handler") + ";break end;" +
    vState + "=" + vFn + "() or 0 end";
}

function buatCFFOri(namaState, vXor, blokList, skala) {
  const vState  = namaBaru(namaState);
  const vJunk   = namaBaru(namaState);
  const pakaiId = new Set();

  function idBaru() {
    let id = acak(0x10000, 0xfffff);

    while (pakaiId.has(id)) {
      id = acak(0x10000, 0xfffff);
    }

    pakaiId.add(id);
    return id;
  }

  function transisi(id) {
    if (!id) {
      return "0";
    }

    const tambah = acak(1000, 9999);
    const kali = acak(3, 17);

    return "((" + xorAngka(vXor, id) + "+" +
      tambah + ")*" + kali + "-" +
      (tambah * kali) + ")/" + kali;
  }

  function kodeJunkOri() {
    const nilai = [];
    const vTmp = namaBaru(namaState);
    const vSum = namaBaru(namaState);
    const vI   = namaBaru(namaState);

    for (let i = 0; i < 14; i++) {
      nilai.push(acak(10, 999));
    }

    return "local " + vTmp + "={" +
      nilai.join(",") + "};" +
      "local " + vSum + "=0;" +
      "table.sort(" + vTmp + ");" +
      "for " + vI + "=1,#" + vTmp + " do " +
      vSum + "=(" + vSum + "+" + vTmp + "[" +
      vI + "]*" + vI + ")%997 end;" +
      vJunk + "=(" + vJunk + "+" + vSum +
      ")%997;" +
      "if " + vSum + "==12345 then " +
      vJunk + "=0 end";
  }

  const sequence = [];
  const peta = [];

  blokList.forEach(function (item, i) {
    peta[i] = sequence.length;
    sequence.push({
      code: typeof item === "string" ? item : item.code,
      ulang: typeof item === "string" ? null : item.ulang
    });

    if (i + 1 < blokList.length && (i + 1) % 2 === 0) {
      sequence.push({
        code: kodeJunkOri(),
        ulang: null
      });
    }
  });

  const ids = sequence.map(function () {
    return idBaru();
  });
  const fakeCount = 4 + Math.min(
    8,
    blokList.length + Math.floor((skala || 0) / 1024)
  );
  const idFake = [];

  for (let i = 0; i < fakeCount; i++) {
    idFake.push(idBaru());
  }

  const entries = [];

  sequence.forEach(function (item, i) {
    const nextId = i + 1 < ids.length ? ids[i + 1] : 0;
    let next = transisi(nextId);

    if (item.ulang) {
      next = "(" + item.ulang.kondisi + " and " +
        transisi(ids[peta[item.ulang.ke]]) +
        " or " + next + ")";
    }

    entries.push({
      id: ids[i],
      code: item.code,
      next: next
    });
  });

  idFake.forEach(function (id, i) {
    entries.push({
      id: id,
      code: kodeJunkOri(),
      next: transisi(
        idFake[(i + 1) % idFake.length]
      )
    });
  });

  for (let i = entries.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = entries[i];

    entries[i] = entries[j];
    entries[j] = tmp;
  }

  const cabang = entries.map(function (entry, i) {
    const awal = i === 0 ? "if " : "elseif ";

    return awal + vState + "==" + entry.id +
      " then " +
      "if (" + vJunk + "*" + vJunk + "+" +
      vJunk + ")%2==1 then " +
      vJunk + "=" + vJunk + "+1 end;" +
      entry.code + ";" +
      vState + "=" + entry.next + " ";
  }).join("");

  return "local " + vJunk + "=" +
    xorAngka(vXor, acak(10, 999)) + ";" +
    "local " + vState + "=" + transisi(ids[0]) +
    ";" +
    "while " + vState + "~=0 do " + cabang +
    "else " + kodeWarn("cff ori state") + ";" +
    vState + "=0 end end";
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

function buatJunkFuse(namaState, vXor, jumlah, skala) {
  const total = jumlah || 15;
  const putaran = 12 + Math.min(
    52, Math.floor((skala || 0) / 16)
  );
  const parts = [];

  for (let i = 0; i < total; i++) {
    parts.push(buatSatuJunk(i % 15));
  }

  return parts;

  function buatSatuJunk(jenis) {
    if (jenis === 0) {
      const opcode = [];
      const handler = [];
      const vOp  = namaBaru(namaState);
      const vH   = namaBaru(namaState);
      const vPc  = namaBaru(namaState);
      const vAcc = namaBaru(namaState);
      const vX   = namaBaru(namaState);
      const kunci = acak(0x40, 0xff);

      for (let i = 0; i < putaran + 6; i++) {
        opcode.push((acak(1, 4) ^ kunci));
      }

      for (let i = 0; i < 4; i++) {
        handler.push(
          "function(" + vX + ") return ((" + vX +
          "+" + acak(3, 97) + ")*" + acak(3, 17) +
          "-" + acak(1, 89) + ")%997 end"
        );
      }

      return "do local " + vOp + "={" +
        opcode.join(",") + "};" +
        "local " + vH + "={" + handler.join(",") +
        "};" +
        "local " + vPc + "=1;" +
        "local " + vAcc + "=" +
        xorAngka(vXor, acak(10, 999)) + ";" +
        "while " + vPc + "<=#" + vOp + " do " +
        vAcc + "=" + vH + "[" + vXor + "(" + vOp +
        "[" + vPc + "]," + kunci + ")](" +
        vAcc + ");" +
        vPc + "=" + vPc + "+1 end;" +
        "if " + vAcc + "==12345 then " +
        vAcc + "=" + vAcc + "+1 end end";
    }

    if (jenis === 1) {
      const vSeed   = namaBaru(namaState);
      const vOpaque = namaBaru(namaState);
      const vEnv    = namaBaru(namaState);
      const vCheck  = namaBaru(namaState);

      return "do local " + vSeed + "=" +
        acak(100, 9999) + ";" +
        "local " + vOpaque + "=(" + vSeed + "*" +
        vSeed + "+" + vSeed + ")%2;" +
        "local " + vEnv + "=getfenv and getfenv();" +
        "local " + vCheck + "=0;" +
        "if " + vEnv + " then " +
        vCheck + "=" + vCheck + "+1 end;" +
        "if type(string.find)==[[function]] then " +
        vCheck + "=" + vCheck + "+2 end;" +
        "if type(table.concat)==[[function]] then " +
        vCheck + "=" + vCheck + "+4 end;" +
        "if type(math.floor)==[[function]] then " +
        vCheck + "=" + vCheck + "+8 end;" +
        "if type(coroutine.create)==[[function]] " +
        "then " + vCheck + "=" + vCheck + "+16 end;" +
        "if " + vOpaque + "~=0 then " +
        vCheck + "=" + vCheck + "+999 end;" +
        "if " + vCheck + "==999 then " +
        vCheck + "=0 end end";
    }

    if (jenis === 2) {
      const vState = namaBaru(namaState);
      const vAcc   = namaBaru(namaState);
      const id1 = acak(0x100, 0x1ff);
      const id2 = acak(0x200, 0x2ff);
      const id3 = acak(0x300, 0x3ff);
      const idFake = acak(0x900, 0x9ff);

      return "do local " + vState + "=" +
        xorAngka(vXor, id1) + ";" +
        "local " + vAcc + "=0;" +
        "while " + vState + "~=0 do " +
        "if " + vState + "==" +
        xorAngka(vXor, id2) + " then " +
        vAcc + "=(" + vAcc + "*3+7)%997;" +
        vState + "=" + xorAngka(vXor, id3) + " " +
        "elseif " + vState + "==" +
        xorAngka(vXor, id1) + " then " +
        vAcc + "=" + vAcc + "+" + acak(10, 999) +
        ";" +
        vState + "=" + xorAngka(vXor, id2) + " " +
        "elseif " + vState + "==" +
        xorAngka(vXor, idFake) + " then " +
        vAcc + "=" + vAcc + "+999;" +
        vState + "=0 " +
        "elseif " + vState + "==" +
        xorAngka(vXor, id3) + " then " +
        vAcc + "=(" + vAcc + "+" + vAcc +
        ")%997;" +
        vState + "=0 end end;" +
        "if " + vAcc + "<0 then " + vAcc +
        "=0 end end";
    }

    if (jenis === 3) {
      const konstanta = [];
      const kodeHuruf = [];
      const vConst = namaBaru(namaState);
      const vSum   = namaBaru(namaState);
      const vI     = namaBaru(namaState);
      const vTxt   = namaBaru(namaState);

      for (let i = 0; i < 12; i++) {
        konstanta.push(acak(10, 999));
      }

      for (let i = 0; i < 16; i++) {
        kodeHuruf.push(acak(97, 122));
      }

      return "do local " + vConst + "={" +
        konstanta.join(",") + "," +
        luaLong(teksAcak(16)) + ",true,false};" +
        "local " + vSum + "=0;" +
        "for " + vI + "=1,#" + vConst + " do " +
        "if type(" + vConst + "[" + vI +
        "])==[[number]] then " +
        vSum + "=" + vSum + "+" + vConst +
        "[" + vI + "] end end;" +
        "local " + vTxt + "=string.char(" +
        angka(kodeHuruf) + ");" +
        "if type(" + vTxt + ")==[[string]] then " +
        vSum + "=" + vSum + "+#" + vTxt + " end;" +
        "if " + vSum + "==123456 then " +
        vSum + "=" + vSum + "+1 end end";
    }

    if (jenis === 4) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vC = namaBaru(namaState);
      const vI = namaBaru(namaState);
      const vE = namaBaru(namaState);

      return "do local " + vA + "=" +
        luaLong(teksAcak(32)) + ";" +
        "local " + vB + "=string.reverse(" +
        vA + ");" +
        "local " + vC + "=0;" +
        "for " + vI + "=1,#" + vB + " do " +
        vC + "=(" + vC + "*33+string.byte(" +
        vB + "," + vI + "))%997 end;" +
        "local " + vE + "=string.sub(" + vB +
        ",2,9);" +
        "if string.find(" + vA + "," + vE +
        ",1,true) then " + vC + "=" + vC +
        "+1 end;" +
        "if " + vC + "==12345 then " + vC +
        "=0 end end";
    }

    if (jenis === 5) {
      const nilai = [];
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vI = namaBaru(namaState);

      for (let i = 0; i < 16; i++) {
        nilai.push(acak(10, 999));
      }

      return "do local " + vA + "={" +
        nilai.join(",") + "};" +
        "local " + vB + "=0;" +
        "table.sort(" + vA + ");" +
        "for " + vI + "=1,#" + vA + " do " +
        vB + "=(" + vB + "+" + vA + "[" + vI +
        "]*" + vI + ")%997 end;" +
        "table.insert(" + vA + "," + vB + ");" +
        "table.remove(" + vA + ",1);" +
        "if #" + vA + "==0 then " + vB +
        "=0 end end";
    }

    if (jenis === 6) {
      const vA = namaBaru(namaState);
      const vI = namaBaru(namaState);

      return "do local " + vA + "=" +
        xorAngka(vXor, acak(10, 999)) + ";" +
        "for " + vI + "=1," + putaran + " do " +
        vA + "=(" + vA +
        "+math.floor(math.abs(math.sin(" + vI +
        ")*100)+math.abs(math.cos(" + vI +
        "*2)*100)))%997 end;" +
        "if " + vA + "<0 then " + vA +
        "=0 end end";
    }

    if (jenis === 7) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vC = namaBaru(namaState);
      const vD = namaBaru(namaState);
      const vE = namaBaru(namaState);
      const vF = namaBaru(namaState);
      const vG = namaBaru(namaState);

      return "do local " + vA +
        "=coroutine.create(function(" + vB + ") " +
        "local " + vC + "=" + vB + "+" +
        acak(10, 999) + ";" +
        "coroutine.yield(" + vC + ");" +
        "return " + vC + "*2 end);" +
        "local " + vD + "," + vE +
        "=coroutine.resume(" + vA + "," +
        acak(10, 999) + ");" +
        "local " + vF + "," + vG +
        "=coroutine.resume(" + vA + ");" +
        "if not " + vD + " or not " + vF +
        " then " + vE + "=0;" + vG + "=0 end end";
    }

    if (jenis === 8) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vI = namaBaru(namaState);

      return "do local " + vA + "=0;" +
        "if buffer and buffer.create then " +
        "local " + vB + "=buffer.create(16);" +
        "buffer.writeu8(" + vB + ",0,65);" +
        "buffer.writeu8(" + vB + ",1,66);" +
        vA + "=buffer.readu8(" + vB + ",0)+" +
        "buffer.readu8(" + vB + ",1) " +
        "else for " + vI + "=1," + putaran +
        " do " + vA + "=(" + vA + "+" + vI +
        "*7)%997 end end;" +
        "if " + vA + "==9999 then " + vA +
        "=0 end end";
    }

    if (jenis === 9) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vC = namaBaru(namaState);
      const vI = namaBaru(namaState);

      return "do local " + vA + "=" +
        luaLong(teksAcak(24)) + ";" +
        "local " + vB + "=#" + vA + ";" +
        "if utf8 and utf8.len then " +
        vB + "=utf8.len(" + vA + ") or " + vB +
        " end;" +
        "local " + vC + "=0;" +
        "for " + vI + "=1," + vB + " do " +
        vC + "=(" + vC + "+" + vI +
        "*11)%997 end;" +
        "if " + vC + "==8888 then " + vC +
        "=0 end end";
    }

    if (jenis === 10) {
      const vA = namaBaru(namaState);
      const vI = namaBaru(namaState);

      return "do local " + vA + "=" +
        xorAngka(vXor, acak(100, 9999)) + ";" +
        "for " + vI + "=1," + putaran + " do " +
        vA + "=" + vXor + "(" + vA + "," + vI +
        "*37+" + acak(10, 999) + ")%997 end;" +
        "if " + vA + "==7777 then " + vA +
        "=0 end end";
    }

    if (jenis === 11) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vC = namaBaru(namaState);
      const vD = namaBaru(namaState);
      const vE = namaBaru(namaState);
      const vI = namaBaru(namaState);

      return "do local " + vA + "={" +
        acak(10, 999) + "," + acak(10, 999) +
        "," + acak(10, 999) + "," +
        acak(10, 999) + "};" +
        "local " + vB + "=" + vA + ";" +
        "local " + vC + "=" + vB + ";" +
        "local " + vD + "=" + vC + ";" +
        vC + "[1]=" + vD + "[1]+" +
        acak(10, 999) + ";" +
        "local " + vE + "=0;" +
        "for " + vI + "=1,#" + vD + " do " +
        vE + "=" + vE + "+" + vD + "[" + vI +
        "] end;" +
        "if " + vE + "==6666 then " + vE +
        "=0 end end";
    }

    if (jenis === 12) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vC = namaBaru(namaState);
      const vD = namaBaru(namaState);
      const vE = namaBaru(namaState);
      const vI = namaBaru(namaState);

      return "do local " + vA + "=function(" +
        vB + ") return function(" + vC +
        ") return (" + vB + "+" + vC +
        "*3)%997 end end;" +
        "local " + vD + "=" + vA + "(" +
        acak(10, 999) + ");" +
        "local " + vE + "=0;" +
        "for " + vI + "=1," + putaran + " do " +
        vE + "=" + vD + "(" + vE + "+" + vI +
        ") end;" +
        "if " + vE + "==5555 then " + vE +
        "=0 end end";
    }

    if (jenis === 13) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vC = namaBaru(namaState);
      const vD = namaBaru(namaState);

      return "do local " + vA +
        "=setmetatable({v=" + acak(10, 999) +
        "},{__index=function(" + vB + "," + vC +
        ") return #" + vC + "*7 end});" +
        "local " + vD + "=" + vA + ".v+" + vA +
        ".abc;" +
        "if " + vD + "==4444 then " + vD +
        "=0 end end";
    }

    const vA = namaBaru(namaState);
    const vB = namaBaru(namaState);
    const vI = namaBaru(namaState);

    return "do local " + vA + "=0;" +
      "local " + vB + "=0;" +
      "repeat " + vB + "=" + vB + "+1;" +
      "for " + vI + "=1,8 do " +
      vA + "=(" + vA + "+" + vB + "*" + vI +
      ")%997 end until " + vB + ">=8;" +
      "while " + vA + ">900 do " +
      vA + "=" + vA + "-100 end;" +
      "if " + vA + "==3333 then " + vA +
      "=0 end end";
  }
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

  const blokData = [
    vData + "=" + luaLong(enc),
    vHuruf + "=" + luaLong(usedAlphabet),
    vIndex + "={" + usedIndexEnc.join(",") + "}",
    "for " + vPos + "=1,#" + vIndex + " do " +
      vIndex + "[" + vPos + "]=" + vXor + "(" +
      vIndex + "[" + vPos + "]," + kunciIndex +
      ") end",
    vOut + "={}"
  ].join(";");

  const blokProxy = [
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

  const jumlahJunk = 15 + Math.min(
    15, Math.floor(bytes.length / 1024)
  );
  const grupJunk = [];

  if (pakaiJunk) {
    const vJunk = namaBaru(namaState);
    const junkList = buatJunkFuse(
      namaState, vXor, jumlahJunk, bytes.length
    );

    junkList[0] =
      "local " + vJunk + "=string.gsub(" +
      luaLong(teksAcak(48)) +
      "," + luaLong("[aeiou]") + ",[[]]);" +
      junkList[0];

    for (let i = 0; i < junkList.length; i += 3) {
      grupJunk.push(
        junkList.slice(i, i + 3).join(";")
      );
    }
  }

  let blokExe = vClean + "=" + vClean;

  if (exeOnly) {
    const vGame = namaBaru(namaState);
    const vSvc  = namaBaru(namaState);
    const vOk   = namaBaru(namaState);
    const vErr  = namaBaru(namaState);

    blokExe = [
      "local " + vGame + "=game",
      "if not " + vGame + " then " +
        kodeWarn("exe game ga ada") +
        ";return 0 end",
      "local " + vSvc + "=" + vGame +
        "[string.char(" +
        angka([
          71, 101, 116, 83, 101,
          114, 118, 105, 99, 101
        ]) + ")]",
      "if not " + vSvc + " then " +
        kodeWarn("exe service ga ada") +
        ";return 0 end",
      "local " + vOk + "," + vErr +
        "=pcall(" + vSvc + "," + vGame +
        ",string.char(" +
        angka([80, 108, 97, 121, 101, 114, 115]) +
        "))",
      "if not " + vOk + " then " +
        kodeWarnErr("exe service", vErr) +
        ";return 0 end"
    ].join(";");
  }

  const vAcc  = namaBaru(namaState);
  const vBits = namaBaru(namaState);
  const vA    = namaBaru(namaState);
  const vB    = namaBaru(namaState);
  const vVal  = namaBaru(namaState);
  const vLow  = namaBaru(namaState);

  const blokCleanInit =
    vClean + "=string.gsub(" + vDataProxy2 +
    ",[[']],[[]]);" +
    vAcc + "=0;" +
    vBits + "=0;" +
    vPos + "=1;" +
    vOutProxy2 + "={};" +
    vText + "=[[]]";

  const blokPair =
    "if " + vPos + "<=#" + vClean + " then " +
    "local " + vA + "=" + vIndexProxy2 +
    "[string.find(" +
    vHurufClean + ",string.sub(" +
    vClean + "," + vPos + "," + vPos +
    "),1,true)]-1;" +
    "if " + vPos + "+1<=#" + vClean + " then " +
    "local " + vB + "=" + vIndexProxy2 +
    "[string.find(" +
    vHurufClean + ",string.sub(" +
    vClean + "," + vPos + "+1," + vPos +
    "+1),1,true)]-1;" +
    "local " + vVal + "=" + vA + "+" + vB +
    "*91;" +
    "local " + vLow + "=" + vVal + "%8192;" +
    vAcc + "=" + vAcc + "+" + vVal +
    "*(2^" + vBits + ");" +
    "if " + vLow + ">88 then " +
    vBits + "=" + vBits + "+13 " +
    "else " + vBits + "=" + vBits + "+14 end;" +
    "while " + vBits + ">=8 do " +
    vOutProxy2 + "[#" + vOutProxy2 +
    "+1]=string.char(" + vAcc + "%256);" +
    vAcc + "=math.floor(" + vAcc + "/256);" +
    vBits + "=" + vBits + "-8 end " +
    "else " +
    vAcc + "=" + vAcc + "+" + vA +
    "*(2^" + vBits + ");" +
    vBits + "=" + vBits + "+7;" +
    "if " + vBits + ">=8 then " +
    vOutProxy2 + "[#" + vOutProxy2 +
    "+1]=string.char(" + vAcc + "%256) end " +
    "end;" +
    vPos + "=" + vPos + "+2 end";

  const blokReverse =
    vText + "=string.reverse(table.concat(" +
    vOutProxy2 + "));" +
    "if #" + vText + "==0 and #" + vClean +
    ">0 then " + vText + "=" + vText + " end";

  const blokTranslate = buatCFFOri(
    namaState,
    vXor,
    [
      blokCleanInit,
      {
        code: blokPair,
        ulang: {
          kondisi: vPos + "<=#" + vClean,
          ke: 1
        }
      },
      blokReverse
    ],
    bytes.length
  );

  const vGenEnv = namaBaru(namaState);
  const vErr    = namaBaru(namaState);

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

  const blokLoad =
    "if not " + vFn + " then " +
    kodeWarn("v1 loadstring ga ada") +
    ";return 0 end;" +
    vRun + "," + vErr + "=" + vFn +
    "(" + vText + ");" +
    "if not " + vRun + " then " +
    kodeWarnErr("v1 load", vErr) +
    ";return 0 end";

  const blokRun =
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
    "local " + [
      vEnv, vFn, vGen, vRun, vRet, vAcc, vBits, vErr
    ].join(",")
  );
  const blokList = [];
  const tengahJunk = Math.ceil(grupJunk.length / 2);

  grupJunk.slice(0, tengahJunk).forEach(
    function (grup) {
      blokList.push(grup);
    }
  );
  blokList.push(blokData);
  blokList.push(blokProxy);

  if (exeOnly) {
    blokList.push(blokExe);
  }

  blokList.push(blokTranslate);
  blokList.push(blokEnv);
  blokList.push(blokLoad);
  blokList.push(blokRun);

  grupJunk.slice(tengahJunk).forEach(
    function (grup) {
      blokList.push(grup);
    }
  );
  parts.push(buatCFF(
    namaState, vXor, blokList, bytes.length
  ));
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

  for (let i = 0; i < enc.length; i += 96) {
    chunks.push(enc.slice(i, i + 96));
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

    if ((i + 1) % 2 === 0) {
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

  const blokArray = [
    vR + "={}",
    vOp + "={" + opEnc.join(",") + "}",
    vA + "={" + aEnc.join(",") + "}",
    vB + "={" + bEnc.join(",") + "}",
    vN + "={" + nEnc.join(",") + "}",
    vChunk + "={" + chunkText + "}"
  ].join(";");

  const blokDecodeArray = [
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
      "][" + vJ + "]," + kunciChunk + ") end end"
  ].join(";");

  const blokSeed = [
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
    kodeWarn("vm string.char") +
    ";return 0 end;" +
    "if type(table.concat)~=[[function]] then " +
    kodeWarn("vm table.concat") +
    ";return 0 end;" +
    "if not (loadstring or load) then " +
    kodeWarn("vm loadstring ga ada") +
    ";return 0 end;" +
    vPc + "=" + posOf[0];

  const vKode = namaBaru(namaState);
  const vIsi  = namaBaru(namaState);
  const vOut  = namaBaru(namaState);
  const vBase = namaBaru(namaState);
  const vPos  = namaBaru(namaState);
  const vK    = namaBaru(namaState);
  const vC    = namaBaru(namaState);
  const vByte = namaBaru(namaState);

  const blokPcStep =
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
    vA + "[" + vPc + "]-1)*96;" +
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
    kodeWarn("vm checksum") + ";" +
    vPc + "=" + vB + "[" + vPc + "] " +
    "else " + vPc + "=" + vN + "[" + vPc +
    "] end " +
    "elseif " + vKode + "==" + opcode.load +
    " then " +
    vR + "[" + vA + "[" + vPc + "]]=" +
    "(loadstring or load)(" +
    vR + "[" + vB + "[" + vPc + "]]);" +
    "if not " + vR + "[" + vA + "[" + vPc +
    "]] then " + kodeWarn("vm load") +
    ";return 0 end;" +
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
    " then " + kodeWarn("vm fail") + ";" +
    vPc + "=0 " +
    "else " + kodeWarn("vm opcode") + ";" +
    vPc + "=0 end";

  const blokPcInit =
    "if not " + vR + "[1] then " +
    vR + "[1]=[[]] end;" +
    "if not " + vR + "[2] then " +
    vR + "[2]=5381 end";

  const blokPcFinish =
    vStream + "=(" + vStream + "*33+7)%256;" +
    "if " + vRet + " then " +
    vRet + "=" + vRet + " end";

  const blokTranslateVM = buatCFFOri(
    namaState,
    vXor,
    [
      blokPcInit,
      {
        code: blokPcStep,
        ulang: {
          kondisi: vPc + "~=0",
          ke: 1
        }
      },
      blokPcFinish
    ],
    bytes.length
  );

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
  const jumlahJunkVM = 15 + Math.min(
    15, Math.floor(bytes.length / 1024)
  );
  const junkListVM = buatJunkFuse(
    namaState, vXor, jumlahJunkVM, bytes.length
  );
  const grupJunkVM = [];

  for (let i = 0; i < junkListVM.length; i += 3) {
    grupJunkVM.push(
      junkListVM.slice(i, i + 3).join(";")
    );
  }

  const blokListVM = [];
  const tengahJunkVM = Math.ceil(
    grupJunkVM.length / 2
  );

  grupJunkVM.slice(0, tengahJunkVM).forEach(
    function (grup) {
      blokListVM.push(grup);
    }
  );
  blokListVM.push(blokArray);
  blokListVM.push(blokDecodeArray);
  blokListVM.push(blokSeed);
  blokListVM.push(blokCheck);
  blokListVM.push(blokTranslateVM);

  grupJunkVM.slice(tengahJunkVM).forEach(
    function (grup) {
      blokListVM.push(grup);
    }
  );
  parts.push(buatCFF(
    namaState, vXor, blokListVM, bytes.length
  ));
  parts.push(
    "if " + vRet + " then return " +
    "(table.unpack or unpack)(" +
    vRet + ",1," + vRet + ".n) end"
  );
  parts.push("return nil");

  return ubahNumberHex(parts.join(";") + ";");
}

function buatLoaderVM(buildId, fakeKey) {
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
  const vIter  = namaBaru(namaState);
  const vFn    = namaBaru(namaState);
  const vArgs  = namaBaru(namaState);
  const vRet   = namaBaru(namaState);

  const url = "https://" + domainWeb +
    "/api/session?id=" + buildId;

  const blokFetchGame = [
    vUrl + "=" + luaLong(url),
    vRes + "=nil",
    "if game and game.HttpGet then " +
      "local " + vOk + "," + vData +
      "=pcall(function() return game:HttpGet(" +
      vUrl + ") end);" +
      "if " + vOk + " then " +
      vRes + "=" + vData + " end end"
  ].join(";");

  const blokFetchRequest = [
    "if not " + vRes + " and request then " +
      "local " + vOk + "," + vData +
      "=pcall(function() return request({Url=" +
      vUrl + ",Method=[[GET]]}) end);" +
      "if " + vOk + " and " + vData + " then " +
      vRes + "=" + vData + ".Body or " +
      vData + ".body end end"
  ].join(";");

  const blokFetchHttp = [
    "if not " + vRes + " and HttpGet then " +
      "local " + vOk + "," + vData +
      "=pcall(function() return HttpGet(" +
      vUrl + ") end);" +
      "if " + vOk + " then " +
      vRes + "=" + vData + " end end",
    "if not " + vRes + " then " +
      kodeWarn("loader fetch session") +
      ";return 0 end"
  ].join(";");

  const blokParseKey = [
    vSeed + "=tonumber(string.match(" +
      vRes + ",[[^%d+]]))",
    vSplit + "=string.find(" +
      vRes + ",string.char(10),1,true)",
    "if not " + vSeed + " or not " + vSplit +
      " then " + kodeWarn("loader session key") +
      ";return 0 end",
    vKey + "={}",
    vState + "=" + vSeed,
    "for " + vI + "=1,32 do " +
      vState + "=(" + vState +
      "*1664525+1013904223)%4294967296;" +
      vKey + "[" + vI + "]=math.floor(" +
      vState + "/16777216)%256 end",
    vStream + "=(" +
      vKey + "[1]*37+" + vKey + "[2])%256"
  ].join(";");

  const blokDecryptInit =
    vOut + "={};" +
    vPos + "=0;" +
    vIter + "=string.gmatch(string.sub(" +
    vRes + "," + vSplit + "+1),[[%d+]]);" +
    vData + "=" + vIter + "()";

  const blokByte =
    "if " + vData + " then " +
    vPos + "=" + vPos + "+1;" +
    "local " + vByte + "=tonumber(" + vData +
    ");" +
    "local " + vK + "=" + vKey + "[(" +
    vPos + "-1)%32+1];" +
    "local " + vChar + "=(" +
    vByte + "-" + vK + "-" + vPos + "*17-" +
    vStream + ")%256;" +
    vStream + "=(" + vStream + "*33+" +
    vByte + "+" + vK + ")%256;" +
    vOut + "[#" + vOut + "+1]=string.char(" +
    vChar + ");" +
    vData + "=" + vIter + "() end";

  const blokLoad = [
    vFn + "=(loadstring or load)(table.concat(" +
      vOut + "))",
    "if not " + vFn + " then " +
      kodeWarn("loader vm load") +
      ";return 0 end"
  ].join(";");

  const blokRun =
    vRet + "=table.pack(" + vFn +
    "((table.unpack or unpack)(" +
    vArgs + ",1," + vArgs + ".n)))";

  const blokTranslateLoader = buatCFFOri(
    namaState,
    vXor,
    [
      blokDecryptInit,
      {
        code: blokByte,
        ulang: {
          kondisi: vData + "~=nil",
          ke: 1
        }
      },
      blokLoad
    ],
    512
  );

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
    "local " + [
      vOut, vPos, vFn, vRet, vData, vIter
    ].join(",")
  );

  if (fakeKey) {
    parts.push(
      buatFakeCrashMulai(namaState, fakeKey)
    );
  }

  const junkListLoader = buatJunkFuse(
    namaState, vXor, 15, 512
  );
  const grupJunkLoader = [];

  for (
    let i = 0;
    i < junkListLoader.length;
    i += 3
  ) {
    grupJunkLoader.push(
      junkListLoader.slice(i, i + 3).join(";")
    );
  }

  const blokListLoader = [];
  const tengahJunkLoader = Math.ceil(
    grupJunkLoader.length / 2
  );

  grupJunkLoader.slice(0, tengahJunkLoader).forEach(
    function (grup) {
      blokListLoader.push(grup);
    }
  );
  blokListLoader.push(blokFetchGame);
  blokListLoader.push(blokFetchRequest);
  blokListLoader.push(blokFetchHttp);
  blokListLoader.push(blokParseKey);
  blokListLoader.push(blokTranslateLoader);
  blokListLoader.push(blokRun);

  grupJunkLoader.slice(tengahJunkLoader).forEach(
    function (grup) {
      blokListLoader.push(grup);
    }
  );
  parts.push(buatCFF(
    namaState, vXor, blokListLoader, 512
  ));
  parts.push(
    "if " + vRet + " then return " +
    "(table.unpack or unpack)(" +
    vRet + ",1," + vRet + ".n) end"
  );
  parts.push("return nil");

  return ubahNumberHex(parts.join(";") + ";");
}

async function buatObfV2(src, pakaiJunk, exeOnly, fakeKey) {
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

  const loader = buatLoaderVM(data.id, fakeKey);

  return buatObfV1(loader, pakaiJunk, exeOnly);
}

function buatCFFStrong(namaState, blokList, skala) {
  const vStateA = namaBaru(namaState);
  const vStateB = namaBaru(namaState);
  const vJunk   = namaBaru(namaState);
  const pakaiId = new Set();

  function idBaru() {
    let id = acak(0x10000, 0xfffff);

    while (pakaiId.has(id)) {
      id = acak(0x10000, 0xfffff);
    }

    pakaiId.add(id);
    return id;
  }

  function transisi(id) {
    if (!id) {
      return "0";
    }

    const tambah = acak(1000, 9999);
    const kali = acak(3, 17);

    return "((" + id + "+" + tambah + ")*" +
      kali + "-" + (tambah * kali) + ")/" + kali;
  }

  function kodeJunkStrong() {
    const vTmp = namaBaru(namaState);
    const vSum = namaBaru(namaState);
    const vI   = namaBaru(namaState);

    return "local " + vTmp + "=string.reverse(" +
      luaLong(teksAcak(24)) + ");" +
      "local " + vSum + "=0;" +
      "for " + vI + "=1,#" + vTmp + " do " +
      vSum + "=(" + vSum + "*33+string.byte(" +
      vTmp + "," + vI + "))%997 end;" +
      vJunk + "=(" + vJunk + "+" + vSum +
      ")%997;" +
      "if " + vSum + "==12345 then " +
      vJunk + "=0 end";
  }

  const sequence = [];

  blokList.forEach(function (blok, i) {
    sequence.push(blok);

    if (i + 1 < blokList.length) {
      sequence.push(kodeJunkStrong());
    }
  });

  const idsA = sequence.map(function () {
    return idBaru();
  });
  const idsB = sequence.map(function () {
    return idBaru();
  });
  const fakeCount = 6 + Math.min(
    10,
    blokList.length + Math.floor((skala || 0) / 1024)
  );
  const fakeA = [];
  const fakeB = [];

  for (let i = 0; i < fakeCount; i++) {
    fakeA.push(idBaru());
    fakeB.push(idBaru());
  }

  const entries = [];

  sequence.forEach(function (blok, i) {
    entries.push({
      idA: idsA[i],
      idB: idsB[i],
      code: blok,
      nextA: i + 1 < idsA.length ? idsA[i + 1] : 0,
      nextB: i + 1 < idsB.length ? idsB[i + 1] : 0
    });
  });

  fakeA.forEach(function (idA, i) {
    entries.push({
      idA: idA,
      idB: fakeB[i],
      code: kodeJunkStrong(),
      nextA: fakeA[(i + 1) % fakeA.length],
      nextB: fakeB[(i + 1) % fakeB.length]
    });
  });

  for (let i = entries.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = entries[i];

    entries[i] = entries[j];
    entries[j] = tmp;
  }

  const cabang = entries.map(function (entry, i) {
    const awal = i === 0 ? "if " : "elseif ";

    return awal + vStateA + "==" + entry.idA +
      " and " + vStateB + "==" + entry.idB +
      " then " +
      "if (" + vJunk + "*" + vJunk + "+" +
      vJunk + ")%2==1 then " +
      vJunk + "=" + vJunk + "+1 end;" +
      entry.code + ";" +
      vJunk + "=(" + vJunk + "*33+" +
      entry.idA + ")%997;" +
      vStateA + "=" + transisi(entry.nextA) + ";" +
      vStateB + "=" + transisi(entry.nextB) + " ";
  }).join("");

  return "local " + vJunk + "=" + acak(10, 999) +
    ";" +
    "local " + vStateA + "=" + transisi(idsA[0]) +
    ";" +
    "local " + vStateB + "=" + transisi(idsB[0]) +
    ";" +
    "while " + vStateA + "~=0 and " +
    vStateB + "~=0 do " + cabang +
    "else " + kodeWarn("cffstrong state") + ";" +
    vStateA + "=0;" + vStateB + "=0 end end";
}

function buatFakeCrashMulai(namaState, fakeKey) {
  const vEnv    = namaBaru(namaState);
  const vSet    = namaBaru(namaState);
  const vGet    = namaBaru(namaState);
  const vOld    = namaBaru(namaState);
  const vOk     = namaBaru(namaState);
  const vErr    = namaBaru(namaState);
  const vMulai  = namaBaru(namaState);
  const vTmpOk  = namaBaru(namaState);
  const vTmpVal = namaBaru(namaState);

  return "do " +
    "local " + vEnv +
    "=(getgenv and getgenv()) or _G;" +
    "local " + vSet +
    "=setfpscap or set_fps_cap or " +
    vEnv + "[ [[setfpscap]] ] or " +
    vEnv + "[ [[set_fps_cap]] ];" +
    "local " + vGet +
    "=getfpscap or get_fps_cap or " +
    vEnv + "[ [[getfpscap]] ] or " +
    vEnv + "[ [[get_fps_cap]] ];" +
    "local " + vOld + "=60;" +
    "if " + vGet + " then local " +
    vTmpOk + "," + vTmpVal +
    "=pcall(" + vGet + ");" +
    "if " + vTmpOk + " and type(" + vTmpVal +
    ")==[[number]] and " + vTmpVal + ">0 then " +
    vOld + "=" + vTmpVal + " end end;" +
    "local " + vMulai +
    "=(tick and tick()) or os.clock();" +
    "local " + vOk + "=false;" +
    "local " + vErr + ";" +
    "if " + vSet + " then " +
    vOk + "," + vErr + "=pcall(" +
    vSet + ",0.5);" +
    "if not " + vOk + " then " +
    kodeWarnErr("fake crash set fps", vErr) +
    " end else " +
    kodeWarn("fake crash setfpscap ga ada") +
    " end;" +
    vEnv + "[ " + luaLong(fakeKey) + " ]={" +
    "set=" + vSet + ",old=" + vOld +
    ",mulai=" + vMulai + ",ok=" + vOk + "};" +
    "if task and task.spawn and task.wait and " +
    vSet + " and " + vOk + " then " +
    "task.spawn(function() task.wait(4);" +
    "pcall(" + vSet + "," + vOld + ") end) end " +
    "end";
}

function buatFakeCrash(namaState, skala, fakeKey) {
  const key = fakeKey || "LuauShieldFake";
  const vEnv    = namaBaru(namaState);
  const vData   = namaBaru(namaState);
  const vSet    = namaBaru(namaState);
  const vOld    = namaBaru(namaState);
  const vMulai  = namaBaru(namaState);
  const vSisa   = namaBaru(namaState);
  const vOk     = namaBaru(namaState);
  const vErr    = namaBaru(namaState);
  const vTmpOk  = namaBaru(namaState);
  const vTmpErr = namaBaru(namaState);

  const blokData =
    vEnv + "=(getgenv and getgenv()) or _G;" +
    vData + "=" + vEnv + "[ " +
    luaLong(key) + " ];" +
    "if " + vData + " then " +
    vSet + "=" + vData + ".set;" +
    vOld + "=" + vData + ".old;" +
    vMulai + "=" + vData + ".mulai;" +
    vOk + "=" + vData + ".ok " +
    "else " +
    kodeWarn("fake crash data ga ada") + ";" +
    vSet + "=setfpscap or set_fps_cap or " +
    vEnv + "[ [[setfpscap]] ];" +
    vOld + "=60;" +
    vMulai + "=(tick and tick()) or os.clock();" +
    vOk + "=false;" +
    "if " + vSet + " then " +
    vOk + "," + vErr + "=pcall(" +
    vSet + ",0.5);" +
    "if not " + vOk + " then " +
    kodeWarnErr("fake crash set fps", vErr) +
    " end else " +
    kodeWarn("fake crash setfpscap ga ada") +
    " end end";

  const blokHitung =
    vSisa + "=4-(((tick and tick()) or " +
    "os.clock())-" + vMulai + ");" +
    "if " + vSisa + "<0 then " +
    kodeWarn("obf lewat 4 detik") + ";" +
    vSisa + "=0 end";

  const blokTunggu =
    "if " + vSisa + ">0 then " +
    "if task and task.wait then task.wait(" +
    vSisa + ") " +
    "elseif wait then wait(" + vSisa + ") " +
    "else local " + vTmpOk + "=os.clock()+" +
    vSisa + ";while os.clock()<" + vTmpOk +
    " do end end end";

  const blokRestore =
    "if " + vSet + " and " + vOk +
    " then local " + vTmpOk + "," + vTmpErr +
    "=pcall(" + vSet + "," + vOld + ");" +
    "if not " + vTmpOk + " then " +
    kodeWarnErr("fake crash restore fps", vTmpErr) +
    " end end;" +
    "if " + vEnv + " then " + vEnv +
    "[ " + luaLong(key) + " ]=nil end";

  return "local " + [
    vEnv, vData, vSet, vOld,
    vMulai, vSisa, vOk, vErr
  ].join(",") + ";" +
    buatCFFStrong(
      namaState,
      [blokData, blokHitung, blokTunggu, blokRestore],
      skala
    );
}

function buatSambungIfElse(
  namaState, vGabung, vars, vSep, awal
) {
  const vState = namaBaru(namaState);
  const entries = vars.map(function (v, i) {
    const urutan = awal + i + 1;
    const sambung = awal + i === 0 ?
      vGabung + "=" + v :
      vGabung + "=" + vGabung + ".." +
        vSep + ".." + v;

    return {
      urutan: urutan,
      code: sambung + ";" +
        vState + "=" + (urutan + 1)
    };
  });

  for (let i = entries.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = entries[i];

    entries[i] = entries[j];
    entries[j] = tmp;
  }

  const cabang = entries.map(function (entry, i) {
    const awalCabang = i === 0 ? "if " : "elseif ";

    return awalCabang + vState + "==" +
      entry.urutan + " then " + entry.code + " ";
  }).join("");

  return "local " + vState + "=" + (awal + 1) +
    ";while " + vState + "<=" +
    (awal + vars.length) + " do " + cabang +
    "else " + kodeWarn("sambung line state") +
    ";break end end";
}

function buatLineSplit(src, fakeKey) {
  const lines = src.split(/\r\n|\r|\n/);
  const namaState = {
    n: 0,
    pakai: new Set()
  };
  const vGabung = namaBaru(namaState);
  const parts = [];

  if (lines.length <= 40) {
    const vars = lines.map(function () {
      return namaBaru(namaState);
    });
    const vSep = namaBaru(namaState);
    const vFn = namaBaru(namaState);
    const vErr = namaBaru(namaState);

    vars.forEach(function (v, i) {
      parts.push(
        "local " + v + "=" + luaLong(lines[i])
      );
    });
    parts.push(
      "local " + vSep + "=string.char(10)"
    );
    parts.push("local " + vGabung + "=[[]]");
    parts.push(buatSambungIfElse(
      namaState, vGabung, vars, vSep, 0
    ));
    parts.push(
      "local " + vFn + "," + vErr +
      "=(loadstring or load)(" + vGabung + ")"
    );
    parts.push(
      "if not " + vFn + " then " +
      kodeWarnErr("line load", vErr) +
      ";return nil end"
    );
    parts.push(buatFakeCrash(
      namaState, src.length, fakeKey
    ));
    parts.push("return " + vFn + "(...)");

    return parts.join(";");
  }

  const vSep = namaBaru(namaState);
  const vFn = namaBaru(namaState);
  const vErr = namaBaru(namaState);

  parts.push("local " + vSep + "=string.char(10)");
  parts.push("local " + vGabung + "=[[]]");

  for (let awal = 0; awal < lines.length; awal += 40) {
    const grup = lines.slice(awal, awal + 40);
    const grupState = {
      n: 0,
      pakai: new Set([vGabung, vSep, vFn, vErr])
    };
    const vars = grup.map(function () {
      return namaBaru(grupState);
    });
    const isi = [];

    vars.forEach(function (v, i) {
      isi.push(
        "local " + v + "=" + luaLong(grup[i])
      );
    });

    isi.push(buatSambungIfElse(
      grupState, vGabung, vars, vSep, awal
    ));
    parts.push("do " + isi.join(";") + " end");
  }

  parts.push(
    "local " + vFn + "," + vErr +
    "=(loadstring or load)(" + vGabung + ")"
  );
  parts.push(
    "if not " + vFn + " then " +
    kodeWarnErr("line load", vErr) +
    ";return nil end"
  );
  parts.push(buatFakeCrash(
    namaState, src.length, fakeKey
  ));
  parts.push("return " + vFn + "(...)");

  return parts.join(";");
}

async function buatObfV3(src, pakaiJunk, exeOnly) {
  const fakeKey = "LuauShield_" +
    teksAcak(16) + acak(1000, 9999);
  const lineCode = buatLineSplit(src, fakeKey);
  const v1Code = buatObfV1(
    lineCode, pakaiJunk, false
  );
  const code = await buatObfV2(
    v1Code, pakaiJunk, true, fakeKey
  );

  return "-- this code was obfuscator by " +
    "LuauShield v3 ( https://" + domainWeb +
    " )\n\n" +
    "return(function(...) " + code + " end)(...)";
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
  exeRow.hidden = version === "v3";

  if (version === "v2") {
    setStatus(
      "version nya v2, VM nya di server, " +
      "key nya sekali pakai"
    );
  } else if (version === "v3") {
    setStatus(
      "version nya v3, exe only selalu aktif, " +
      "fake crash fps 0.5"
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
      } else if (version === "v3") {
        code = await buatObfV3(
          input.value,
          junk.checked,
          true
        );
      }
    } catch (e) {
      output.value = "";
      pilihTab("input");

      if (version === "v2" || version === "v3") {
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

    if (version === "v2" || version === "v3") {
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
