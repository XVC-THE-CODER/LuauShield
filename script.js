const input           = document.getElementById("input");
const output          = document.getElementById("output");
const consoleEl       = document.getElementById("consoleLog");
const buatBtn         = document.getElementById("buat");
const buatLabel       = document.getElementById("buatLabel");
const buatSpinner     = document.getElementById("buatSpinner");
const junk            = document.getElementById("junk");
const compressCheckbox =
  document.getElementById("compress");
const copyBtn         = document.getElementById("copy");
const tabInput        = document.getElementById("tabInput");
const tabOutput       = document.getElementById("tabOutput");
const tabSetting      = document.getElementById("tabSetting");
const panelInput      = document.getElementById("panelInput");
const panelOutput     = document.getElementById("panelOutput");
const panelSetting    = document.getElementById("panelSetting");
const versionDropdown = document.getElementById("versionDropdown");
const versionBtn      = document.getElementById("versionBtn");
const versionMenu     = document.getElementById("versionMenu");
const versionValue    = document.getElementById("versionValue");
const versionItems    = document.querySelectorAll("[data-version]");
const downloadBtn     = document.getElementById("download");
const menuBtn         = document.getElementById("menuBtn");
const drawer          = document.getElementById("drawer");
const drawerOverlay   = document.getElementById("drawerOverlay");
const closeDrawerBtn  = document.getElementById("closeDrawer");
const pageHome        = document.getElementById("pageHome");
const pageGenerate    = document.getElementById("pageGenerate");
const pageMacros      = document.getElementById("pageMacros");
const navHome         = document.getElementById("navHome");
const navGenerate     = document.getElementById("navGenerate");
const navMacros       = document.getElementById("navMacros");
const letsStartBtn    = document.getElementById("letsStart");
const themeToggleBtn  = document.getElementById("themeToggle");

let version = "v5";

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


const warnCode = {
  "cff handler": 101,
  "cff ori state": 102,
  "cffstrong state": 103,
  "line load": 401,
  "sambung line state": 402,
  "statement state": 403,
  "loader fetch session": 501,
  "loader session key": 502,
  "loader vm load": 503,
  "challenge": 504,
  "session part": 505,
  "session urutan": 506,
  "v1 load": 601,
  "v1 loadstring ga ada": 602,
  "vm checksum": 701,
  "vm fail": 702,
  "vm load": 703,
  "vm loadstring ga ada": 704,
  "vm opcode": 705,
  "vm string.char": 706,
  "vm table.concat": 707,
  "vm rem": 710,
  "vm langkah": 711,
  "vm chunk rusak": 712,
  "vm register rusak": 713,
  "vm error": 714,
  "vm kesehatan": 715,
  "anti tamper": 716,
  "anti hook": 801,
  "guardian tolak": 901,
  "vkey ga ada": 902,
  "vkey kepake": 903,
  "native ga ada": 1001,
  "precheck": 1101,
  "encstring": 1102,
  "encfunc": 1103,
  "crash": 710,
  "assume": 1104
};

function kodeWarn(system) {
  const code = warnCode[system] || 999;

  return "if warn then warn(" +
    luaLong("[LuauShield] LS-" + code) +
    ") end";
}

function kodeWarnErr(system, vErr) {
  return kodeWarn(system);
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
  const vPrev    = namaBaru(namaState);
  const vCent    = namaBaru(namaState);
  const vNext    = namaBaru(namaState);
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
  let sisaJunkCFF = Math.min(
    20, Math.floor((skala || 0) / 8192)
  );

  blokList.forEach(function (blok, i) {
    sequence.push(blok);

    if (i + 1 < blokList.length) {
      if ((i + 1) % 2 === 0) {
        sequence.push(kodeJunkCFF());
      } else if (sisaJunkCFF > 0) {
        sequence.push(kodeJunkCFF());
        sisaJunkCFF -= 1;
      }
    }
  });

  const ids = sequence.map(function () {
    return idBaru();
  });
  const fakeCount = 5 + Math.min(
    25,
    Math.floor(blokList.length / 2) +
      Math.floor((skala || 0) / 4096)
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
    "local " + vPrev + "=0;" +
    "local " + vCent + "=(" + vPrev + "*33+" +
    vState + ")%1000003;" +
    "while " + vState + "~=0 do " +
    "if " + vCent + "~=(" + vPrev + "*33+" +
    vState + ")%1000003 then " +
    kodeWarn("cff handler") + ";break end;" +
    "local " + vFn + "=" + vHandler +
    "[" + vState + "];" +
    "if not " + vFn + " then " +
    kodeWarn("cff handler") + ";break end;" +
    "local " + vNext + "=" + vFn + "() or 0;" +
    vCent + "=(" + vState + "*33+" + vNext +
    ")%1000003;" +
    vPrev + "=" + vState + ";" +
    vState + "=" + vNext + " end";
}

function buatCFFOri(namaState, vXor, blokList, skala, ringan) {
  const vState  = namaBaru(namaState);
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
  let sisaJunkOri = ringan ? 0 : Math.min(
    20, Math.floor((skala || 0) / 8192)
  );

  blokList.forEach(function (item, i) {
    peta[i] = sequence.length;
    sequence.push({
      code: typeof item === "string" ? item : item.code,
      ulang: typeof item === "string" ? null : item.ulang
    });

    if (!ringan && i + 1 < blokList.length) {
      if ((i + 1) % 2 === 0) {
        sequence.push({
          code: kodeJunkOri(),
          ulang: null
        });
      } else if (sisaJunkOri > 0) {
        sequence.push({
          code: kodeJunkOri(),
          ulang: null
        });
        sisaJunkOri -= 1;
      }
    }
  });

  const ids = sequence.map(function () {
    return idBaru();
  });
  const idsB = sequence.map(function () {
    return idBaru();
  });
  const fakeCount = ringan ? 2 : 4 + Math.min(
    25,
    blokList.length + Math.floor((skala || 0) / 4096)
  );
  const idFake = [];
  const idFakeB = [];

  for (let i = 0; i < fakeCount; i++) {
    idFake.push(idBaru());
    idFakeB.push(idBaru());
  }

  const entries = [];

  sequence.forEach(function (item, i) {
    const nextId = i + 1 < ids.length ? ids[i + 1] : 0;
    const nextIdB = i + 1 < idsB.length ? idsB[i + 1] : 0;
    let next = transisi(nextId);
    let nextB = transisi(nextIdB);

    if (item.ulang) {
      next = "(" + item.ulang.kondisi + " and " +
        transisi(ids[peta[item.ulang.ke]]) +
        " or " + next + ")";
      nextB = "(" + item.ulang.kondisi + " and " +
        transisi(idsB[peta[item.ulang.ke]]) +
        " or " + nextB + ")";
    }

    entries.push({
      id: ids[i],
      idB: idsB[i],
      code: item.code,
      next: next,
      nextB: nextB
    });
  });

  idFake.forEach(function (id, i) {
    entries.push({
      id: id,
      idB: idFakeB[i],
      code: kodeJunkOri(),
      next: transisi(
        idFake[(i + 1) % idFake.length]
      ),
      nextB: transisi(
        idFakeB[(i + 1) % idFakeB.length]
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
      " and " + vStateB + "==" + entry.idB +
      " then " +
      "if (" + vJunk + "*" + vJunk + "+" +
      vJunk + ")%2==1 then " +
      vJunk + "=" + vJunk + "+1 end;" +
      entry.code + ";" +
      vJunk + "=(" + vJunk + "*33+" + entry.id +
      ")%997;" +
      vState + "=" + entry.next + ";" +
      vStateB + "=" + entry.nextB + " ";
  }).join("");

  return "local " + vJunk + "=" +
    xorAngka(vXor, acak(10, 999)) + ";" +
    "local " + vState + "=" + transisi(ids[0]) +
    ";" +
    "local " + vStateB + "=" + transisi(idsB[0]) +
    ";" +
    "while " + vState + "~=0 and " +
    vStateB + "~=0 do " + cabang +
    "else " + kodeWarn("cff ori state") + ";" +
    vState + "=0;" + vStateB + "=0 end end";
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
    if (i % 2 === 1) {
      parts.push(buatSatuJunk(i % 4 === 1 ? 15 : 16));
    } else {
      parts.push(buatSatuJunk((i / 2) % 15));
    }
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


    if (jenis === 15) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vC = namaBaru(namaState);
      const vDone = namaBaru(namaState);
      const cabang = 3 + Math.min(
        3, Math.floor(putaran / 16)
      );
      const dataCabang = [];

      for (let i = 0; i < cabang; i++) {
        const prima = [3, 5, 7, 11, 13, 17, 19, 23][
          acak(0, 7)
        ];
        const sisa = acak(0, prima - 1);
        const isi = vB + "=(" + vB + "*" +
          acak(3, 31) + "+" + acak(1, 97) +
          ")%997;" + vC + "=" + vC + "+" +
          acak(1, 9) + ";" +
          "if " + vB + "%" + acak(2, 9) +
          "==" + acak(0, 1) + " then " +
          vB + "=(" + vB + "+" + vA +
          ")%997 elseif " + vC + ">" +
          acak(20, 80) + " then " +
          vC + "=" + vC + "-" + acak(1, 9) +
          " else " + vB + "=" + vB +
          "-" + acak(1, 50) + " end";

        dataCabang.push({
          prima: prima,
          sisa: sisa,
          isi: isi
        });
      }

      const isiElse = vB + "=(" + vB + "*" +
        acak(3, 17) + "+" + vC + ")%997;" +
        "if " + vB + ">900 then " + vB + "=" +
        vB + "-100 elseif " + vB + "<0 then " +
        vB + "=" + vB + "+997 else " + vC +
        "=" + vC + "+1 end";
      const isiAkhir =
        "if " + vB + "==12345 then " + vB +
        "=0 elseif " + vC + "==54321 then " +
        vC + "=0 else " + vA + "=" + vA +
        "+1 end";
      const awalJunk = "do local " + vA + "=" +
        acak(10, 9999) + ";" +
        "local " + vB + "=" +
        xorAngka(vXor, acak(10, 999)) + ";" +
        "local " + vC + "=0;";
      const dapatCFF = acak(0, 1) === 0;

      if (!dapatCFF) {
        let kode = awalJunk;

        dataCabang.forEach(function (data, i) {
          kode += (i === 0 ? "if " : " elseif ") +
            vA + "%" + data.prima + "==" +
            data.sisa + " then " + data.isi;
        });
        kode += " else " + isiElse + " end;" +
          isiAkhir + " end";

        return kode;
      }

      const blokCabang = dataCabang.map(
        function (data) {
          return "if " + vDone + "==0 and " +
            vA + "%" + data.prima + "==" +
            data.sisa + " then " + data.isi +
            ";" + vDone + "=1 end";
        }
      );

      blokCabang.push(
        "if " + vDone + "==0 then " + isiElse +
        ";" + vDone + "=1 end"
      );
      blokCabang.push(isiAkhir);

      return awalJunk +
        "local " + vDone + "=0;" +
        buatCFFOri(namaState, vXor, blokCabang, 0, true) +
        " end";
    }

    if (jenis === 16) {
      const vA = namaBaru(namaState);
      const vB = namaBaru(namaState);
      const vI = namaBaru(namaState);
      const vJ = namaBaru(namaState);
      const luar = 4 + Math.min(
        8, Math.floor(putaran / 8)
      );
      const dalam = 3 + Math.min(
        6, Math.floor(putaran / 12)
      );

      return "do local " + vA + "=" +
        xorAngka(vXor, acak(10, 999)) + ";" +
        "local " + vB + "=0;" +
        "for " + vI + "=1," + luar + " do " +
        "for " + vJ + "=1," + dalam + " do " +
        vA + "=(" + vA + "+" + vI + "*" + vJ +
        "*" + acak(3, 29) + ")%997;" +
        "if " + vA + "%" + acak(5, 13) +
        "==" + acak(0, 3) + " then break end end;" +
        "while " + vA + ">900 do " + vA + "=" +
        vA + "-100 end;" +
        "if " + vI + "%2==0 then " + vB + "=" +
        vB + "+1 else " + vB + "=" + vB +
        "+2 end end;" +
        "repeat " + vB + "=" + vB + "-1;" +
        vA + "=(" + vA + "+" + acak(3, 97) +
        ")%997 until " + vB + "<=0;" +
        "while " + vB + "<" + acak(3, 9) +
        " do " + vB + "=" + vB + "+1;" +
        "if " + vB + "==" + acak(10, 99) +
        " then break end end;" +
        "if " + vA + "==12345 then " + vA +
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

function testObfV1(src, enc, code, pakaiCompress) {
  if (!code) {
    return false;
  }

  if (!pakaiCompress) {
    return decodeBase91(enc) === src;
  }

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

  return new TextDecoder().decode(
    new Uint8Array(decompressLZ(hasil))
  ) === src;
}

function compressLZ(bytes) {
  const out = [];
  const posisi = new Map();
  let literal = [];

  function kunci3(i) {
    return (bytes[i] << 16) |
      (bytes[i + 1] << 8) | bytes[i + 2];
  }

  function catat(i) {
    if (i + 2 >= bytes.length) {
      return;
    }

    const k = kunci3(i);
    let list = posisi.get(k);

    if (!list) {
      list = [];
      posisi.set(k, list);
    }

    list.push(i);

    if (list.length > 32) {
      list.shift();
    }
  }

  function buangLiteral() {
    while (literal.length > 0) {
      const ambil = Math.min(128, literal.length);

      out.push(ambil - 1);

      for (let i = 0; i < ambil; i++) {
        out.push(literal[i]);
      }

      literal = literal.slice(ambil);
    }
  }

  let i = 0;

  while (i < bytes.length) {
    let bestLen = 0;
    let bestOff = 0;

    if (i + 2 < bytes.length) {
      const list = posisi.get(kunci3(i)) || [];

      for (let j = list.length - 1; j >= 0; j--) {
        const p = list[j];
        const off = i - p;

        if (off < 1 || off > 65535) {
          continue;
        }

        let len = 0;

        while (
          len < 130 &&
          i + len < bytes.length &&
          bytes[p + len] === bytes[i + len]
        ) {
          len++;
        }

        if (len > bestLen) {
          bestLen = len;
          bestOff = off;

          if (len >= 130) {
            break;
          }
        }
      }
    }

    if (bestLen >= 4) {
      buangLiteral();
      out.push(128 + bestLen - 3);
      out.push(Math.floor(bestOff / 256));
      out.push(bestOff % 256);

      for (let k = 0; k < bestLen; k++) {
        catat(i + k);
      }

      i += bestLen;
    } else {
      literal.push(bytes[i]);
      catat(i);
      i++;
    }
  }

  buangLiteral();
  return out;
}

function decompressLZ(bytes) {
  const out = [];
  let i = 0;

  while (i < bytes.length) {
    const kontrol = bytes[i];
    i++;

    if (kontrol < 128) {
      const len = kontrol + 1;

      for (let k = 0; k < len; k++) {
        out.push(bytes[i]);
        i++;
      }
    } else {
      const len = kontrol - 128 + 3;
      const off = bytes[i] * 256 + bytes[i + 1];

      i += 2;

      for (let k = 0; k < len; k++) {
        out.push(out[out.length - off]);
      }
    }
  }

  return out;
}

function buatDecompressLZ(namaState) {
  const vNama = namaBaru(namaState);
  const vS = namaBaru(namaState);
  const vOut = namaBaru(namaState);
  const vI = namaBaru(namaState);
  const vK = namaBaru(namaState);
  const vLen = namaBaru(namaState);
  const vOff = namaBaru(namaState);
  const vJ = namaBaru(namaState);

  const code =
    vNama + "=function(" + vS + ") " +
    "local " + vOut + "={};" +
    "local " + vI + "=1;" +
    "while " + vI + "<=#" + vS + " do " +
    "local " + vK + "=string.byte(" + vS + "," +
    vI + ");" + vI + "=" + vI + "+1;" +
    "if " + vK + "<128 then " +
    "for " + vJ + "=1," + vK + "+1 do " +
    vOut + "[#" + vOut + "+1]=string.sub(" +
    vS + "," + vI + "," + vI + ");" +
    vI + "=" + vI + "+1 end " +
    "else local " + vLen + "=" + vK + "-125;" +
    "local " + vOff + "=string.byte(" + vS +
    "," + vI + ")*256+string.byte(" + vS + "," +
    vI + "+1);" + vI + "=" + vI + "+2;" +
    "for " + vJ + "=1," + vLen + " do " +
    vOut + "[#" + vOut + "+1]=" + vOut +
    "[#" + vOut + "-" + vOff + "+1] end end end;" +
    "return table.concat(" + vOut + ") end";

  return { nama: vNama, code: code };
}

function identitasObf(versi, code) {
  code = bungkusBarisBentukLuraph(code);

  if (versi === "v5") {
    return "-- This code was obfuscated by " +
      "LuauShield v5 [https://" + domainWeb +
      "]\n\n\n" + code;
  }

  return "-- this code was obfuscated by " +
    "LuauShield " + versi + " ( https://" +
    domainWeb + " )\n\n" + code;
}

function kunciBentukLuraph(pakai) {
  const huruf =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const ekor = ["", "_", "P", "d", "P", "_"];

  while (true) {
    let kunci = huruf[acak(0, huruf.length - 1)];
    const pilih = acak(0, 9);

    if (pilih < 6) {
      kunci += ekor[acak(0, ekor.length - 1)];
    } else if (pilih < 9) {
      kunci += huruf[acak(0, huruf.length - 1)];
    }

    if (!pakai.has(kunci)) {
      pakai.add(kunci);
      return kunci;
    }
  }
}

function handlerBentukLuraph() {
  const pool = ["Q", "c", "r", "G", "C", "k",
    "O", "p", "W", "X", "D", "a"];
  const geser = acak(0, pool.length - 1);
  const urut = pool.slice(geser).concat(pool.slice(0, geser));
  const params = ["s"].concat(urut.slice(0, acak(7, 11)));
  const state = params[acak(2, params.length - 1)];
  const p1 = params[1];
  const p2 = params[2];
  const p3 = params[3];
  const p4 = params[4];
  const p5 = params[5];
  const p6 = params[6];
  const batas = acak(9, 320);

  function op() {
    return acak(1, 324);
  }

  function ret() {
    const ambil = params.slice(1, acak(4, params.length));
    return "return " + op() + "," + ambil.join(",");
  }

  let isi = "";
  const jenis = acak(0, 5);

  if (jenis === 0) {
    isi = "local K,v=" + acak(1, 9) + ",(" + p3 +
      "+" + acak(3, 97) + ")%256;" +
      "s[7](" + p1 + "," + p2 + ",(s[20](v," + p4 +
      ",(s[31](" + p5 + "," + p2 + "+" + p6 + ")))));" +
      "K=" + acak(1, 9) + ";return " + op() + "," +
      p2 + ",K,(v+" + p6 + ")%256,s[7]," +
      "(s[20](s[31](" + p5 + ",K+" + p6 + ")," +
      p4 + "))";
  } else if (jenis === 1) {
    isi = "local K,v,I,T=s[31](" + p1 + "," + p2 +
      "+3),(" + p3 + "-128)*128,16384*(" + p4 +
      "-128),2097152*(" + p5 + "-128);" +
      "local b=K%128;" +
      "local K=2097152*(K-b)+(v+I+T+b);" +
      "return " + op() + "," + p2 + "+4,K," + p6;
  } else if (jenis === 2) {
    isi = "local K,v,I=" + p1 + "[5]," + p1 + "[2]," +
      p1 + "[1];local T,b=K+v,v<=0;" +
      "local K,v,I=not b,T>=I,T<=I;" +
      "b=b and v or K and I;" + p1 + "[5]=T;" +
      "if b then return " + op() + "," + p2 + "," +
      p3 + ",T else return " + op() + "," + p2 +
      "," + p3 + "," + p4 + " end";
  } else if (jenis === 3) {
    isi = "local K,v=s[10](2*" + p3 + "),1+0;" +
      "return " + op() + ",{" + p1 + ",v,nil,1-v," +
      p3 + "+0},K," + p2 + "," + p4;
  } else if (jenis === 4) {
    isi = "local K=s[31](" + p1 + ",1+" + p2 + ");" +
      "return not(128<=K)and " + op() + " or " +
      op() + "," + p3 + "," + p4 + "," + p2 + ",K";
  } else {
    isi = "local K,v=" + p1 + "-128+" + p2 + "*128," +
      "2+" + p3 + ";local I=" + p4 + "*128+K;" +
      "return " + op() + "," + p5 + "," + p6 +
      ",v,I,K";
  }

  return "function(" + params.join(",") + ")" +
    "if " + state + "<=" + batas + " then " +
    "if " + state + "<=" + (batas - 1) + " then " +
    isi + ";else " + ret() + ";end;" +
    "elseif " + state + "<=" + (batas + 1) +
    " then " + ret() + ";else " + ret() +
    ";end;end";
}

function bungkusBarisBentukLuraph(code, lebar) {
  let out = "";
  let panjang = 0;
  let i = 0;

  function tambah(teks) {
    out += teks;
    const potong = teks.lastIndexOf("\n");
    panjang = potong >= 0 ?
      teks.length - potong - 1 :
      panjang + teks.length;
  }

  while (i < code.length) {
    const sisa = code.slice(i);
    const longAwal = sisa.match(/^--\[(=*)\[|^\[(=*)\[/);

    if (longAwal) {
      if (panjang >= Math.max(40, (lebar || 100) - 36) &&
          !sisa.startsWith("--")) {
        out += "\n";
        panjang = 0;
      }

      const eq = longAwal[1] !== undefined ?
        longAwal[1] : longAwal[2];
      const tutup = "]" + eq + "]";
      const akhir = code.indexOf(tutup, i + longAwal[0].length);
      const stop = akhir < 0 ? code.length : akhir + tutup.length;
      const isKomen = sisa.startsWith("--");
      let isi = akhir < 0 ? "" :
        code.slice(i + longAwal[0].length, akhir);

      if (!isKomen && isi.length > 96) {
        if (isi.startsWith("\r\n")) {
          isi = isi.slice(2);
        } else if (isi.startsWith("\n") ||
            isi.startsWith("\r")) {
          isi = isi.slice(1);
        }

        const potongan = [];
        let pos = 0;

        while (pos < isi.length) {
          let ambil = Math.min(64, isi.length - pos);
          const kode = isi.charCodeAt(pos + ambil - 1);

          if (ambil > 1 && kode >= 0xd800 &&
              kode <= 0xdbff) {
            ambil -= 1;
          }

          potongan.push(
            luaLong(isi.slice(pos, pos + ambil))
          );
          pos += ambil;
        }

        tambah("(table.concat({" + potongan.join(",\n") + "}))");
      } else {
        tambah(code.slice(i, stop));
      }

      i = stop;
      continue;
    }

    if (sisa.startsWith("--")) {
      const akhir = code.indexOf("\n", i);
      const stop = akhir < 0 ? code.length : akhir;
      tambah(code.slice(i, stop));
      i = stop;
      continue;
    }

    const ch = code[i];

    if (ch === "\"" || ch === "'") {
      if (panjang >= Math.max(40, (lebar || 100) - 36)) {
        out += "\n";
        panjang = 0;
      }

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

      const isiKutip = code.slice(i + 1, j - 1);

      if (isiKutip.length > 96) {
        const potongan = [];
        let kini = "";
        let k = 0;

        while (k < isiKutip.length) {
          let unit = isiKutip[k];

          if (unit === "\\") {
            let m = k + 1;
            const sesudah = isiKutip[m] || "";

            if (/[0-9]/.test(sesudah)) {
              while (m < isiKutip.length &&
                     m < k + 4 &&
                     /[0-9]/.test(isiKutip[m])) {
                m += 1;
              }
            } else if (sesudah === "x") {
              m = Math.min(isiKutip.length, m + 3);
            } else if (sesudah === "u" &&
                isiKutip[m + 1] === "{") {
              const tutup = isiKutip.indexOf("}", m);
              m = tutup < 0 ? isiKutip.length : tutup + 1;
            } else if (sesudah === "z") {
              m += 1;

              while (m < isiKutip.length &&
                     /\s/.test(isiKutip[m])) {
                m += 1;
              }
            } else {
              m = Math.min(isiKutip.length, m + 1);
            }

            unit = isiKutip.slice(k, m);
            k = m;
          } else {
            const kode = isiKutip.charCodeAt(k);

            if (kode >= 0xd800 && kode <= 0xdbff &&
                k + 1 < isiKutip.length) {
              unit = isiKutip.slice(k, k + 2);
              k += 2;
            } else {
              k += 1;
            }
          }

          if (kini.length + unit.length > 64 && kini) {
            potongan.push(ch + kini + ch);
            kini = "";
          }

          kini += unit;
        }

        if (kini) {
          potongan.push(ch + kini + ch);
        }

        tambah(
          "(table.concat({" +
          potongan.join(",\n") + "}))"
        );
      } else {
        tambah(code.slice(i, j));
      }

      i = j;
      continue;
    }

    tambah(ch);
    i += 1;

    const sebelum = code[i - 2] || "";
    const sesudah = code[i] || "";
    const bisaWrap =
      ch === ";" || ch === "," || ch === " " ||
      ch === ")" || ch === "}" ||
      ch === "(" || ch === "{" ||
      (ch === "." && sebelum === "." &&
        sesudah !== ".") ||
      (ch === "=" && sesudah !== "=") ||
      ch === "+" || ch === "*" || ch === "%" ||
      ch === "^" || ch === "#" ||
      (ch === "/" && sesudah !== "/") ||
      (ch === "<" && sesudah !== "=" &&
        sesudah !== "<") ||
      (ch === ">" && sesudah !== "=" &&
        sesudah !== ">");

    if (panjang >= (lebar || 100) &&
        sesudah !== "\n" && bisaWrap) {
      out += "\n";
      panjang = 0;
    }
  }

  return out;
}

function bungkusBentukLuraph(code, jumlahHandlerPaksa) {
  const pakai = new Set();
  const entry = kunciBentukLuraph(pakai);
  const tetap = [
    [31, "string.byte"],
    [7, "(buffer and buffer.writeu8)"],
    [20, "(bit32 and bit32.bxor)"],
    [51, "(buffer and buffer.create)"],
    [10, "table.create"],
    [91, "(buffer and buffer.readu32)"],
    [35, "string.sub"],
    [109, "table.concat"],
    [63, "string.match"],
    [96, "string.format"],
    [22, "select"],
    [112, "xpcall"],
    [83, "rawget"]
  ];
  const bebas = [
    "coroutine.status", "coroutine.yield",
    "coroutine.create", "coroutine.resume",
    "coroutine.running", "coroutine.close",
    "(bit32 and bit32.band)", "(bit32 and bit32.bnot)",
    "(bit32 and bit32.rshift)", "(bit32 and bit32.countlz)",
    "string.gmatch", "string.char", "string.find",
    "table.clear", "table.move", "table.pack",
    "(buffer and buffer.tostring)",
    "(buffer and buffer.fromstring)",
    "(buffer and buffer.readu8)",
    "(buffer and buffer.writei16)",
    "(buffer and buffer.writef32)",
    "(buffer and buffer.copy)",
    "(Vector3 and Vector3.new)",
    "(Vector2 and Vector2.new)",
    "(vector and vector.create)", "typeof"
  ];
  const pakaiAngka = new Set(tetap.map(function (x) {
    return x[0];
  }));
  const stdlib = tetap.slice();

  bebas.forEach(function (expr) {
    let angka = acak(9, 127);

    while (pakaiAngka.has(angka)) {
      angka = acak(9, 127);
    }

    pakaiAngka.add(angka);
    stdlib.push([angka, expr]);
  });

  for (let i = stdlib.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = stdlib[i];
    stdlib[i] = stdlib[j];
    stdlib[j] = tmp;
  }

  const jumlahHandler = jumlahHandlerPaksa ||
    44 + Math.min(28, Math.floor(code.length / 8192));
  const posisiEntry = Math.floor(
    jumlahHandler * acak(35, 65) / 100
  );
  const entries = [];
  let stdlibIndex = 0;

  for (let i = 0; i < jumlahHandler; i++) {
    if (i === posisiEntry) {
      entries.push(
        entry + "=function(s)return function(...) " +
        code + " end;end"
      );
    }

    entries.push(
      kunciBentukLuraph(pakai) + "=" +
      handlerBentukLuraph()
    );

    if (i % acak(2, 3) === 1 &&
        stdlibIndex < stdlib.length) {
      const item = stdlib[stdlibIndex];
      stdlibIndex += 1;
      entries.push("[" + item[0] + "]=" + item[1]);
    }

    if (i === Math.floor(jumlahHandler / 3)) {
      entries.push(kunciBentukLuraph(pakai) + "={}");
    }

    if (i === Math.floor(jumlahHandler * 2 / 3)) {
      const angka = [];

      for (let j = 0; j < 9; j++) {
        angka.push(acak(10000, 4000000000));
      }

      entries.push(
        kunciBentukLuraph(pakai) + "={" +
        angka.join(",") + "}"
      );
    }
  }

  while (stdlibIndex < stdlib.length) {
    const item = stdlib[stdlibIndex];
    stdlibIndex += 1;
    entries.push("[" + item[0] + "]=" + item[1]);
  }

  entries.push(
    kunciBentukLuraph(pakai) + "=" +
    JSON.stringify("[ " + teksAcak(2) + "-)]")
  );

  return bungkusBarisBentukLuraph(
    "return setmetatable({" + entries.join(",") +
    "},{}):" + entry + "()(...);"
  );
}

// LuauShield crypto core for v5
// ChaCha20 + HMAC-SHA256, base91 transport.
// No hex encoding, no xor masking, no djb2, no LCG, no reversed bytes
// as protection. Key and secret are 32 raw bytes, nonce is 12 raw bytes.

const LS_ALPHABET91 =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" +
  "0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~\"";

function lsTeksKeBytes(teks) {
  return Array.from(new TextEncoder().encode(teks));
}

function lsBytesKeTeks(bytes) {
  return new TextDecoder().decode(new Uint8Array(bytes));
}

function lsRandomBytes(n) {
  const out = new Uint8Array(n);
  const c = globalThis.crypto;
  if (!c || !c.getRandomValues) {
    throw new Error("crypto.getRandomValues ga ada");
  }
  c.getRandomValues(out);
  return Array.from(out);
}

function lsBase91Encode(bytes) {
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
      out += LS_ALPHABET91[v % 91];
      out += LS_ALPHABET91[Math.floor(v / 91)];
    }
  }
  if (n > 0) {
    out += LS_ALPHABET91[b % 91];
    if (n > 7 || b > 90) {
      out += LS_ALPHABET91[Math.floor(b / 91)];
    }
  }
  return out;
}

function lsBase91Decode(teks) {
  const hasil = [];
  let b = 0;
  let n = 0;
  let v = -1;
  for (let i = 0; i < teks.length; i++) {
    const c = LS_ALPHABET91.indexOf(teks[i]);
    if (c < 0) return null;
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
  return hasil;
}

const LS_SHA_K = [
  1116352408,1899447441,3049323471,3921009573,961987163,1508970993,
  2453635748,2870763221,3624381080,310598401,607225278,1426881987,
  1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,
  264347078,604807628,770255983,1249150122,1555081692,1996064986,
  2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,
  113926993,338241895,666307205,773529912,1294757372,1396182291,
  1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,
  3259730800,3345764771,3516065817,3600352804,4094571909,275423344,
  430227734,506948616,659060556,883997877,958139571,1322822218,
  1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,
  2428436474,2756734187,3204031479,3329325298
];

function lsRotr(x, n) {
  return ((x >>> n) | (x << (32 - n))) >>> 0;
}

function lsSha256(bytes) {
  let h0=1779033703,h1=3144134277,h2=1013904242,h3=2773480762;
  let h4=1359893119,h5=2600822924,h6=528734635,h7=1541459225;
  const msg = bytes.slice();
  const bitLenHi = Math.floor(bytes.length / 536870912);
  const bitLenLo = (bytes.length * 8) >>> 0;
  msg.push(128);
  while (msg.length % 64 !== 56) msg.push(0);
  msg.push((bitLenHi>>>24)&255,(bitLenHi>>>16)&255,(bitLenHi>>>8)&255,bitLenHi&255);
  msg.push((bitLenLo>>>24)&255,(bitLenLo>>>16)&255,(bitLenLo>>>8)&255,bitLenLo&255);
  const w = new Array(64);
  for (let blok = 0; blok < msg.length; blok += 64) {
    for (let i = 0; i < 16; i++) {
      const j = blok + i * 4;
      w[i] = ((msg[j]<<24)|(msg[j+1]<<16)|(msg[j+2]<<8)|msg[j+3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = (lsRotr(w[i-15],7) ^ lsRotr(w[i-15],18) ^ (w[i-15]>>>3)) >>> 0;
      const s1 = (lsRotr(w[i-2],17) ^ lsRotr(w[i-2],19) ^ (w[i-2]>>>10)) >>> 0;
      w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0;
    }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for (let i = 0; i < 64; i++) {
      const s1 = (lsRotr(e,6) ^ lsRotr(e,11) ^ lsRotr(e,25)) >>> 0;
      const ch = ((e & f) ^ (~e & g)) >>> 0;
      const t1 = (h + s1 + ch + LS_SHA_K[i] + w[i]) >>> 0;
      const s0 = (lsRotr(a,2) ^ lsRotr(a,13) ^ lsRotr(a,22)) >>> 0;
      const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
      const t2 = (s0 + maj) >>> 0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    h0=(h0+a)>>>0; h1=(h1+b)>>>0; h2=(h2+c)>>>0; h3=(h3+d)>>>0;
    h4=(h4+e)>>>0; h5=(h5+f)>>>0; h6=(h6+g)>>>0; h7=(h7+h)>>>0;
  }
  const out = [];
  [h0,h1,h2,h3,h4,h5,h6,h7].forEach(function (x) {
    out.push((x>>>24)&255,(x>>>16)&255,(x>>>8)&255,x&255);
  });
  return out;
}

function lsHmac(key, msg) {
  let k = key.slice();
  if (k.length > 64) k = lsSha256(k);
  while (k.length < 64) k.push(0);
  const ipad = k.map(function (x) { return x ^ 54; });
  const opad = k.map(function (x) { return x ^ 92; });
  return lsSha256(opad.concat(lsSha256(ipad.concat(msg))));
}

function lsRotl(x, n) {
  return ((x << n) | (x >>> (32 - n))) >>> 0;
}

function lsChaCha20(key, nonce, counter, bytes) {
  if (key.length !== 32) throw new Error("key harus 32 byte");
  if (nonce.length !== 12) throw new Error("nonce harus 12 byte");
  const constan = lsTeksKeBytes("expand 32-byte k");
  function kata(arr, i) {
    return (arr[i] | (arr[i+1]<<8) | (arr[i+2]<<16) | (arr[i+3]<<24)) >>> 0;
  }
  const awal = [];
  for (let i = 0; i < 4; i++) awal.push(kata(constan, i*4));
  for (let i = 0; i < 8; i++) awal.push(kata(key, i*4));
  awal.push(counter >>> 0);
  for (let i = 0; i < 3; i++) awal.push(kata(nonce, i*4));
  const out = new Array(bytes.length);
  let pos = 0;
  let ctr = counter >>> 0;
  while (pos < bytes.length) {
    const st = awal.slice();
    st[12] = ctr;
    function qr(a,b,c,d) {
      st[a]=(st[a]+st[b])>>>0; st[d]=lsRotl(st[d]^st[a],16);
      st[c]=(st[c]+st[d])>>>0; st[b]=lsRotl(st[b]^st[c],12);
      st[a]=(st[a]+st[b])>>>0; st[d]=lsRotl(st[d]^st[a],8);
      st[c]=(st[c]+st[d])>>>0; st[b]=lsRotl(st[b]^st[c],7);
    }
    for (let r = 0; r < 10; r++) {
      qr(0,4,8,12); qr(1,5,9,13); qr(2,6,10,14); qr(3,7,11,15);
      qr(0,5,10,15); qr(1,6,11,12); qr(2,7,8,13); qr(3,4,9,14);
    }
    for (let i = 0; i < 16 && pos < bytes.length; i++) {
      const v = (st[i] + awal[i] + (i === 12 ? ctr - (counter>>>0) : 0)) >>> 0;
      // st[12] already started from ctr, awal[12] is first counter.
      const kataOut = i === 12 ? (st[i] + ctr) >>> 0 : v;
      for (let j = 0; j < 4 && pos < bytes.length; j++) {
        out[pos] = bytes[pos] ^ ((kataOut >>> (j*8)) & 255);
        pos++;
      }
    }
    ctr = (ctr + 1) >>> 0;
  }
  return out;
}

function lsTurunKunci(secret, label) {
  if (secret.length !== 32) throw new Error("secret harus 32 byte");
  const dasar = lsTeksKeBytes(label).concat([0], secret);
  return {
    enc: lsSha256(lsTeksKeBytes("enc").concat([0], dasar)),
    mac: lsSha256(lsTeksKeBytes("mac").concat([0], dasar))
  };
}

function lsSegel(secret, label, plain, nonceTetap) {
  const kunci = lsTurunKunci(secret, label);
  const nonce = nonceTetap ? nonceTetap.slice() : lsRandomBytes(12);
  const cipher = lsChaCha20(kunci.enc, nonce, 0, plain);
  const tag = lsHmac(kunci.mac,
    lsTeksKeBytes(label).concat([0], nonce, cipher));
  return {
    nonce: lsBase91Encode(nonce),
    cipher: lsBase91Encode(cipher),
    tag: lsBase91Encode(tag)
  };
}

function lsSamaKonstan(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let beda = 0;
  for (let i = 0; i < a.length; i++) beda |= a[i] ^ b[i];
  return beda === 0;
}

function lsBuka(secret, label, paket) {
  const kunci = lsTurunKunci(secret, label);
  const nonce = lsBase91Decode(paket.nonce);
  const cipher = lsBase91Decode(paket.cipher);
  const tag = lsBase91Decode(paket.tag);
  if (!nonce || nonce.length !== 12) return null;
  if (!cipher || !tag || tag.length !== 32) return null;
  const tagHitung = lsHmac(kunci.mac,
    lsTeksKeBytes(label).concat([0], nonce, cipher));
  if (!lsSamaKonstan(tag, tagHitung)) return null;
  return lsChaCha20(kunci.enc, nonce, 0, cipher);
}

function lsProof(secret, pesan) {
  const kunci = lsSha256(
    lsTeksKeBytes("proof").concat([0], secret));
  return lsHmac(kunci, pesan).slice(0, 16).join(".");
}

function buatCryptoLua() {
  return "local M={}local aq,bq,cq,dq,eq,fq,gq if bit32 then aq=bit32.band bq=bit32.bor dq=bit32.bnot eq=bit32.rrotate fq=bit32.lrotate gq=bit32.rshift cq=function(a,b)return bq(a,b)-aq(a,b)end else aq=function(a,b)local aax=0 local bit=1 for _=1,32 do local ab=a%2 local bb=b%2 if ab==1 and bb==1 then aax=aax+bit end a=math.floor(a/2)b=math.floor(b/2)bit=bit*2 end return aax end bq=function(a,b)return a+b-aq(a,b)end cq=function(a,b)return bq(a,b)-aq(a,b)end dq=function(a)return 4294967295-a end eq=function(a,n)return math.floor(a/(2^n))+(a%(2^n))*(2^(32-n))end fq=function(a,n)return((a*(2^n))%4294967296)+math.floor(a/(2^(32-n)))end gq=function(a,n)return math.floor(a/(2^n))end end local function hq(...)local s=0 for i=1,select(\"#\",...)do s=(s+select(i,...))%4294967296 end return s end local iq={1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298}M[1]=function(jq)local h={1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225}local kq=#jq local lq=math.floor(kq/536870912)local mq=(kq*8)%4294967296 local nq=jq..string.char(128)while(#nq%64)~=56 do nq=nq..string.char(0)end nq=nq..string.char(math.floor(lq/16777216)%256,math.floor(lq/65536)%256,math.floor(lq/256)%256,lq%256,math.floor(mq/16777216)%256,math.floor(mq/65536)%256,math.floor(mq/256)%256,mq%256)local w={}for oq=1,#nq,64 do for i=0,15 do local j=oq+i*4 w[i+1]=string.byte(nq,j)*16777216+string.byte(nq,j+1)*65536+string.byte(nq,j+2)*256+string.byte(nq,j+3)end for i=17,64 do local x=w[i-15]local y=w[i-2]local s0=cq(cq(eq(x,7),eq(x,18)),gq(x,3))local s1=cq(cq(eq(y,17),eq(y,19)),gq(y,10))w[i]=hq(w[i-16],s0,w[i-7],s1)end local a,b,c,d,e,f,g,pq=h[1],h[2],h[3],h[4],h[5],h[6],h[7],h[8]for i=1,64 do local s1=cq(cq(eq(e,6),eq(e,11)),eq(e,25))local ch=cq(aq(e,f),aq(dq(e),g))local t1=hq(pq,s1,ch,iq[i],w[i])local s0=cq(cq(eq(a,2),eq(a,13)),eq(a,22))local maj=cq(cq(aq(a,b),aq(a,c)),aq(b,c))local t2=hq(s0,maj)pq=g;g=f;f=e;e=hq(d,t1)d=c;c=b;b=a;a=hq(t1,t2)end h[1]=hq(h[1],a);h[2]=hq(h[2],b)h[3]=hq(h[3],c);h[4]=hq(h[4],d)h[5]=hq(h[5],e);h[6]=hq(h[6],f)h[7]=hq(h[7],g);h[8]=hq(h[8],pq)end local aax={}for i=1,8 do local x=h[i]aax[#aax+1]=string.char(math.floor(x/16777216)%256,math.floor(x/65536)%256,math.floor(x/256)%256,x%256)end return table.concat(aax)end M[5]=function(aar,jq)if#aar>64 then aar=M[1](aar)end if#aar<64 then aar=aar..string.rep(string.char(0),64-#aar)end local qq={}local rq={}for i=1,64 do local b=string.byte(aar,i)qq[i]=string.char(cq(b,54))rq[i]=string.char(cq(b,92))end return M[1](table.concat(rq)..M[1](table.concat(qq)..jq))end local function sq(s,i)return string.byte(s,i)+string.byte(s,i+1)*256+string.byte(s,i+2)*65536+string.byte(s,i+3)*16777216 end M[6]=function(aar,aak,aat,aas)if#aar ~=32 or#aak ~=12 then return nil end local tq=\"expand 32-byte k\" local uq={}for i=0,3 do uq[i+1]=sq(tq,i*4+1)end for i=0,7 do uq[i+5]=sq(aar,i*4+1)end uq[13]=aat%4294967296 for i=0,2 do uq[i+14]=sq(aak,i*4+1)end local aax={}local aaw=1 local vq=uq[13]while aaw<=#aas do local wq={}for i=1,16 do wq[i]=uq[i]end wq[13]=vq local function xq(a,b,c,d)wq[a]=hq(wq[a],wq[b]);wq[d]=fq(cq(wq[d],wq[a]),16)wq[c]=hq(wq[c],wq[d]);wq[b]=fq(cq(wq[b],wq[c]),12)wq[a]=hq(wq[a],wq[b]);wq[d]=fq(cq(wq[d],wq[a]),8)wq[c]=hq(wq[c],wq[d]);wq[b]=fq(cq(wq[b],wq[c]),7)end for _=1,10 do xq(1,5,9,13);xq(2,6,10,14);xq(3,7,11,15);xq(4,8,12,16)xq(1,6,11,16);xq(2,7,12,13);xq(3,8,9,14);xq(4,5,10,15)end for i=1,16 do local yq=(i==13)and vq or uq[i]local v=hq(wq[i],yq)for j=0,3 do if aaw>#aas then break end local zq=math.floor(v/(256^j))%256 aax[#aax+1]=string.char(cq(string.byte(aas,aaw),zq))aaw=aaw+1 end end vq=(vq+1)%4294967296 end return table.concat(aax)end local aaa=\"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz\"..\"0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~\\\"\" local aab={}for i=1,#aaa do aab[string.byte(aaa,i)]=i-1 end M[3]=function(aas)local aax={}local b=0 local n=0 for i=1,#aas do b=b+string.byte(aas,i)*(2^n)n=n+8 if n>13 then local v=b%8192 if v>88 then b=math.floor(b/8192)n=n-13 else v=b%16384 b=math.floor(b/16384)n=n-14 end aax[#aax+1]=string.sub(aaa,(v%91)+1,(v%91)+1)local q=math.floor(v/91)aax[#aax+1]=string.sub(aaa,q+1,q+1)end end if n>0 then local r=b%91 aax[#aax+1]=string.sub(aaa,r+1,r+1)if n>7 or b>90 then local q=math.floor(b/91)aax[#aax+1]=string.sub(aaa,q+1,q+1)end end return table.concat(aax)end M[4]=function(aac)local aax={}local b=0 local n=0 local v=-1 for i=1,#aac do local c=aab[string.byte(aac,i)]if c==nil then return nil end if v<0 then v=c else v=v+c*91 b=b+v*(2^n)if(v%8192)>88 then n=n+13 else n=n+14 end while n>=8 do aax[#aax+1]=string.char(b%256)b=math.floor(b/256)n=n-8 end v=-1 end end if v>=0 then aax[#aax+1]=string.char((b+v*(2^n))%256)end return table.concat(aax)end local function aad(aaf,aag)local aae=aag..string.char(0)..aaf return M[1](\"enc\"..string.char(0)..aae),M[1](\"mac\"..string.char(0)..aae)end M[2]=function(aaf,aag,aah,aai,aaj)if type(aaf)~=\"string\" or#aaf ~=32 then return nil end local aak=M[4](aah)local aal=M[4](aai)local aam=M[4](aaj)if not aak or#aak ~=12 then return nil end if not aal or not aam or#aam ~=32 then return nil end local aan,aao=aad(aaf,aag)local aap=M[5](aao,aag..string.char(0)..aak..aal)local aaq=0 for i=1,32 do aaq=bq(aaq,cq(string.byte(aam,i),string.byte(aap,i)))end if aaq ~=0 then return nil end return M[6](aan,aak,0,aal)end M[7]=function(aaf,jq)local aar=M[1](\"proof\"..string.char(0)..aaf)local aau=M[5](aar,jq)local aav={}for i=1,16 do aav[i]=tostring(string.byte(aau,i))end return table.concat(aav,\".\")end return M";
}

function buatObfV1(src, pakaiJunk, stateArg, opsi) {
  const native = ekstrakMacro(src);

  if (macroAda(native)) {
    const lineCode = buatLineSplit(
      native.src, true, native
    );
    const code = buatObfV1(
      lineCode, pakaiJunk, true, opsi
    );

    return bungkusMacro(code, native, true);
  }

  src = native.src;

  const bytes = new TextEncoder().encode(src);
  const pakaiCompress = !!(opsi && opsi.compress);
  const bytesSiap = pakaiCompress ?
    compressLZ(Array.from(bytes)) :
    Array.from(bytes);
  const pakaiSegel = !(opsi && opsi.segel === false);
  const secretV1 = pakaiSegel ? lsRandomBytes(32) : null;
  const labelV1 = pakaiSegel ? teksAcak(12) : "";
  const paketV1 = pakaiSegel ?
    lsSegel(secretV1, labelV1, bytesSiap) : null;

  if (pakaiSegel) {
    const cekV1 = lsBuka(secretV1, labelV1, paketV1);

    if (!cekV1 || cekV1.length !== bytesSiap.length ||
        cekV1.some(function (b, i) {
          return b !== bytesSiap[i];
        })) {
      throw new Error("obfuscation test failed");
    }
  }

  const payloadBytes = pakaiSegel ?
    lsTeksKeBytes([
      lsBase91Encode(secretV1),
      paketV1.nonce,
      paketV1.cipher,
      paketV1.tag
    ].join("\n")) :
    bytesSiap;
  const reversed = payloadBytes.slice().reverse();
  const namaState = {
    n: 0,
    pakai: new Set()
  };
  const encRaw = encodeBase91(reversed);
  let enc = encRaw;

  if (pakaiJunk &&
      !(opsi && opsi.quoteMix === false)) {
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
  const vCrypto = namaBaru(namaState);
  const vP1     = namaBaru(namaState);
  const vP2     = namaBaru(namaState);
  const vP3     = namaBaru(namaState);
  const vSecret = namaBaru(namaState);
  const vPlain  = namaBaru(namaState);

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

  const skalaJunk =
    (opsi && opsi.junkSkala) || bytes.length;
  const jumlahJunk = (opsi &&
      Number.isInteger(opsi.junkCount))
    ? opsi.junkCount
    : (opsi && opsi.junkSkala)
      ? jumlahJunkSkala(skalaJunk, 8, 6144, 120)
      : jumlahJunkSkala(bytes.length, 8, 2048, 40);
  const grupJunk = [];

  if (pakaiJunk) {
    const vJunk = namaBaru(namaState);
    const junkList = buatJunkFuse(
      namaState, vXor, jumlahJunk,
      Math.min(
        (opsi && opsi.junkSkalaCap) || skalaJunk,
        16384
      )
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

  const vAcc  = namaBaru(namaState);
  const vBits = namaBaru(namaState);
  const vA    = namaBaru(namaState);
  const vB    = namaBaru(namaState);
  const vVal  = namaBaru(namaState);
  const vLow  = namaBaru(namaState);
  const vMap  = namaBaru(namaState);
  const vTabelChar = namaBaru(namaState);
  const vPow  = namaBaru(namaState);

  const blokCleanInit =
    vClean + "=string.gsub(" + vDataProxy2 +
    ",[[']],[[]]);" +
    vMap + "={};" +
    "for " + vPos + "=1,#" + vHurufClean +
    " do " + vMap + "[string.byte(" +
    vHurufClean + "," + vPos + ")]=" +
    vIndexProxy2 + "[" + vPos + "]-1 end;" +
    vTabelChar + "={};" +
    "for " + vPos + "=0,255 do " +
    vTabelChar + "[" + vPos + "]=string.char(" +
    vPos + ") end;" +
    vPow + "={1,2,4,8,16,32,64,128,256,512," +
    "1024,2048,4096,8192,16384};" +
    vAcc + "=0;" +
    vBits + "=0;" +
    vPos + "=1;" +
    vOutProxy2 + "={};" +
    vText + "=[[]]";

  const blokPair =
    "local " + vA + "," + vB +
    "=string.byte(" + vClean + "," +
    vPos + "," + vPos + "+1);" +
    vA + "=" + vMap + "[" + vA + "];" +
    "if " + vB + " then " +
    vB + "=" + vMap + "[" + vB + "];" +
    "local " + vVal + "=" + vA + "+" + vB +
    "*91;" +
    "local " + vLow + "=" + vVal + "%8192;" +
    vAcc + "=" + vAcc + "+" + vVal +
    "*" + vPow + "[" + vBits + "+1];" +
    "if " + vLow + ">88 then " +
    vBits + "=" + vBits + "+13 " +
    "else " + vBits + "=" + vBits + "+14 end;" +
    "while " + vBits + ">=8 do " +
    vOutProxy2 + "[#" + vOutProxy2 +
    "+1]=" + vTabelChar + "[" + vAcc +
    "%256];" +
    vAcc + "=math.floor(" + vAcc + "/256);" +
    vBits + "=" + vBits + "-8 end " +
    "else " +
    vAcc + "=" + vAcc + "+" + vA +
    "*" + vPow + "[" + vBits + "+1];" +
    vBits + "=" + vBits + "+7;" +
    "if " + vBits + ">=8 then " +
    vOutProxy2 + "[#" + vOutProxy2 +
    "+1]=" + vTabelChar + "[" + vAcc +
    "%256] end " +
    "end;" +
    vPos + "=" + vPos + "+2";

  const decompV1 = pakaiCompress ?
    buatDecompressLZ(namaState) : null;
  const blokReverse =
    vText + "=string.reverse(table.concat(" +
    vOutProxy2 + "));" +
    (pakaiCompress && !pakaiSegel ?
      vText + "=" + decompV1.nama + "(" +
      vText + ");" : "") +
    "if #" + vText + "==0 and #" + vClean +
    ">0 then " + vText + "=" + vText + " end";

  const blokTranslate =
    blokCleanInit + ";" +
    "while " + vPos + "<=#" + vClean +
    " do " + blokPair + " end;" +
    blokReverse;

  const vGenEnv = namaBaru(namaState);
  const vErr    = namaBaru(namaState);
  const vStateArg = namaBaru(namaState);
  const vLs0 = namaBaru(namaState);
  const vSc0 = namaBaru(namaState);
  const vTc0 = namaBaru(namaState);
  const vDecoy = namaBaru(namaState);
  const vTranslateFn = namaBaru(namaState);
  const blokTranslateDef =
    vTranslateFn + "=function() " +
    blokTranslate + " end";

  const blokCrypto = pakaiSegel ?
    vCrypto + "=(function() " +
    buatCryptoLua() +
    " end)()" :
    vCrypto + "=nil";
  const blokBuka = pakaiSegel ?
    "local " + vP1 + "=string.find(" + vText +
    "," + luaLong("\n") + ",1,true);" +
    "local " + vP2 + "=string.find(" + vText +
    "," + luaLong("\n") + "," + vP1 + "+1,true);" +
    "local " + vP3 + "=string.find(" + vText +
    "," + luaLong("\n") + "," + vP2 + "+1,true);" +
    "if not " + vP1 + " or not " + vP2 +
    " or not " + vP3 + " then " +
    kodeWarn("v1 load") + ";return 0 end;" +
    "local " + vSecret + "=" + vCrypto +
    "[4](string.sub(" + vText + ",1," + vP1 +
    "-1));" +
    "local " + vPlain + "=" + vCrypto +
    "[2](" + vSecret + "," + luaLong(labelV1) +
    ",string.sub(" + vText + "," + vP1 + "+1," +
    vP2 + "-1),string.sub(" + vText + "," +
    vP2 + "+1," + vP3 + "-1),string.sub(" +
    vText + "," + vP3 + "+1));" +
    "if not " + vPlain + " then " +
    kodeWarn("v1 load") + ";return 0 end;" +
    vText + "=" + vPlain + ";" +
    (pakaiCompress ?
      vText + "=" + decompV1.nama + "(" +
      vText + ");" : "") :
    vCrypto + "=nil";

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

  const blokAntiHookAwal =
    vLs0 + "=loadstring or load;" +
    vSc0 + "=string.char;" +
    vTc0 + "=table.concat;" +
    "if islclosure and " + vLs0 + " and " +
    "islclosure(" + vLs0 + ") then " +
    kodeWarn("anti hook") + ";return 0 end";

  const blokAntiHookAkhir =
    "if string.char~=" + vSc0 + " or " +
    "table.concat~=" + vTc0 + " then " +
    kodeWarn("anti hook") + ";return 0 end;" +
    "if islclosure and " + vFn + " and " +
    "islclosure(" + vFn + ") then " +
    kodeWarn("anti hook") + ";return 0 end";

  const blokDecoy =
    "local " + vDecoy + "=" + vFn + "(" +
    luaLong(
      "local a=731;local b=a*3;" +
      "local c={x=b,y=a};return c"
    ) + ");" +
    "if " + vDecoy + " then pcall(" +
    vDecoy + ") end";

  const blokLoad =
    "if not " + vFn + " then " +
    kodeWarn("v1 loadstring ga ada") +
    ";return 0 end;" +
    blokDecoy + ";" +
    vRun + "," + vErr + "=" + vFn +
    "(" + vText + ");" +
    "if not " + vRun + " then " +
    kodeWarnErr("v1 load", vErr) +
    ";return 0 end";

  const blokRun = stateArg ?
    vRet + "=table.pack(" + vRun + "(" +
    vStateArg + ",(table.unpack or unpack)(" +
    vArgs + ",1," + vArgs + ".n)))" :
    vRet + "=table.pack(" + vRun +
    "((table.unpack or unpack)(" +
    vArgs + ",1," + vArgs + ".n)))";

  const parts = [];

  parts.push(xor.code);
  parts.push("local " + vArgs + "=table.pack(...)");

  if (stateArg) {
    parts.push(
      "local " + vStateArg + "=" + vArgs + "[1];" +
      "table.remove(" + vArgs + ",1);" +
      vArgs + ".n=" + vArgs + ".n-1"
    );
  }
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
      vEnv, vFn, vGen, vRun, vRet, vAcc, vBits, vErr,
      vLs0, vSc0, vTc0, vMap, vTabelChar, vPow,
      vTranslateFn, vCrypto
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

  blokList.push(blokAntiHookAwal);
  blokList.push(vTranslateFn + "()");
  blokList.push(blokEnv);
  blokList.push(blokAntiHookAkhir);
  blokList.push(blokCrypto);
  blokList.push(blokBuka);
  blokList.push(blokLoad);
  blokList.push(blokRun);

  grupJunk.slice(tengahJunk).forEach(
    function (grup) {
      blokList.push(grup);
    }
  );
  if (pakaiCompress) {
    parts.push(
      "local " + decompV1.nama
    );
    parts.push(decompV1.code);
  }

  parts.push(blokTranslateDef);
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

  if (!pakaiSegel &&
      !testObfV1(src, enc, code, pakaiCompress)) {
    throw new Error("obfuscation test failed");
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

function buatVM(src, stateArg, freezeKey, guardian, opsi) {
  freezeKey = freezeKey || teksAcak(18);
  const antiTamper = !!(opsi && opsi.antiTamper);
  const compact = !!(opsi && opsi.compact);
  const pakaiCompress = !!(opsi && opsi.compress);
  const ukuranChunk = compact ?
    (pakaiCompress ? 16384 : 8192) : 1024;
  const maksChunkText =
    Math.ceil(ukuranChunk * 1.24) + 16;
  const junkBoost = (opsi && opsi.junkBoost) || 0;
  const bytesAsli =
    Array.from(new TextEncoder().encode(src));
  const bytes = pakaiCompress ?
    compressLZ(bytesAsli) : bytesAsli;
  const seed = (opsi && opsi.webKey) ?
    opsi.webKey.seed : randomSeed();
  const key = keyDariSeed(seed);
  const enc = encryptVM(bytes, key);
  const testBytes = decryptVM(enc, key);

  if (testBytes.join(",") !== bytes.join(",")) {
    throw new Error("VM test failed");
  }

  if (pakaiCompress &&
      decompressLZ(bytes).join(",") !==
        bytesAsli.join(",")) {
    throw new Error("VM compress test failed");
  }

  let checksum = 5381;

  for (const byte of bytes) {
    checksum = (checksum * 33 + byte) % 4294967296;
  }

  const chunks = [];

  for (let i = 0; i < enc.length; i += ukuranChunk) {
    chunks.push(enc.slice(i, i + ukuranChunk));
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

    if ((i + 1) % 8 === 0) {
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
  const chunkEnc = compact ?
    chunks.map(function (chunk) {
      return encodeBase91(chunk);
    }) :
    chunks.map(function (chunk) {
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
  const share3Raw = (combined ^ target) >>> 0;
  const share3 = guardian ?
    (share3Raw ^ guardian.share) >>> 0 : share3Raw;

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
  const vStateArg = namaBaru(namaState);
  const vLs0 = namaBaru(namaState);
  const vSc0 = namaBaru(namaState);
  const vTc0 = namaBaru(namaState);
  const vDecoy = namaBaru(namaState);
  const vRem = namaBaru(namaState);
  const vRemKode = namaBaru(namaState);
  const vSehat = namaBaru(namaState);
  const vLangkah = namaBaru(namaState);
  const vBatas = namaBaru(namaState);
  const vCalling = namaBaru(namaState);
  const vTabelCharVM = namaBaru(namaState);
  const vOkVM = namaBaru(namaState);
  const vErrVM = namaBaru(namaState);
  const vGenFreeze = namaBaru(namaState);
  const vFreezeTbl = namaBaru(namaState);
  const vGenAccess = namaBaru(namaState);
  const vAccess = namaBaru(namaState);
  const vTamper = namaBaru(namaState);
  const vTamperFn = namaBaru(namaState);
  const vTamperInfo = namaBaru(namaState);
  const vTranslateVMFn = namaBaru(namaState);
  const vMap = namaBaru(namaState);
  const vPow = namaBaru(namaState);
  const vAlpha = namaBaru(namaState);
  const decompVM = pakaiCompress ?
    buatDecompressLZ(namaState) : null;

  const chunkText = compact ?
    chunkEnc.map(function (chunk) {
      return luaLong(chunk);
    }).join(",") :
    chunkEnc.map(function (chunk) {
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

  const blokHealthAwal =
    "if #" + vOp + "~=#" + vA +
    " or #" + vOp + "~=#" + vB +
    " or #" + vOp + "~=#" + vN +
    " or #" + vChunk + "~=" + chunks.length +
    " then return " + vRem + "(715) end;" +
    "for " + vI + "=1,#" + vChunk + " do " +
    (compact ?
      "if type(" + vChunk + "[" + vI +
      "])~=[[string]] or #" + vChunk + "[" + vI +
      "]==0 or #" + vChunk + "[" + vI +
      "]>" + maksChunkText + " then return " + vRem +
      "(712) end end" :
      "if type(" + vChunk + "[" + vI +
      "])~=[[table]] or #" + vChunk + "[" + vI +
      "]==0 or #" + vChunk + "[" + vI +
      "]>1024 then return " + vRem +
      "(712) end end");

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
    compact ? vChunk + "=" + vChunk :
      "for " + vI + "=1,#" + vChunk + " do " +
      "for " + vJ + "=1,#" + vChunk + "[" + vI +
      "] do " + vChunk + "[" + vI + "][" + vJ +
      "]=" + vXor + "(" + vChunk + "[" + vI +
      "][" + vJ + "]," + kunciChunk + ") end end"
  ].join(";");

  let blokSeed = [
    vKey + "={}",
    vDomain + "=" + luaLong(domainWeb),
    vHash + "=5381",
    "for " + vI + "=1,#" + vDomain + " do " +
      vHash + "=(" + vHash + "*33+string.byte(" +
      vDomain + "," + vI + "))%4294967296 end",
    guardian ?
      "local " + vGenAccess +
      "=(getgenv and getgenv()) or _G;" +
      "local " + vAccess + "=" + vGenAccess +
      " and " + vGenAccess + "[ " +
      luaLong(guardian.keyName) + " ];" +
      "if type(" + vAccess +
      ")~=[[table]] then return " +
      vRem + "(902) end;" +
      "if " + vAccess + ".used then return " +
      vRem + "(903) end;" +
      "if type(" + vAccess +
      ".key)~=[[number]] then return " +
      vRem + "(902) end;" +
      vAccess + ".used=true" :
      vHash + "=" + vHash,
    vSeed + "=" + vXor + "(" +
      share1 + "*65536+" + share2 + "," + share3 + ")",
    guardian ?
      vSeed + "=" + vXor + "(" + vSeed + "," +
      vAccess + ".key);" + vAccess + ".key=nil" :
      vHash + "=" + vHash,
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

  if (opsi && opsi.webKey) {
    blokSeed = [
      vKey + "={}",
      "local " + vGenAccess +
        "=(getgenv and getgenv()) or _G",
      "local " + vAccess + "=" + vGenAccess +
        " and " + vGenAccess + "[ " +
        luaLong(opsi.webKey.keyName) + " ]",
      "if type(" + vAccess +
        ")~=[[table]] then return " +
        vRem + "(902) end",
      "if " + vAccess + ".used then return " +
        vRem + "(903) end",
      "if type(" + vAccess +
        ".key)~=[[number]] then return " +
        vRem + "(902) end",
      vAccess + ".used=true",
      vSeed + "=" + vAccess + ".key%4294967296",
      vAccess + ".key=nil",
      vState + "=" + vSeed,
      "for " + vI + "=1,32 do " +
        vState + "=(" + vState +
        "*1664525+1013904223)%4294967296;" +
        vKey + "[" + vI + "]=math.floor(" +
        vState + "/16777216)%256 end",
      vStream + "=(" +
        vKey + "[1]*37+" + vKey + "[2])%256"
    ].join(";");
  }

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
    vLs0 + "=loadstring or load;" +
    vSc0 + "=string.char;" +
    vTc0 + "=table.concat;" +
    "if islclosure and " + vLs0 + " and " +
    "islclosure(" + vLs0 + ") then " +
    kodeWarn("anti hook") + ";return 0 end;" +
    vTabelCharVM + "={};" +
    "for " + vI + "=0,255 do " +
    vTabelCharVM + "[" + vI + "]=string.char(" +
    vI + ") end;" +
    (compact ?
      vAlpha + "=" + luaLong(alphabet91) + ";" +
      vMap + "={};" +
      "for " + vI + "=1,#" + vAlpha + " do " +
      vMap + "[string.byte(" + vAlpha + "," +
      vI + ")]=" + vI + "-1 end;" +
      vPow + "={1,2,4,8,16,32,64,128,256,512," +
      "1024,2048,4096,8192,16384};" : "") +
    vPc + "=" + posOf[0];

  let arrayHash = 5381;

  [opEnc, aEnc, bEnc, nEnc].forEach(function (list) {
    list.forEach(function (n) {
      arrayHash = (arrayHash * 33 + (n % 1000003)) %
        4294967296;
    });
  });
  chunkEnc.forEach(function (chunk) {
    arrayHash = (arrayHash * 33 + chunk.length) %
      4294967296;
  });

  let keyHash = 5381;

  key.forEach(function (byte) {
    keyHash = (keyHash * 33 + byte) % 4294967296;
  });

  let centHash = 5381;

  [opEnc, aEnc, bEnc, nEnc].forEach(function (list) {
    list.forEach(function (n) {
      centHash = (centHash * 131 + (n % 1000003) +
        (centHash % 251)) % 4294967296;
    });
  });
  chunkEnc.forEach(function (chunk) {
    centHash = (centHash * 131 + chunk.length +
      (centHash % 251)) % 4294967296;
  });

  const tamperShareA = randomSeed();
  const tamperShareB = randomSeed();
  const tamperShareC = randomSeed();
  const streamExpected = (key[0] * 37 + key[1]) % 256;

  const blokAntiTamperAwal = antiTamper ?
    vTamper + "=5381;" +
    "for " + vI + "=1,#" + vOp + " do " +
    vTamper + "=(" + vTamper + "*33+" + vOp +
    "[" + vI + "]%1000003)%4294967296 end;" +
    "for " + vI + "=1,#" + vA + " do " +
    vTamper + "=(" + vTamper + "*33+" + vA +
    "[" + vI + "]%1000003)%4294967296 end;" +
    "for " + vI + "=1,#" + vB + " do " +
    vTamper + "=(" + vTamper + "*33+" + vB +
    "[" + vI + "]%1000003)%4294967296 end;" +
    "for " + vI + "=1,#" + vN + " do " +
    vTamper + "=(" + vTamper + "*33+" + vN +
    "[" + vI + "]%1000003)%4294967296 end;" +
    "for " + vI + "=1,#" + vChunk + " do " +
    vTamper + "=(" + vTamper + "*33+#" + vChunk +
    "[" + vI + "])%4294967296 end;" +
    "if " + vTamper + "~=" + vXor + "(" +
    ((arrayHash ^ tamperShareA) >>> 0) + "," +
    tamperShareA + ") then return " + vRem +
    "(716) end;" +
    vTamper + "=5381;" +
    "for " + vI + "=1,#" + vOp + " do " +
    vTamper + "=(" + vTamper + "*131+" + vOp +
    "[" + vI + "]%1000003+" + vTamper +
    "%251)%4294967296 end;" +
    "for " + vI + "=1,#" + vA + " do " +
    vTamper + "=(" + vTamper + "*131+" + vA +
    "[" + vI + "]%1000003+" + vTamper +
    "%251)%4294967296 end;" +
    "for " + vI + "=1,#" + vB + " do " +
    vTamper + "=(" + vTamper + "*131+" + vB +
    "[" + vI + "]%1000003+" + vTamper +
    "%251)%4294967296 end;" +
    "for " + vI + "=1,#" + vN + " do " +
    vTamper + "=(" + vTamper + "*131+" + vN +
    "[" + vI + "]%1000003+" + vTamper +
    "%251)%4294967296 end;" +
    "for " + vI + "=1,#" + vChunk + " do " +
    vTamper + "=(" + vTamper + "*131+#" + vChunk +
    "[" + vI + "]+" + vTamper +
    "%251)%4294967296 end;" +
    "if " + vTamper + "~=" + vXor + "(" +
    ((centHash ^ tamperShareC) >>> 0) + "," +
    tamperShareC + ") then return " + vRem +
    "(716) end;" +
    vTamper + "=" + acak(1000, 99999) + ";" +
    "if (" + vTamper + "*" + vTamper + "+" +
    vTamper + ")%2~=0 then return " + vRem +
    "(716) end;" +
    "if type(setmetatable)~=[[function]] or " +
    "type(getmetatable)~=[[function]] then " +
    "return " + vRem + "(716) end;" +
    "local " + vTamperInfo +
    "=setmetatable({},{__index=function() " +
    "return 7 end});" +
    "if " + vTamperInfo + ".x~=7 or " +
    "getmetatable(" + vTamperInfo +
    ")==nil then return " + vRem + "(716) end;" +
    "if string.format([[%d]],42)~=[[42]] or " +
    "table.concat({[[a]],[[b]]})~=[[ab]] or " +
    "string.sub([[shield]],2,4)~=[[hie]] then " +
    "return " + vRem + "(716) end;" +
    "if type(loadstring or load)~=[[function]] " +
    "or type(string.char)~=[[function]] " +
    "or type(table.concat)~=[[function]] " +
    "or type(string.byte)~=[[function]] " +
    "or type(table.pack)~=[[function]] then " +
    "return " + vRem + "(716) end" : "";

  const blokAntiTamperAkhir = antiTamper ?
    "if (loadstring or load)~=" + vLs0 +
    " or string.char~=" + vSc0 +
    " or table.concat~=" + vTc0 +
    " then return " + vRem + "(716) end;" +
    "if islclosure and (islclosure(" + vLs0 +
    ") or islclosure(" + vSc0 +
    ") or islclosure(" + vTc0 +
    ")) then return " + vRem + "(716) end;" +
    vTamper + "=5381;" +
    "for " + vI + "=1,#" + vKey + " do " +
    vTamper + "=(" + vTamper + "*33+" + vKey +
    "[" + vI + "])%4294967296 end;" +
    "if " + vTamper + "~=" + vXor + "(" +
    ((keyHash ^ tamperShareB) >>> 0) + "," +
    tamperShareB + ") or " + vStream + "~=" +
    streamExpected + " then return " + vRem +
    "(716) end;" +
    "local " + vTamperFn +
    "=debug and debug.getinfo;" +
    "if type(" + vTamperFn + ")==[[function]] then " +
    "local " + vTamperInfo + "=" + vTamperFn +
    "(" + vLs0 + ",[[S]]);" +
    "if " + vTamperInfo + " and " + vTamperInfo +
    ".what and " + vTamperInfo +
    ".what~=[[C]] then return " + vRem +
    "(716) end;" +
    vTamperInfo + "=" + vTamperFn + "(" + vSc0 +
    ",[[S]]);" +
    "if " + vTamperInfo + " and " + vTamperInfo +
    ".what and " + vTamperInfo +
    ".what~=[[C]] then return " + vRem +
    "(716) end end;" +
    "if getgenv and type(getgenv)~=[[function]] " +
    "then return " + vRem + "(716) end;" +
    "if getrenv and type(getrenv)~=[[function]] " +
    "then return " + vRem + "(716) end;" +
    "if type(getgenv)==[[function]] then " +
    "local " + vTamperFn + "," + vTamperInfo +
    "=pcall(getgenv);" +
    "if not " + vTamperFn + " or type(" +
    vTamperInfo + ")~=[[table]] then return " +
    vRem + "(716) end end;" +
    "if type(getfenv)==[[function]] then " +
    "local " + vTamperFn + "," + vTamperInfo +
    "=pcall(getfenv);" +
    "if not " + vTamperFn + " or type(" +
    vTamperInfo + ")~=[[table]] then return " +
    vRem + "(716) end end;" +
    vTamperFn + "=(loadstring or load)" +
    "([[return 41+1]]);" +
    "if type(" + vTamperFn + ")~=[[function]] or " +
    vTamperFn + "()~=42 then return " + vRem +
    "(716) end;" +
    "if type(coroutine)~=[[table]] or " +
    "type(coroutine.create)~=[[function]] or " +
    "type(math.floor)~=[[function]] or " +
    "math.floor(7/2)~=3 then return " + vRem +
    "(716) end" : "";

  const vKode = namaBaru(namaState);
  const vIsi  = namaBaru(namaState);
  const vOut  = namaBaru(namaState);
  const vBase = namaBaru(namaState);
  const vPos  = namaBaru(namaState);
  const vK    = namaBaru(namaState);
  const vC    = namaBaru(namaState);
  const vByte = namaBaru(namaState);
  const vAcc = namaBaru(namaState);
  const vBits = namaBaru(namaState);
  const vVal = namaBaru(namaState);
  const vDone = namaBaru(namaState);
  const vD = namaBaru(namaState);

  function emitCompact() {
    return vDone + "=" + vDone + "+1;" +
      "local " + vPos + "=" + vBase + "+" +
      vDone + ";" +
      "local " + vK + "=" + vKey + "[(" +
      vPos + "-1)%32+1];" +
      "local " + vByte + "=(" +
      vC + "-" + vK + "-" + vPos + "*17-" +
      vStream + ")%256;" +
      vStream + "=(" + vStream + "*33+" +
      vC + "+" + vK + ")%256;" +
      vR + "[2]=(" + vR + "[2]*33+" +
      vByte + ")%4294967296;" +
      vOut + "[#" + vOut + "+1]=" +
      vTabelCharVM + "[" + vByte + "]";
  }

  const blokDecrypt = compact ?
    "elseif " + vKode + "==" + opcode.decrypt +
    " then " +
    "local " + vIsi + "=" + vChunk + "[" +
    vA + "[" + vPc + "]];" +
    "if type(" + vIsi + ")~=[[string]] or #" +
    vIsi + "==0 or #" + vIsi + ">" +
    maksChunkText + " then " +
    vRem + "(712) else " +
    "local " + vOut + "={};" +
    "local " + vBase + "=(" +
    vA + "[" + vPc + "]-1)*" + ukuranChunk + ";" +
    "local " + vDone + "=0;" +
    "local " + vAcc + "=0;" +
    "local " + vBits + "=0;" +
    "local " + vVal + "=-1;" +
    "for " + vI + "=1,#" + vIsi + " do " +
    "local " + vD + "=" + vMap +
    "[string.byte(" + vIsi + "," + vI + ")];" +
    "if " + vD + "==nil then " + vRem +
    "(712) elseif " + vVal + "<0 then " +
    vVal + "=" + vD + " else " +
    vVal + "=" + vVal + "+" + vD + "*91;" +
    vAcc + "=" + vAcc + "+" + vVal + "*" +
    vPow + "[" + vBits + "+1];" +
    "if " + vVal + "%8192>88 then " +
    vBits + "=" + vBits + "+13 else " +
    vBits + "=" + vBits + "+14 end;" +
    "while " + vBits + ">=8 do " +
    "local " + vC + "=" + vAcc + "%256;" +
    vAcc + "=math.floor(" + vAcc + "/256);" +
    vBits + "=" + vBits + "-8;" +
    emitCompact() + " end;" +
    vVal + "=-1 end end;" +
    "if " + vVal + ">=0 then " +
    "local " + vC + "=(" + vAcc + "+" + vVal +
    "*" + vPow + "[" + vBits + "+1])%256;" +
    emitCompact() + " end;" +
    vR + "[" + vB + "[" + vPc + "]]=" +
    "table.concat(" + vOut + ");" +
    vPc + "=" + vN + "[" + vPc + "] end " :
    "elseif " + vKode + "==" + opcode.decrypt +
    " then " +
    "local " + vIsi + "=" + vChunk + "[" +
    vA + "[" + vPc + "]];" +
    "if type(" + vIsi + ")~=[[table]] or #" +
    vIsi + "==0 or #" + vIsi + ">1024 then " +
    vRem + "(712) else " +
    "local " + vOut + "={};" +
    "local " + vBase + "=(" +
    vA + "[" + vPc + "]-1)*1024;" +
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
    vOut + "[#" + vOut + "+1]=" +
    vTabelCharVM + "[" + vByte + "] end;" +
    vR + "[" + vB + "[" + vPc + "]]=" +
    "table.concat(" + vOut + ");" +
    vPc + "=" + vN + "[" + vPc + "] end ";

  const blokPcStep =
    vLangkah + "=" + vLangkah + "+1;" +
    "if " + vLangkah + ">" + vBatas +
    " then " + vRem + "(711) " +
    "elseif type(" + vPc + ")~=[[number]] or " +
    vPc + "<1 or " + vPc + ">#" + vOp +
    " then " + vRem + "(715) " +
    "else " +
    "local " + vKode + "=" + vOp + "[" + vPc + "];" +
    "if " + vKode + "==" + opcode.init + " then " +
    "if " + vA + "[" + vPc + "]~=5381 then " +
    vRem + "(715) else " +
    vR + "[2]=" + vA + "[" + vPc + "];" +
    vR + "[1]=[[]];" +
    vPc + "=" + vN + "[" + vPc + "] end " +
    blokDecrypt +
    "elseif " + vKode + "==" + opcode.concat +
    " then " +
    "if type(" + vR + "[" + vA + "[" + vPc +
    "]])~=[[string]] or type(" + vR + "[" +
    vB + "[" + vPc + "]])~=[[string]] then " +
    vRem + "(713) else " +
    vR + "[" + vA + "[" + vPc + "]]=" +
    vR + "[" + vA + "[" + vPc + "]].." +
    vR + "[" + vB + "[" + vPc + "]];" +
    vPc + "=" + vN + "[" + vPc + "] end " +
    "elseif " + vKode + "==" + opcode.fake +
    " then " +
    vR + "[9]=(" + vR + "[9] or 0)+" +
    vA + "[" + vPc + "];" +
    vPc + "=" + vN + "[" + vPc + "] " +
    "elseif " + vKode + "==" + opcode.check +
    " then " +
    "if " + vR + "[2]~=" + vA + "[" + vPc +
    "] then " + vRem + "(701) " +
    "else " + vPc + "=" + vN + "[" + vPc +
    "] end " +
    "elseif " + vKode + "==" + opcode.load +
    " then " +
    "if (loadstring or load)~=" + vLs0 + " or " +
    "string.char~=" + vSc0 + " or " +
    "table.concat~=" + vTc0 + " then " +
    kodeWarn("anti hook") + ";return 0 end;" +
    "if type(" + vR + "[" + vB + "[" + vPc +
    "]])~=[[string]] then " + vRem + "(713) " +
    "else " +
    (pakaiCompress ?
      vR + "[" + vB + "[" + vPc + "]]=" +
      decompVM.nama + "(" + vR + "[" + vB +
      "[" + vPc + "]]);" : "") +
    "local " + vDecoy + "=" + vLs0 + "(" +
    luaLong(
      "local a={10,20,30};local b=0;" +
      "for i=1,#a do b=b+a[i] end;return b"
    ) + ");" +
    "if " + vDecoy + " then pcall(" +
    vDecoy + ") end;" +
    vR + "[" + vA + "[" + vPc + "]]=" +
    vLs0 + "(" +
    vR + "[" + vB + "[" + vPc + "]]);" +
    "if not " + vR + "[" + vA + "[" + vPc +
    "]] then " + vRem + "(703) " +
    "else " + vPc + "=" + vN + "[" + vPc +
    "] end end " +
    "elseif " + vKode + "==" + opcode.call +
    " then " +
    "if type(" + vR + "[" + vB + "[" + vPc +
    "]])~=[[function]] then " + vRem + "(713) " +
    "else " +
    "local " + vGenFreeze +
    "=(getgenv and getgenv()) or _G;" +
    "local " + vFreezeTbl + "=" + vGenFreeze +
    " and " + vGenFreeze + "[ " +
    luaLong(freezeKey) + " ];" +
    "if type(" + vFreezeTbl +
    ")==[[table]] then " + vFreezeTbl +
    ".done=true end;" +
    vCalling + "=true;" +
    vR + "[" + vA + "[" + vPc + "]]=" +
    (stateArg ?
      "table.pack(" + vR + "[" + vB + "[" + vPc +
      "]](" + vStateArg +
      ",(table.unpack or unpack)(" +
      vArgs + ",1," + vArgs + ".n)));" :
      "table.pack(" + vR + "[" + vB + "[" + vPc +
      "]]((table.unpack or unpack)(" +
      vArgs + ",1," + vArgs + ".n)));") +
    vCalling + "=false;" +
    vPc + "=" + vN + "[" + vPc + "] end " +
    "elseif " + vKode + "==" + opcode.return +
    " then " +
    "if type(" + vR + "[" + vA + "[" + vPc +
    "]])~=[[table]] then " + vRem + "(713) " +
    "else " +
    vRet + "=" + vR + "[" + vA + "[" + vPc + "]];" +
    vPc + "=0 end " +
    "elseif " + vKode + "==" + opcode.fail +
    " then " + vRem + "(702) " +
    "else " + vRem + "(705) end end";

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
  const blokTranslateVMDef =
    vTranslateVMFn + "=function() " +
    blokTranslateVM + " end";

  const parts = [];

  parts.push(xor.code);
  parts.push("local " + vArgs + "=table.pack(...)");

  if (stateArg) {
    parts.push(
      "local " + vStateArg + "=" + vArgs + "[1];" +
      "table.remove(" + vArgs + ",1);" +
      vArgs + ".n=" + vArgs + ".n-1"
    );
  }

  parts.push(
    "local " + [
      vR, vOp, vA, vB, vN, vChunk, vKey, vDomain
    ].join(",")
  );
  parts.push(
    "local " + [
      vHash, vSeed, vState, vStream,
      vPc, vI, vJ, vRet, vLs0, vSc0, vTc0,
      vRem, vSehat, vLangkah, vBatas,
      vCalling, vTabelCharVM, vTamper, vTranslateVMFn,
      vMap, vPow, vAlpha
    ].join(",") +
    (pakaiCompress ? "," + decompVM.nama : "")
  );
  const jumlahJunkVM = (opsi &&
      Number.isInteger(opsi.junkCount))
    ? opsi.junkCount
    : ((opsi && opsi.junkSkala)
      ? jumlahJunkSkala(opsi.junkSkala, 8, 8192, 110)
      : jumlahJunkSkala(bytes.length, 8, 2048, 48)
    ) + junkBoost;
  const junkListVM = buatJunkFuse(
    namaState, vXor, jumlahJunkVM,
    Math.min(
      (opsi && opsi.junkSkalaCap) ||
        (opsi && opsi.junkSkala) || bytes.length,
      16384
    )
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

  if (antiTamper) {
    blokListVM.push(blokAntiTamperAwal);
  }

  blokListVM.push(blokHealthAwal);
  blokListVM.push(blokDecodeArray);
  blokListVM.push(blokSeed);
  blokListVM.push(blokCheck);

  if (antiTamper) {
    blokListVM.push(blokAntiTamperAkhir);
  }

  blokListVM.push(
    "if " + vTranslateVMFn + "() == 0 then " +
    "return 0 end"
  );

  grupJunkVM.slice(tengahJunkVM).forEach(
    function (grup) {
      blokListVM.push(grup);
    }
  );
  if (pakaiCompress) {
    parts.push(decompVM.code);
  }

  parts.push(blokTranslateVMDef);
  parts.push(
    vRem + "=function(" + vRemKode + ") " +
    vSehat + "=0;" +
    vPc + "=0;" +
    vR + "={};" +
    vChunk + "=nil;" +
    vKey + "=nil;" +
    vStream + "=0;" +
    "if warn then warn([[[LuauShield] LS-]].." +
    vRemKode + ") end;" +
    "return 0 end;" +
    vSehat + "=100;" +
    vLangkah + "=0;" +
    vBatas + "=" + (logical.length + 8) + ";" +
    vCalling + "=false"
  );
  parts.push(
    "local " + vOkVM + "," + vErrVM +
    "=pcall(function() " +
    buatCFF(
      namaState, vXor, blokListVM, bytes.length
    ) +
    " end);" +
    "if not " + vOkVM + " then " +
    "if " + vCalling + " then error(" +
    vErrVM + ",0) " +
    "else " + vRem + "(714) end end"
  );
  parts.push(
    "if " + vRet + " then return " +
    "(table.unpack or unpack)(" +
    vRet + ",1," + vRet + ".n) end"
  );
  parts.push("return nil");

  return ubahNumberHex(parts.join(";") + ";");
}

function buatGuardian(
  guardian, namaState, vXor, vGen, vState
) {
  const uncList = [
    "identifyexecutor", "getgenv", "getrenv",
    "gethui", "getreg", "getgc", "getinstances",
    "getnilinstances", "getscripts",
    "getloadedmodules", "getconnections",
    "getcallingscript", "gethiddenproperty",
    "sethiddenproperty", "isscriptable",
    "setscriptable", "getthreadidentity",
    "setthreadidentity", "getnamecallmethod",
    "setnamecallmethod", "hookfunction",
    "hookmetamethod", "newcclosure", "checkcaller",
    "cloneref", "compareinstances", "islclosure",
    "iscclosure", "fireclickdetector",
    "fireproximityprompt", "firetouchinterest",
    "getcustomasset", "readfile", "writefile",
    "isfile", "listfiles", "makefolder",
    "setclipboard", "queue_on_teleport", "loadstring"
  ];
  const suncList = [
    "gethui", "getgenv", "getrenv", "getsenv",
    "getreg", "getgc", "getinstances",
    "getnilinstances", "getscripts",
    "getloadedmodules", "getconnections",
    "getcallingscript", "gethiddenproperty",
    "sethiddenproperty", "hookfunction",
    "hookmetamethod", "newcclosure", "checkcaller",
    "cloneref", "compareinstances"
  ];
  const allowList = [
    "solara", "xeno", "velocity", "swift", "bunni",
    "awp", "krnl", "fluxus", "synapse", "scriptware",
    "script-ware", "sentinel", "evon", "argon",
    "wave", "potassium", "seliware", "volt",
    "ronix", "cryptic"
  ];

  function luaList(list) {
    return "{" + list.map(function (nama) {
      return luaLong(nama);
    }).join(",") + "}";
  }

  const vExeName = namaBaru(namaState);
  const vOkId = namaBaru(namaState);
  const vNamaId = namaBaru(namaState);
  const vUncList = namaBaru(namaState);
  const vSuncList = namaBaru(namaState);
  const vAllowList = namaBaru(namaState);
  const vHitung = namaBaru(namaState);
  const vList = namaBaru(namaState);
  const vAda = namaBaru(namaState);
  const vNamaFn = namaBaru(namaState);
  const vFnCek = namaBaru(namaState);
  const vSkorUnc = namaBaru(namaState);
  const vSkorSunc = namaBaru(namaState);
  const vExeLower = namaBaru(namaState);
  const vAllow = namaBaru(namaState);
  const vLolos = namaBaru(namaState);
  const vVkey = namaBaru(namaState);
  const vI = namaBaru(namaState);

  return "local " + vExeName + "=[[]];" +
    "if type(identifyexecutor)==[[function]] then " +
    "local " + vOkId + "," + vNamaId +
    "=pcall(identifyexecutor);" +
    "if " + vOkId + " and type(" + vNamaId +
    ")==[[string]] then " + vExeName + "=" +
    vNamaId + " end end;" +
    "if " + vExeName + "==[[]] and " +
    "type(getexecutorname)==[[function]] then " +
    "local " + vOkId + "," + vNamaId +
    "=pcall(getexecutorname);" +
    "if " + vOkId + " and type(" + vNamaId +
    ")==[[string]] then " + vExeName + "=" +
    vNamaId + " end end;" +
    "local " + vUncList + "=" + luaList(uncList) + ";" +
    "local " + vSuncList + "=" +
    luaList(suncList) + ";" +
    "local " + vAllowList + "=" +
    luaList(allowList) + ";" +
    "local " + vHitung + "=function(" + vList + ") " +
    "local " + vAda + "=0;" +
    "for " + vI + "=1,#" + vList + " do " +
    "local " + vNamaFn + "=" + vList +
    "[" + vI + "];" +
    "local " + vFnCek + "=(" + vGen + " and " +
    vGen + "[" + vNamaFn + "]) or _G[" +
    vNamaFn + "];" +
    "if type(" + vFnCek +
    ")==[[function]] then " + vAda + "=" +
    vAda + "+1 end end;" +
    "return math.floor(" + vAda + "*100/#" +
    vList + ") end;" +
    "local " + vSkorUnc + "=" + vHitung +
    "(" + vUncList + ");" +
    "local " + vSkorSunc + "=" + vHitung +
    "(" + vSuncList + ");" +
    "local " + vExeLower + "=string.lower(" +
    vExeName + ");" +
    "local " + vAllow + "=false;" +
    "for " + vI + "=1,#" + vAllowList + " do " +
    "if string.find(" + vExeLower + "," +
    vAllowList + "[" + vI + "],1,true) then " +
    vAllow + "=true end end;" +
    "local " + vLolos + "=(" + vSkorUnc +
    ">=90 and " + vSkorSunc + ">=90) or (" +
    vAllow + " and " + vSkorUnc + ">=85 and " +
    vSkorSunc + ">=85);" +
    "if not " + vLolos + " then " +
    kodeWarn("guardian tolak") + ";return 0 end;" +
    "local " + vVkey + "=5381;" +
    "for " + vI + "=1,#" + vExeLower + " do " +
    vVkey + "=(" + vVkey + "*33+string.byte(" +
    vExeLower + "," + vI + "))%4294967296 end;" +
    vVkey + "=(" + vVkey + "*33+" + vSkorUnc +
    "*100+" + vSkorSunc + ")%4294967296;" +
    vState + ".vkey=" + vVkey + ";" +
    vState + ".unc=" + vSkorUnc + ";" +
    vState + ".sunc=" + vSkorSunc + ";" +
    "if " + vGen + " then " + vGen + "[ " +
    luaLong(guardian.keyName) + " ]={key=" +
    xorAngka(vXor, guardian.share) + ",vkey=" +
    vVkey + ",used=false} end;";
}


function buatCFVMF(src, opsi) {
  const namaState = { n: 0, pakai: new Set() };
  const xor = buatXor(namaState);
  const vXor = xor.nama;
  const pakaiCompress = !!(opsi && opsi.compress);
  const bytesAsli =
    Array.from(new TextEncoder().encode(src));
  const bytes = pakaiCompress ?
    compressLZ(bytesAsli) : bytesAsli;
  const seedLabelCF = teksAcak(10);
  const labelCF = teksAcak(12);
  const secretCF = lsSha256(
    lsTeksKeBytes(seedLabelCF)
      .concat([0], lsTeksKeBytes(String(opsi.seed)))
  );
  const paketCF = lsSegel(secretCF, labelCF, bytes);
  const testCF = lsBuka(secretCF, labelCF, paketCF);

  if (!testCF || testCF.join(",") !== bytes.join(",")) {
    throw new Error("CFVMF test failed");
  }

  const ukuranChunk = 1024;
  const chunks = [];

  for (let i = 0; i < paketCF.cipher.length;
       i += ukuranChunk) {
    chunks.push(
      paketCF.cipher.slice(i, i + ukuranChunk)
    );
  }

  if (chunks.length === 0) {
    chunks.push("");
  }

  const jumlahFake = (opsi.pakaiJunk &&
      !pakaiCompress) ?
    Math.max(2, Math.min(8,
      Math.ceil(chunks.length / 2))) : 1;
  const urutan = [];

  chunks.forEach(function (_, i) {
    urutan.push({ jenis: "blok", index: i + 1 });

    if ((i + 1) % 2 === 0 &&
        i + 1 < chunks.length &&
        urutan.filter(function (u) {
          return u.jenis === "fake";
        }).length < jumlahFake) {
      urutan.push({ jenis: "fake", index: i + 1 });
    }
  });

  while (urutan.filter(function (u) {
    return u.jenis === "fake";
  }).length < jumlahFake) {
    urutan.splice(
      Math.max(0, urutan.length - 1), 0,
      { jenis: "fake", index: 0 }
    );
  }

  const pakaiId = new Set();

  function idBaru() {
    let id = acak(0x10000, 0xfffff);

    while (pakaiId.has(id)) {
      id = acak(0x10000, 0xfffff);
    }

    pakaiId.add(id);
    return id;
  }

  urutan.forEach(function (u) {
    u.id = idBaru();
  });

  const doneId = idBaru();

  urutan.forEach(function (u, i) {
    u.next = i + 1 < urutan.length ?
      urutan[i + 1].id : doneId;
  });

  const vArgs = namaBaru(namaState);
  const vStateArg = namaBaru(namaState);
  const vGen = namaBaru(namaState);
  const vEntry = namaBaru(namaState);
  const vSeed = namaBaru(namaState);
  const vSeedHash = namaBaru(namaState);
  const vSeedText = namaBaru(namaState);
  const vKey = namaBaru(namaState);
  const vStream = namaBaru(namaState);
  const vOut = namaBaru(namaState);
  const vHash = namaBaru(namaState);
  const vState = namaBaru(namaState);
  const vStep = namaBaru(namaState);
  const vFn = namaBaru(namaState);
  const vErr = namaBaru(namaState);
  const vRet = namaBaru(namaState);
  const vMap = namaBaru(namaState);
  const vPow = namaBaru(namaState);
  const vAlpha = namaBaru(namaState);
  const vTabChar = namaBaru(namaState);
  const vChunk = namaBaru(namaState);
  const vDecrypt = namaBaru(namaState);
  const vI = namaBaru(namaState);
  const vH = namaBaru(namaState);
  const vText = namaBaru(namaState);
  const vCrypto = namaBaru(namaState);
  const vNonce = namaBaru(namaState);
  const vTag = namaBaru(namaState);
  const decompCF = pakaiCompress ?
    buatDecompressLZ(namaState) : null;

  const vIdx = namaBaru(namaState);
  const vIsi = namaBaru(namaState);
  const vBase = namaBaru(namaState);
  const vDone = namaBaru(namaState);
  const vAcc = namaBaru(namaState);
  const vBits = namaBaru(namaState);
  const vVal = namaBaru(namaState);
  const vD = namaBaru(namaState);
  const vC = namaBaru(namaState);
  const vPos = namaBaru(namaState);
  const vK = namaBaru(namaState);
  const vByte = namaBaru(namaState);

  function emitCF() {
    return vDone + "=" + vDone + "+1;" +
      "local " + vPos + "=" + vBase + "+" +
      vDone + ";" +
      "local " + vK + "=" + vKey + "[(" +
      vPos + "-1)%32+1];" +
      "local " + vByte + "=(" + vC + "-" + vK +
      "-" + vPos + "*17-" + vStream + ")%256;" +
      vStream + "=(" + vStream + "*33+" + vC +
      "+" + vK + ")%256;" +
      vHash + "=(" + vHash + "*33+" + vByte +
      ")%4294967296;" +
      vOut + "[#" + vOut + "+1]=" +
      vTabChar + "[" + vByte + "]";
  }

  const blokDecrypt =
    vDecrypt + "=function(" + vIdx + ") " +
    vOut + "[#" + vOut + "+1]=" + vChunk +
    "[" + vIdx + "] end";

  const cabang = urutan.slice();

  for (let i = cabang.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = cabang[i];

    cabang[i] = cabang[j];
    cabang[j] = tmp;
  }

  const blokCabang = cabang.map(function (u, i) {
    const awal = i === 0 ? "if " : "elseif ";
    let isi;

    if (u.jenis === "blok") {
      isi = vDecrypt + "(" + u.index + ");";
    } else {
      const vFake = namaBaru(namaState);
      const vFakeFn = namaBaru(namaState);
      const angkaFake = acak(3, 97);

      isi = "do local " + vFake + "=" +
        acak(10, 999) + ";" +
        "local " + vFakeFn + "=function(" +
        vFake + ") return " + vFake + "+" +
        angkaFake + " end;" +
        vFake + "=" + vFakeFn + "(" + vFake +
        ") end;";
    }

    return awal + vState + "==" + u.id +
      " then " + isi + vState + "=" + u.next + " ";
  }).join("");


  const parts = [];

  parts.push(xor.code);
  parts.push("local " + vArgs + "=table.pack(...)");
  parts.push(
    "local " + vStateArg + "=" + vArgs + "[1];" +
    "table.remove(" + vArgs + ",1);" +
    vArgs + ".n=" + vArgs + ".n-1"
  );
  parts.push(
    "local " + [
      vGen, vEntry, vSeed, vSeedHash, vSeedText,
      vKey, vStream, vOut, vHash, vState, vStep,
      vFn, vErr, vRet, vMap, vPow, vAlpha,
      vTabChar, vChunk, vDecrypt, vText,
      vCrypto, vNonce, vTag
    ].join(",") +
    (pakaiCompress ? "," + decompCF.nama : "")
  );

  if (pakaiCompress) {
    parts.push(decompCF.code);
  }

  parts.push(
    vCrypto + "=(function() " +
    buatCryptoLua() +
    " end)()"
  );
  parts.push(
    vGen + "=(getgenv and getgenv()) or _G;" +
    vEntry + "=" + vGen + " and " + vGen + "[ " +
    luaLong(opsi.keyName) + " ];" +
    "if type(" + vEntry + ")~=[[table]] or " +
    vEntry + ".used or type(" + vEntry +
    ".key)~=[[number]] then " +
    kodeWarn("cfvmf key") + ";return 0 end;" +
    vEntry + ".used=true;" +
    vSeed + "=" + vEntry + ".key;" +
    vEntry + ".key=nil;" +
    vSeedText + "=string.format([[%.0f]]," +
    vSeed + ");" +
    vKey + "=" + vCrypto + "[1](" +
    luaLong(seedLabelCF) +
    "..string.char(0).." + vSeedText + ");" +
    vOut + "={};" +
    vNonce + "=" + luaLong(paketCF.nonce) + ";" +
    vTag + "=" + luaLong(paketCF.tag) + ";" +
    vChunk + "={" + chunks.map(function (chunk) {
      return luaLong(chunk);
    }).join(",") + "}"
  );
  parts.push(blokDecrypt);
  parts.push(
    vState + "=" + urutan[0].id + ";" +
    vStep + "=0;" +
    "while " + vState + "~=" + doneId + " do " +
    vStep + "=" + vStep + "+1;" +
    "if " + vStep + ">" + (urutan.length + 5) +
    " then " + kodeWarn("cfvmf state") +
    ";return 0 end;" +
    blokCabang +
    "else " + kodeWarn("cfvmf state") +
    ";return 0 end end;" +
    vText + "=" + vCrypto + "[2](" + vKey +
    "," + luaLong(labelCF) + "," + vNonce +
    ",table.concat(" + vOut + ")," + vTag + ");" +
    "if not " + vText + " then " +
    kodeWarn("cfvmf checksum") + ";return 0 end;" +
    (pakaiCompress ?
      vText + "=" + decompCF.nama + "(" +
      vText + ");" : "") +
    vFn + "," + vErr + "=(loadstring or load)(" +
    vText + ");" +
    "if not " + vFn + " then " +
    kodeWarn("cfvmf load") + ";return 0 end;" +
    vRet + "=table.pack(" + vFn + "(" +
    vStateArg + ",(table.unpack or unpack)(" +
    vArgs + ",1," + vArgs + ".n)))"
  );
  parts.push(
    "if " + vRet + " then return " +
    "(table.unpack or unpack)(" + vRet +
    ",1," + vRet + ".n) end"
  );
  parts.push("return nil");

  const code = parts.join(";") + ";";

  return code;
}

function buatLoaderVM(
  buildId, secretHash, pakaiState, freezeKey, guardian,
  skalaVM, opsi
) {
  freezeKey = freezeKey || teksAcak(18);
  const namaState = {
    n: 0,
    pakai: new Set(["Vvar"])
  };
  const xor = buatXor(namaState);
  const vXor = xor.nama;
  const vArgs = namaBaru(namaState);
  const vRet = namaBaru(namaState);
  const vState = namaBaru(namaState);
  const vLs0 = namaBaru(namaState);
  const vHg0 = namaBaru(namaState);
  const vSc0 = namaBaru(namaState);
  const vTc0 = namaBaru(namaState);
  const vHashFn = namaBaru(namaState);
  const vFetchFn = namaBaru(namaState);
  const vDecryptFn = namaBaru(namaState);
  const vAntiFn = namaBaru(namaState);
  const vP1 = namaBaru(namaState);
  const vP2 = namaBaru(namaState);
  const vH = namaBaru(namaState);
  const vI = namaBaru(namaState);
  const vJ = namaBaru(namaState);
  const vKey = namaBaru(namaState);
  const vStream = namaBaru(namaState);
  const vOut = namaBaru(namaState);
  const vPos = namaBaru(namaState);
  const vByte = namaBaru(namaState);
  const vK = namaBaru(namaState);
  const vChar = namaBaru(namaState);
  const vRes = namaBaru(namaState);
  const vOk = namaBaru(namaState);
  const vData = namaBaru(namaState);
  const vSecret = namaBaru(namaState);
  const vNonce = namaBaru(namaState);
  const vPartCount = namaBaru(namaState);
  const vParts = namaBaru(namaState);
  const vStateHash = namaBaru(namaState);
  const vStep = namaBaru(namaState);
  const vProof = namaBaru(namaState);
  const vSplit1 = namaBaru(namaState);
  const vSplit2 = namaBaru(namaState);
  const vNext = namaBaru(namaState);
  const vSeed = namaBaru(namaState);
  const vEnc = namaBaru(namaState);
  const vPlain = namaBaru(namaState);
  const vFn = namaBaru(namaState);
  const vDecoy = namaBaru(namaState);
  const vTabelCharLoader = namaBaru(namaState);
  const vFreezeState = namaBaru(namaState);
  const vGenFreeze = namaBaru(namaState);
  const vSpawn = namaBaru(namaState);
  const vMulaiFreeze = namaBaru(namaState);
  const vDeadline = namaBaru(namaState);
  const vSudahUnfreeze = namaBaru(namaState);
  const vRunId = namaBaru(namaState);
  const vVkeyRun = namaBaru(namaState);
  const vWebSeed = namaBaru(namaState);
  const vGenKey = namaBaru(namaState);
  const vCfSeed = namaBaru(namaState);

  const share1 = randomSeed();
  const share2 = (secretHash ^ share1) >>> 0;
  const baseUrl = "https://" + domainWeb +
    "/api/session?id=" + buildId;
  let vmEmbed = "";

  if (opsi && opsi.vmCode) {
    const potongVM = [];

    for (let i = 0; i < opsi.vmCode.length; i += 60000) {
      potongVM.push(opsi.vmCode.slice(i, i + 60000));
    }

    const urutanVM = potongVM.map(function (_, i) {
      return i;
    });

    for (let i = urutanVM.length - 1; i > 0; i--) {
      const j = acak(0, i);
      const tmp = urutanVM[i];

      urutanVM[i] = urutanVM[j];
      urutanVM[j] = tmp;
    }

    vmEmbed = urutanVM.map(function (i) {
      return "Vvar[" + (i + 1) + "]=" +
        luaLong(potongVM[i]);
    }).join(";") + ";";
  }

  let blokFetchCF = "";

  if (opsi && opsi.cfKey) {
    const cfShare1 = randomSeed();
    const cfShare2 =
      (opsi.cfKey.secretHash ^ cfShare1) >>> 0;
    const cfBaseUrl = "https://" + domainWeb +
      "/api/session?id=" + opsi.cfKey.id;

    blokFetchCF =
      vSecret + "=" + vXor + "(" +
      cfShare1 + "," + cfShare2 + ");" +
      vProof + "=" + vHashFn + "(" +
      "string.format([[%.0f]]," + vSecret +
      ")..[[|]].." + luaLong(opsi.cfKey.id) +
      "..[[|0|start|]]..string.format([[%.0f]]," +
      vVkeyRun + "));" +
      vRes + "=" + vFetchFn + "(" +
      luaLong(cfBaseUrl + "&step=0&proof=") +
      "..string.format([[%.0f]]," + vProof +
      ")..[[&vkey=]]..string.format([[%.0f]]," +
      vVkeyRun + "));" +
      "if not " + vRes + " or " + vRes +
      "==[[gone]] then " +
      kodeWarn("cfvmf challenge") + ";return 0 end;" +
      vSplit1 + "=string.find(" + vRes +
      ",string.char(10),1,true);" +
      "if not " + vSplit1 + " then " +
      kodeWarn("cfvmf challenge") + ";return 0 end;" +
      vSplit2 + "=string.find(" + vRes +
      ",string.char(10)," + vSplit1 + "+1,true);" +
      "if not " + vSplit2 + " then " +
      kodeWarn("cfvmf challenge") + ";return 0 end;" +
      vNonce + "=string.sub(" + vRes + ",1," +
      vSplit1 + "-1);" +
      vPartCount + "=tonumber(string.sub(" +
      vRes + "," + vSplit1 + "+1," + vSplit2 +
      "-1));" +
      vRunId + "=string.sub(" + vRes + "," +
      vSplit2 + "+1);" +
      "if not " + vPartCount + " or " + vRunId +
      "==[[]] then " +
      kodeWarn("cfvmf challenge") + ";return 0 end;" +
      vParts + "={};" +
      vStateHash + "=[[start]];" +
      "for " + vStep + "=1," + vPartCount + " do " +
      vProof + "=" + vHashFn + "(" +
      "string.format([[%.0f]]," + vSecret +
      ")..[[|]].." + vNonce + "..[[|]].." +
      vStep + "..[[|]].." + vStateHash +
      "..[[|]]..string.format([[%.0f]]," +
      vVkeyRun + "));" +
      vRes + "=" + vFetchFn + "(" +
      luaLong(cfBaseUrl + "&step=") + ".." +
      vStep + "..[[&run=]].." + vRunId +
      "..[[&nonce=]].." + vNonce +
      "..[[&proof=]]..string.format([[%.0f]]," +
      vProof + "));" +
      "if not " + vRes + " or " + vRes +
      "==[[gone]] then " +
      kodeWarn("cfvmf session part") +
      ";return 0 end;" +
      "local " + vSplit1 + "=string.find(" +
      vRes + ",string.char(10),1,true);" +
      "local " + vSplit2 + "=" + vSplit1 +
      " and string.find(" + vRes +
      ",string.char(10)," + vSplit1 + "+1,true);" +
      "if not " + vSplit1 + " or not " +
      vSplit2 + " then " +
      kodeWarn("cfvmf session part") +
      ";return 0 end;" +
      "local " + vNext + "=string.sub(" +
      vRes + ",1," + vSplit1 + "-1);" +
      "local " + vSeed + "=tonumber(string.sub(" +
      vRes + "," + vSplit1 + "+1," + vSplit2 +
      "-1));" +
      "local " + vEnc + "=string.sub(" +
      vRes + "," + vSplit2 + "+1);" +
      "if not " + vSeed + " then " +
      kodeWarn("cfvmf session part") +
      ";return 0 end;" +
      "local " + vPlain + "=" + vDecryptFn +
      "(" + vSeed + "," + vEnc + ");" +
      vParts + "[#" + vParts + "+1]=" +
      vPlain + ";" +
      vStateHash + "=string.format([[%.0f]]," +
      vHashFn + "(" + vPlain + "));" +
      vNonce + "=" + vNext + " end;" +
      "local " + vCfSeed +
      "=tonumber(table.concat(" + vParts + "));" +
      "if not " + vCfSeed + " then " +
      kodeWarn("cfvmf session key") +
      ";return 0 end;" +
      "if " + vGenKey + " then " + vGenKey +
      "[ " + luaLong(opsi.cfKey.keyName) +
      " ]={key=" + vCfSeed + ",used=false} end;";
  }

  let blokMain =
    vLs0 + "=loadstring or load;" +
    vHg0 + "=game and game.HttpGet;" +
    vSc0 + "=string.char;" +
    vTc0 + "=table.concat;" +
    "if islclosure and " + vLs0 + " and " +
    "islclosure(" + vLs0 + ") then " +
    kodeWarn("anti hook") + ";return 0 end;" +
    "if islclosure and " + vHg0 + " and " +
    "islclosure(" + vHg0 + ") then " +
    kodeWarn("anti hook") + ";return 0 end;" +

    (guardian ?
      buatGuardian(
        Array.isArray(guardian) ? guardian[0] : guardian,
        namaState, vXor, vGenFreeze, vState
      ) +
      (Array.isArray(guardian) ?
        guardian.slice(1).map(function (g) {
          return "if " + vGenFreeze + " then " +
            vGenFreeze + "[ " + luaLong(g.keyName) +
            " ]={key=" + xorAngka(vXor, g.share) +
            ",vkey=" + vState + ".vkey,used=false} end;";
        }).join("") : "") : "");

  const blokTranslateLoader =
    vAntiFn + "=function() " +
    "if (loadstring or load)~=" + vLs0 +
    " then return false end;" +
    "if game and game.HttpGet~=" + vHg0 +
    " then return false end;" +
    "if string.char~=" + vSc0 + " or " +
    "table.concat~=" + vTc0 +
    " then return false end;" +
    "local " + vDecoy + "=" + acak(1000, 99999) + ";" +
    "if (" + vDecoy + "*" + vDecoy + "+" + vDecoy +
    ")%2~=0 then return false end;" +
    "if type(setmetatable)~=[[function]] then " +
    "return false end;" +
    vDecoy + "=setmetatable({},{__index=function() " +
    "return 7 end});" +
    "if " + vDecoy + ".x~=7 then return false end;" +
    vDecoy + "=(loadstring or load)([[return 41+1]]);" +
    "if type(" + vDecoy + ")~=[[function]] or " +
    vDecoy + "()~=42 then return false end;" +
    "if string.format([[%d]],42)~=[[42]] then " +
    "return false end;" +
    "return true end;" +

    vHashFn + "=function(" + vP1 + ") " +
    "local " + vH + "=5381;" +
    "for " + vI + "=1,#" + vP1 + " do " +
    vH + "=(" + vH + "*33+string.byte(" +
    vP1 + "," + vI + "))%4294967296 end;" +
    "return " + vH + " end;" +

    vFetchFn + "=function(" + vP1 + ") " +
    "if not " + vAntiFn + "() then " +
    "return nil end;" +
    "local " + vRes + "=nil;" +
    "if game and game.HttpGet then " +
    "local " + vOk + "," + vData +
    "=pcall(function() return game:HttpGet(" +
    vP1 + ") end);" +
    "if " + vOk + " then " + vRes + "=" +
    vData + " end end;" +
    "if not " + vRes + " and request then " +
    "local " + vOk + "," + vData +
    "=pcall(function() return request({Url=" +
    vP1 + ",Method=[[GET]]}) end);" +
    "if " + vOk + " and " + vData + " then " +
    vRes + "=" + vData + ".Body or " +
    vData + ".body end end;" +
    "if not " + vRes + " and HttpGet then " +
    "local " + vOk + "," + vData +
    "=pcall(function() return HttpGet(" +
    vP1 + ") end);" +
    "if " + vOk + " then " + vRes + "=" +
    vData + " end end;" +
    "return " + vRes + " end;" +

    vTabelCharLoader + "={};" +
    "for " + vI + "=0,255 do " +
    vTabelCharLoader + "[" + vI +
    "]=string.char(" + vI + ") end;" +

    vDecryptFn + "=function(" +
    vP1 + "," + vP2 + ") " +
    "local " + vKey + "={};" +
    "local " + vH + "=" + vP1 + ";" +
    "for " + vI + "=1,32 do " +
    vH + "=(" + vH +
    "*1664525+1013904223)%4294967296;" +
    vKey + "[" + vI + "]=math.floor(" +
    vH + "/16777216)%256 end;" +
    "local " + vStream + "=(" + vKey +
    "[1]*37+" + vKey + "[2])%256;" +
    "local " + vOut + "={};" +
    "local " + vPos + "=0;" +
    "for " + vData + " in string.gmatch(" +
    vP2 + ",[[%d+]]) do " +
    vPos + "=" + vPos + "+1;" +
    "local " + vByte + "=tonumber(" +
    vData + ");" +
    "local " + vK + "=" + vKey + "[(" +
    vPos + "-1)%32+1];" +
    "local " + vChar + "=(" + vByte + "-" +
    vK + "-" + vPos + "*17-" + vStream +
    ")%256;" +
    vStream + "=(" + vStream + "*33+" +
    vByte + "+" + vK + ")%256;" +
    vOut + "[#" + vOut + "+1]=" +
    vTabelCharLoader + "[" + vChar + "] end;" +
    "return table.concat(" + vOut + ") end";

  blokMain +=
    "local " + vDecoy + "=" + vLs0 + "(" +
    luaLong(
      "local a={5,10,15};local b=0;" +
      "for i=1,#a do b=b+a[i] end;return b"
    ) + ");" +
    "if " + vDecoy + " then pcall(" +
    vDecoy + ") end;" +

    "local " + vSecret + "=" + vXor + "(" +
    share1 + "," + share2 + ");" +
    "local " + vVkeyRun + "=(" + vState +
    ".vkey or 0);" +
    "local " + vProof + "=" + vHashFn + "(" +
    "string.format([[%.0f]]," + vSecret +
    ")..[[|]].." + luaLong(buildId) +
    "..[[|0|start|]]..string.format([[%.0f]]," +
    vVkeyRun + "));" +
    "local " + vRes + "=" + vFetchFn + "(" +
    luaLong(baseUrl + "&step=0&proof=") +
    "..string.format([[%.0f]]," + vProof +
    ")..[[&vkey=]]..string.format([[%.0f]]," +
    vVkeyRun + "));" +
    "if not " + vRes + " or " + vRes +
    "==[[gone]] then " +
    kodeWarn("challenge") + ";return 0 end;" +
    "local " + vSplit1 + "=string.find(" +
    vRes + ",string.char(10),1,true);" +
    "if not " + vSplit1 + " then " +
    kodeWarn("challenge") + ";return 0 end;" +
    "local " + vSplit2 + "=string.find(" +
    vRes + ",string.char(10)," + vSplit1 +
    "+1,true);" +
    "if not " + vSplit2 + " then " +
    kodeWarn("challenge") + ";return 0 end;" +
    "local " + vNonce + "=string.sub(" +
    vRes + ",1," + vSplit1 + "-1);" +
    "local " + vPartCount + "=tonumber(" +
    "string.sub(" + vRes + "," +
    vSplit1 + "+1," + vSplit2 + "-1));" +
    "local " + vRunId + "=string.sub(" +
    vRes + "," + vSplit2 + "+1);" +
    "if not " + vPartCount + " or " + vRunId +
    "==[[]] then " +
    kodeWarn("challenge") + ";return 0 end;" +
    "local " + vParts + "={};" +
    "local " + vStateHash + "=[[start]];" +

    "for " + vStep + "=1," + vPartCount + " do " +
    vProof + "=" + vHashFn + "(" +
    "string.format([[%.0f]]," + vSecret +
    ")..[[|]].." + vNonce + "..[[|]].." +
    vStep + "..[[|]].." + vStateHash +
    "..[[|]]..string.format([[%.0f]]," +
    vVkeyRun + "));" +
    vRes + "=" + vFetchFn + "(" +
    luaLong(baseUrl + "&step=") + ".." +
    vStep + "..[[&run=]].." + vRunId +
    "..[[&nonce=]].." + vNonce +
    "..[[&proof=]]..string.format([[%.0f]]," +
    vProof + "));" +
    "if not " + vRes + " or " + vRes +
    "==[[gone]] then " +
    kodeWarn("session part") + ";return 0 end;" +
    "local " + vSplit1 + "=string.find(" +
    vRes + ",string.char(10),1,true);" +
    "local " + vSplit2 + "=" + vSplit1 +
    " and string.find(" + vRes +
    ",string.char(10)," + vSplit1 + "+1,true);" +
    "if not " + vSplit1 + " or not " +
    vSplit2 + " then " +
    kodeWarn("session part") + ";return 0 end;" +
    "local " + vNext + "=string.sub(" +
    vRes + ",1," + vSplit1 + "-1);" +
    "local " + vSeed + "=tonumber(string.sub(" +
    vRes + "," + vSplit1 + "+1," +
    vSplit2 + "-1));" +
    "local " + vEnc + "=string.sub(" +
    vRes + "," + vSplit2 + "+1);" +
    "if not " + vSeed + " then " +
    kodeWarn("session part") + ";return 0 end;" +
    "local " + vPlain + "=" + vDecryptFn +
    "(" + vSeed + "," + vEnc + ");" +
    vParts + "[#" + vParts + "+1]=" +
    vPlain + ";" +
    vStateHash + "=string.format([[%.0f]]," +
    vHashFn + "(" + vPlain + "));" +
    vNonce + "=" + vNext + " end;" +

    "if not " + vAntiFn + "() then " +
    kodeWarn("anti hook") + ";return 0 end;" +
    "local " + vDecoy + "=" + vLs0 + "(" +
    luaLong(
      "local a=99;local b=a+1;" +
      "local c={b,b*2};return c"
    ) + ");" +
    "if " + vDecoy + " then pcall(" +
    vDecoy + ") end;" +
    ((opsi && opsi.vmCode) ?
      "local " + vWebSeed + "=tonumber(table.concat(" +
      vParts + "));" +
      "if not " + vWebSeed + " then " +
      kodeWarn("loader session key") +
      ";return 0 end;" +
      "local " + vGenKey +
      "=(getgenv and getgenv()) or _G;" +
      "if " + vGenKey + " then " + vGenKey + "[ " +
      luaLong(opsi.vmKeyName) + " ]={key=" +
      vWebSeed + ",used=false} end;" +
      blokFetchCF +
      "local Vvar={};" + vmEmbed +
      "local " + vFn + "=" + vLs0 +
      "(table.concat(Vvar));Vvar=nil;" +
      vWebSeed + "=nil;" :
      "local " + vFn + "=" + vLs0 +
      "(table.concat(" + vParts + "));") +
    "if not " + vFn + " then " +
    kodeWarn("loader vm load") +
    ";return 0 end;" +
    vParts + "=nil;" + vSecret + "=nil;" +
    vNonce + "=nil;" + vProof + "=nil;" +
    vSeed + "=nil;" + vEnc + "=nil;" +
    vPlain + "=nil;" + vRes + "=nil;" +
    vRunId + "=nil;" + vStateHash + "=nil;" +
    vNext + "=nil;" +
    (pakaiState ?
      vRet + "=table.pack(" + vFn + "(" +
      vState + ",(table.unpack or unpack)(" +
      vArgs + ",1," + vArgs + ".n)))" :
      vRet + "=table.pack(" + vFn +
      "((table.unpack or unpack)(" +
      vArgs + ",1," + vArgs + ".n)))") +
    ";" + vFreezeState + ".done=true;" +
    "if " + vGenFreeze + " then " +
    vGenFreeze + "[ " + luaLong(freezeKey) +
    " ]=nil end";

  blokMain = blokMain
    .split(";return 0 end")
    .join(
      ";" + vFreezeState +
      ".done=true;return 0 end"
    );

  const blokFreezeCycle =
    "local " + vMulaiFreeze + "=os.clock();" +
    "local " + vSudahUnfreeze + "=false;" +
    "while not " + vFreezeState +
    ".done and os.clock()-" + vMulaiFreeze +
    "<15 do " +
    "local " + vDeadline + "=os.clock()+0.5;" +
    "while os.clock()<" + vDeadline +
    " do end;" +
    "if not " + vFreezeState + ".done then " +
    "if not " + vSudahUnfreeze + " then " +
    vSudahUnfreeze + "=true;" +
    "if task and task.wait then task.wait(0.2) " +
    "elseif wait then wait(0.2) " +
    "else break end " +
    "elseif task and task.wait then task.wait() " +
    "elseif wait then wait() " +
    "else break end end end";

  const blokFreeze =
    vFreezeState + "={done=false};" +
    vGenFreeze + "=(getgenv and getgenv()) or _G;" +
    "if " + vGenFreeze + " then " +
    vGenFreeze + "[ " + luaLong(freezeKey) +
    " ]=" + vFreezeState + " end;" +
    "local " + vSpawn +
    "=(task and task.spawn) or spawn;" +
    "if " + vSpawn + " then " + vSpawn +
    "(function() " +
    buatCFFStrong(
      namaState, [blokFreezeCycle], 512
    ) +
    " end) end";

  const parts = [];

  parts.push(xor.code);
  parts.push("local " + vArgs + "=table.pack(...)");
  parts.push(
    "local " + [
      vRet, vState, vLs0, vHg0, vSc0, vTc0,
      vFreezeState, vGenFreeze, vAntiFn, vHashFn,
      vFetchFn, vDecryptFn, vTabelCharLoader
    ].join(",")
  );

  parts.push(vState + "={}");
  parts.push(blokTranslateLoader);

  const junkListLoader = buatJunkFuse(
    namaState,
    vXor,
    (opsi && Number.isInteger(opsi.junkCount)) ?
      opsi.junkCount :
      jumlahJunkSkala(
        skalaVM || 512, 8, 6144, guardian ? 120 : 36
      ),
    Math.min(
      (opsi && opsi.junkSkalaCap) || skalaVM || 512,
      16384
    )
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
  blokListLoader.push(blokFreeze);
  blokListLoader.push(blokMain);

  grupJunkLoader.slice(tengahJunkLoader).forEach(
    function (grup) {
      blokListLoader.push(grup);
    }
  );
  parts.push(buatCFF(
    namaState, vXor, blokListLoader, skalaVM || 512
  ));
  parts.push(
    "if " + vRet + " then return " +
    "(table.unpack or unpack)(" +
    vRet + ",1," + vRet + ".n) end"
  );
  parts.push("return nil");

  return ubahNumberHex(parts.join(";") + ";");
}

async function buatObfV2(
  src, pakaiJunk, pakaiState, opsi
) {
  const native = ekstrakMacro(src);
  let srcVM = native.src;

  if (macroAda(native)) {
    srcVM = buatLineSplit(native.src, true, native);
    pakaiState = true;
  }

  const freezeKey = teksAcak(18);
  const secretHash = randomSeed();

  async function kirimKey(body) {
    let errorTerakhir = null;

    for (let coba = 1; coba <= 3; coba++) {
      try {
        const res = await fetch(
          "https://" + domainWeb + "/api/build",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
          }
        );

        if (res.ok) {
          return await res.json();
        }

        let detail = "";

        try {
          const dataError = await res.json();

          detail = dataError.error || "";
        } catch {
          detail = "";
        }

        errorTerakhir = new Error(
          "server responded " + res.status +
          (detail ? ", " + detail.slice(0, 80) : "")
        );

        if (res.status !== 429 && res.status < 500) {
          throw errorTerakhir;
        }
      } catch (e) {
        if (
          e && e.message &&
          e.message.startsWith("server responded")
        ) {
          throw e;
        }

        errorTerakhir = e;
      }

      if (coba < 3) {
        await new Promise(function (resolve) {
          setTimeout(resolve, coba * 600);
        });
      }
    }

    throw errorTerakhir ||
      new Error("server ga bisa dihubungi");
  }

  logConsole("requesting web key");

  const keyData = await kirimKey({
    mode: "keygen",
    secretHash: secretHash,
    ttl: 0,
    permanent: true
  });

  if (!keyData.id ||
      !Number.isInteger(keyData.seed)) {
    throw new Error(
      "api/build belum keupdate, " +
      "deploy build terbaru dulu"
    );
  }

  logConsole("web key generated, vm inside output");

  const pakaiCompress = !!(opsi && opsi.compress);
  let cfKey = null;

  if (opsi && opsi.cfvmf) {
    const cfSecretHash = randomSeed();
    const cfKeyData = await kirimKey({
      mode: "keygen",
      secretHash: cfSecretHash,
      ttl: 0,
      permanent: true
    });

    if (!cfKeyData.id ||
        !Number.isInteger(cfKeyData.seed)) {
      throw new Error(
        "api/build belum keupdate, " +
        "deploy build terbaru dulu"
      );
    }

    cfKey = {
      id: cfKeyData.id,
      secretHash: cfSecretHash,
      keyName: teksAcak(18)
    };
    srcVM = bungkusBentukLuraph(buatCFVMF(srcVM, {
      keyName: cfKey.keyName,
      seed: cfKeyData.seed,
      pakaiJunk: pakaiJunk,
      compress: pakaiCompress
    }), 16);
    logConsole("cfvmf done, building vm1");
  }

  const vmKeyName = teksAcak(18);
  let guardian = null;
  let vmCode = null;

  if (opsi && opsi.doubleVM) {
    const vm1CodeAwal = buatVM(
      srcVM, pakaiState, freezeKey, null,
      {
        antiTamper: true,
        compact: true,
        compress: pakaiCompress,
        junkCount: pakaiCompress ? 0 : 6,
        junkSkalaCap: 1024,
        webKey: {
          seed: keyData.seed,
          keyName: vmKeyName
        }
      }
    );

    const vm1Code = opsi.cfvmf ?
      bungkusBentukLuraph(vm1CodeAwal, 16) :
      vm1CodeAwal;

    logConsole("vm1 done, split 2, building vm2");
    await new Promise(function (resolve) {
      setTimeout(resolve, 0);
    });

    const tengahVM1 = Math.ceil(vm1Code.length / 2);
    const belahVM1 = [
      vm1Code.slice(0, tengahVM1),
      vm1Code.slice(tengahVM1)
    ];
    const guardians = [
      { keyName: teksAcak(18), share: randomSeed() },
      { keyName: teksAcak(18), share: randomSeed() }
    ];
    const vm2Belahan = belahVM1.map(
      function (belahan, i) {
        return buatVM(
          "return " + luaLong(belahan),
          pakaiState, freezeKey, guardians[i],
          {
            antiTamper: true,
            compact: true,
            compress: pakaiCompress,
            junkCount: pakaiCompress ? 0 : 6,
            junkSkalaCap: 1024
          }
        );
      }
    );
    const resetFreeze =
      "do local g=(getgenv and getgenv()) or _G;" +
      "local t=g and g[ " + luaLong(freezeKey) +
      " ];if type(t)==[[table]] then t.done=false end end;";

    guardian = guardians;
    vmCode =
      "local a=(function(...) " + vm2Belahan[0] +
      " end)(...);" + resetFreeze +
      "local b=(function(...) " + vm2Belahan[1] +
      " end)(...);" + resetFreeze +
      "if type(a)~=[[string]] or " +
      "type(b)~=[[string]] then return 0 end;" +
      "local f=(loadstring or load)(a..b);" +
      "a=nil;b=nil;" +
      "if not f then return 0 end;" +
      "return f(...)";
  } else {
    vmCode = buatVM(
      srcVM, pakaiState, freezeKey, null,
      {
        compact: true,
        compress: pakaiCompress,
        junkCount: pakaiCompress ? 0 : 6,
        junkSkalaCap: 1024,
        webKey: {
          seed: keyData.seed,
          keyName: vmKeyName
        }
      }
    );
  }

  const loaderAwal = buatLoaderVM(
    keyData.id, secretHash, pakaiState, freezeKey,
    guardian, vmCode.length,
    {
      vmCode: vmCode,
      vmKeyName: vmKeyName,
      cfKey: cfKey,
      junkCount: pakaiCompress ? 0 : 6,
      junkSkalaCap: 1024
    }
  );

  const loader = opsi && opsi.cfvmf ?
    bungkusBentukLuraph(loaderAwal, 16) :
    loaderAwal;
  const code = buatObfV1(
    loader, pakaiJunk, false,
    {
      junkSkala: 0,
      junkCount: pakaiCompress ? 0 : 4,
      junkSkalaCap: 1024,
      quoteMix: false,
      compress: pakaiCompress,
      segel: false
    }
  );

  if (macroAda(native)) {
    return bungkusMacro(code, native, false);
  }

  return code;
}

function buatCFFStrong(namaState, blokList, skala) {
  const vStateA = namaBaru(namaState);
  const vStateB = namaBaru(namaState);
  const vStateC = namaBaru(namaState);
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
  let sisaJunkStrong = Math.min(
    24, Math.floor((skala || 0) / 8192)
  );

  blokList.forEach(function (blok, i) {
    sequence.push(blok);

    if (i + 1 < blokList.length) {
      sequence.push(kodeJunkStrong());

      if (sisaJunkStrong > 0 && i % 2 === 0) {
        sequence.push(kodeJunkStrong());
        sisaJunkStrong -= 1;
      }
    }
  });

  const idsA = sequence.map(function () {
    return idBaru();
  });
  const idsB = sequence.map(function () {
    return idBaru();
  });
  const idsC = sequence.map(function () {
    return idBaru();
  });
  const fakeCount = 6 + Math.min(
    28,
    blokList.length + Math.floor((skala || 0) / 4096)
  );
  const fakeA = [];
  const fakeB = [];
  const fakeC = [];

  for (let i = 0; i < fakeCount; i++) {
    fakeA.push(idBaru());
    fakeB.push(idBaru());
    fakeC.push(idBaru());
  }

  const entries = [];

  sequence.forEach(function (blok, i) {
    entries.push({
      idA: idsA[i],
      idB: idsB[i],
      idC: idsC[i],
      code: blok,
      nextA: i + 1 < idsA.length ? idsA[i + 1] : 0,
      nextB: i + 1 < idsB.length ? idsB[i + 1] : 0,
      nextC: i + 1 < idsC.length ? idsC[i + 1] : 0
    });
  });

  fakeA.forEach(function (idA, i) {
    entries.push({
      idA: idA,
      idB: fakeB[i],
      idC: fakeC[i],
      code: kodeJunkStrong(),
      nextA: fakeA[(i + 1) % fakeA.length],
      nextB: fakeB[(i + 1) % fakeB.length],
      nextC: fakeC[(i + 1) % fakeC.length]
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
      " and " + vStateC + "==" + entry.idC +
      " then " +
      "if (" + vJunk + "*" + vJunk + "+" +
      vJunk + ")%2==1 then " +
      vJunk + "=" + vJunk + "+1 end;" +
      entry.code + ";" +
      vJunk + "=(" + vJunk + "*33+" +
      entry.idA + ")%997;" +
      vStateA + "=" + transisi(entry.nextA) + ";" +
      vStateB + "=" + transisi(entry.nextB) + ";" +
      vStateC + "=" + transisi(entry.nextC) + " ";
  }).join("");

  return "local " + vJunk + "=" + acak(10, 999) +
    ";" +
    "local " + vStateA + "=" + transisi(idsA[0]) +
    ";" +
    "local " + vStateB + "=" + transisi(idsB[0]) +
    ";" +
    "local " + vStateC + "=" + transisi(idsC[0]) +
    ";" +
    "while " + vStateA + "~=0 and " +
    vStateB + "~=0 and " + vStateC +
    "~=0 do " + cabang +
    "else " + kodeWarn("cffstrong state") + ";" +
    vStateA + "=0;" + vStateB + "=0;" +
    vStateC + "=0 end end";
}

function levelLongBracket(src, i) {
  if (src[i] !== "[") {
    return -1;
  }

  let j = i + 1;

  while (src[j] === "=") {
    j += 1;
  }

  if (src[j] === "[") {
    return j - i - 1;
  }

  return -1;
}

function tokenLua(src) {
  const tokens = [];
  let i = 0;

  function push(type, start, end) {
    tokens.push({
      type: type,
      text: src.slice(start, end),
      start: start,
      end: end
    });
  }

  while (i < src.length) {
    const start = i;
    const ch = src[i];

    if (/\s/.test(ch)) {
      while (i < src.length && /\s/.test(src[i])) {
        i += 1;
      }

      push("space", start, i);
      continue;
    }

    if (ch === "-" && src[i + 1] === "-") {
      const level = levelLongBracket(src, i + 2);

      if (level >= 0) {
        const tutup = "]" + "=".repeat(level) + "]";
        const pos = src.indexOf(tutup, i + 2);

        i = pos < 0 ? src.length : pos + tutup.length;
      } else {
        while (i < src.length && src[i] !== "\n") {
          i += 1;
        }
      }

      push("comment", start, i);
      continue;
    }

    if (ch === "`") {
      const stackKonteks = ["`"];

      i += 1;

      while (i < src.length && stackKonteks.length > 0) {
        const c = src[i];
        const atas = stackKonteks[stackKonteks.length - 1];

        if (c === "\\") {
          i += 2;
          continue;
        }

        if (atas === "`") {
          if (c === "`") {
            stackKonteks.pop();
            i += 1;
            continue;
          }

          if (c === "{") {
            stackKonteks.push("{");
            i += 1;
            continue;
          }

          i += 1;
          continue;
        }

        if (c === "\"" || c === "'") {
          i += 1;

          while (i < src.length && src[i] !== c) {
            if (src[i] === "\\") {
              i += 1;
            }

            i += 1;
          }

          i += 1;
          continue;
        }

        if (c === "`") {
          stackKonteks.push("`");
          i += 1;
          continue;
        }

        if (c === "{") {
          stackKonteks.push("{");
          i += 1;
          continue;
        }

        if (c === "}") {
          stackKonteks.pop();
          i += 1;
          continue;
        }

        i += 1;
      }

      push("string", start, i);
      continue;
    }

    if (ch === "\"" || ch === "'") {
      i += 1;

      while (i < src.length && src[i] !== ch) {
        if (src[i] === "\\") {
          i += 1;
        }

        if (src[i] === "\n") {
          break;
        }

        i += 1;
      }

      if (src[i] === ch) {
        i += 1;
      }

      push("string", start, i);
      continue;
    }

    const level = levelLongBracket(src, i);

    if (level >= 0) {
      const tutup = "]" + "=".repeat(level) + "]";
      const pos = src.indexOf(tutup, i);

      i = pos < 0 ? src.length : pos + tutup.length;
      push("string", start, i);
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      while (
        i < src.length &&
        /[A-Za-z0-9_]/.test(src[i])
      ) {
        i += 1;
      }

      push("ident", start, i);
      continue;
    }

    if (
      /[0-9]/.test(ch) ||
      (ch === "." && /[0-9]/.test(src[i + 1] || ""))
    ) {
      while (i < src.length) {
        const c = src[i];

        if (c === "." && src[i + 1] === ".") {
          break;
        }

        if (!/[0-9A-Za-z._]/.test(c)) {
          break;
        }

        i += 1;

        if (
          (c === "e" || c === "E") &&
          (src[i] === "+" || src[i] === "-")
        ) {
          i += 1;
        }
      }

      push("number", start, i);
      continue;
    }

    const multi = [
      "...", "..=", "==", "~=", "<=", ">=",
      "::", "//", "..", "+=", "-=", "*=",
      "/=", "%=", "^="
    ];
    let simbol = ch;

    for (const m of multi) {
      if (src.startsWith(m, i)) {
        simbol = m;
        break;
      }
    }

    i += simbol.length;
    push("symbol", start, i);
  }

  return tokens;
}

function sigLua(tokens) {
  return tokens.filter(function (t) {
    return t.type === "ident" ||
      t.type === "string" ||
      t.type === "number" ||
      t.type === "symbol";
  });
}

function namaLocalDari(sig, i) {
  const hasil = [];

  if (sig[i + 1] && sig[i + 1].text === "function") {
    if (sig[i + 2] && sig[i + 2].type === "ident") {
      hasil.push(sig[i + 2]);
    }

    return hasil;
  }

  let bracket = 0;
  let angle = 0;
  let mauNama = true;
  let modeType = false;

  for (let j = i + 1; j < sig.length; j++) {
    const t = sig[j];

    if (bracket === 0 && angle === 0 &&
        (t.text === "=" || t.text === ";")) {
      break;
    }

    if (bracket === 0 && angle === 0 &&
        mauNama && t.type === "ident") {
      hasil.push(t);
      mauNama = false;
    } else if (bracket === 0 && angle === 0 &&
               t.text === ":") {
      modeType = true;
    } else if (bracket === 0 && angle === 0 &&
               t.text === "," && modeType) {
      modeType = false;
      mauNama = true;
    } else if (bracket === 0 && angle === 0 &&
               t.text === "," && !mauNama) {
      mauNama = true;
    }

    if (t.text === "(" || t.text === "{" ||
        t.text === "[") {
      bracket += 1;
    }

    if (t.text === ")" || t.text === "}" ||
        t.text === "]") {
      if (bracket === 0) {
        break;
      }

      bracket -= 1;
    }

    if (modeType && t.text === "<") {
      angle += 1;
    }

    if (modeType && t.text === ">" && angle > 0) {
      angle -= 1;
    }
  }

  return hasil;
}

function namaParamDari(sig, awal, akhir) {
  const hasil = [];
  let bracket = 0;
  let angle = 0;
  let mauNama = true;
  let modeType = false;

  for (let j = awal + 1; j < akhir; j++) {
    const t = sig[j];

    if (bracket === 0 && angle === 0 &&
        mauNama && t.type === "ident") {
      hasil.push(t);
      mauNama = false;
    } else if (bracket === 0 && angle === 0 &&
               t.text === ":") {
      modeType = true;
    } else if (bracket === 0 && angle === 0 &&
               t.text === ",") {
      modeType = false;
      mauNama = true;
    }

    if (t.text === "(" || t.text === "{" ||
        t.text === "[") {
      bracket += 1;
    }

    if (t.text === ")" || t.text === "}" ||
        t.text === "]") {
      bracket -= 1;
    }

    if (modeType && t.text === "<") {
      angle += 1;
    }

    if (modeType && t.text === ">" && angle > 0) {
      angle -= 1;
    }
  }

  return hasil;
}

function namaForDari(sig, i) {
  const hasil = [];
  let modeType = false;

  for (let j = i + 1; sig[j]; j++) {
    const t = sig[j];

    if (t.text === "=" || t.text === "in" ||
        t.text === "do") {
      break;
    }

    if (t.text === ":") {
      modeType = true;
    } else if (!modeType && t.type === "ident") {
      hasil.push(t);
    }
  }

  return hasil;
}

function akhirKurung(sig, awal) {
  let depth = 0;

  for (let i = awal; i < sig.length; i++) {
    if (sig[i].text === "(") {
      depth += 1;
    }

    if (sig[i].text === ")") {
      depth -= 1;

      if (depth === 0) {
        return i;
      }
    }
  }

  return -1;
}

function akhirPasangan(sig, awal) {
  const buka = sig[awal].text;
  const tutup = buka === "(" ? ")" :
    buka === "{" ? "}" : "]";
  let depth = 0;

  for (let i = awal; i < sig.length; i++) {
    if (sig[i].text === buka) {
      depth += 1;
    }

    if (sig[i].text === tutup) {
      depth -= 1;

      if (depth === 0) {
        return i;
      }
    }
  }

  return sig.length - 1;
}

function akhirFunction(sig, awal) {
  let depth = 0;
  let pendingDo = 0;

  for (let i = awal; i < sig.length; i++) {
    const t = sig[i];

    if (t.type !== "ident") {
      continue;
    }

    if (t.text === "function" || t.text === "if" ||
        t.text === "repeat") {
      depth += 1;
    } else if (t.text === "for" ||
               t.text === "while") {
      depth += 1;
      pendingDo += 1;
    } else if (t.text === "do") {
      if (pendingDo > 0) {
        pendingDo -= 1;
      } else {
        depth += 1;
      }
    } else if (t.text === "end" ||
               t.text === "until") {
      depth -= 1;

      if (depth === 0) {
        return i;
      }
    }
  }

  return -1;
}

function localDiDalam(sig, batas, map) {
  const stack = [{
    locals: new Set(),
    pendingDo: 0
  }];

  for (let i = 0; i < batas; i++) {
    const t = sig[i];

    if (t.type !== "ident") {
      continue;
    }

    if (t.text === "function") {
      const frame = {
        locals: new Set(),
        pendingDo: 0
      };
      let j = i + 1;

      while (sig[j] && sig[j].text !== "(") {
        if (sig[j].text === ":") {
          frame.locals.add("self");
        }

        j += 1;
      }

      if (sig[j]) {
        const tutup = akhirKurung(sig, j);

        namaParamDari(sig, j, tutup).forEach(
          function (p) {
            frame.locals.add(p.text);
          }
        );
        i = tutup;
      }

      stack.push(frame);
    } else if (t.text === "if" ||
               t.text === "repeat") {
      stack.push({
        locals: new Set(),
        pendingDo: 0
      });
    } else if (t.text === "for" ||
               t.text === "while") {
      const frame = {
        locals: new Set(),
        pendingDo: 1
      };

      if (t.text === "for") {
        namaForDari(sig, i).forEach(function (p) {
          frame.locals.add(p.text);
        });
      }

      stack.push(frame);
    } else if (t.text === "do") {
      const top = stack[stack.length - 1];

      if (top.pendingDo > 0) {
        top.pendingDo -= 1;
      } else {
        stack.push({
          locals: new Set(),
          pendingDo: 0
        });
      }
    } else if (t.text === "end" ||
               t.text === "until") {
      if (stack.length > 1) {
        stack.pop();
      }
    } else if (t.text === "else" ||
               t.text === "elseif") {
      if (stack.length > 1) {
        stack[stack.length - 1].locals.clear();
      }
    } else if (t.text === "local" &&
               stack.length > 1) {
      namaLocalDari(sig, i).forEach(function (p) {
        stack[stack.length - 1].locals.add(p.text);
      });
    }
  }

  const hasil = new Set();

  stack.slice(1).forEach(function (frame) {
    frame.locals.forEach(function (nama) {
      if (!map[nama]) {
        hasil.add(nama);
      }
    });
  });

  return hasil;
}

const macroJenis = {
  LS_NO_VIRTUALIZE: "native",
  LS_JIT: "native",
  LS_JIT_MAX: "native",
  LS_OMIT: "native",
  LS_PRECHECK: "precheck",
  LS_ENCSTRING: "encstring",
  LS_ENCSTR: "encstring",
  LS_STRENC: "encstring",
  LS_ENC_STR: "encstring",
  LS_ENCRYPT_STRING: "encstring",
  LS_ENCFUNC: "encfunc",
  LS_ENC_FUNC: "encfunc",
  LS_ENCRYPT_FUNCTION: "encfunc",
  LS_CRASH: "crash",
  LS_CRYPTO: "crypto",
  LS_ENCNUM: "encnum",
  LS_NUMENC: "encnum",
  LS_OPAQUE: "opaque",
  LS_ASSUME: "assume",
  LS_REWRITE: "rewrite"
};

function macroAda(macro) {
  return !!(
    macro &&
    (macro.list.length > 0 || macro.prechecks.length > 0)
  );
}

function pisahArgumen(sig, buka, tutup) {
  const args = [];
  let awal = buka + 1;
  let bracket = 0;
  let depth = 0;
  let pendingDo = 0;

  if (buka + 1 === tutup) {
    return args;
  }

  for (let i = buka + 1; i < tutup; i++) {
    const teks = sig[i].text;

    if (teks === "(" || teks === "{" || teks === "[") {
      bracket += 1;
    } else if (
      teks === ")" || teks === "}" || teks === "]"
    ) {
      bracket -= 1;
    } else if (
      teks === "function" || teks === "if" ||
      teks === "repeat"
    ) {
      depth += 1;
    } else if (teks === "for" || teks === "while") {
      depth += 1;
      pendingDo += 1;
    } else if (teks === "do") {
      if (pendingDo > 0) {
        pendingDo -= 1;
      } else {
        depth += 1;
      }
    } else if (teks === "end" || teks === "until") {
      depth -= 1;
    } else if (
      teks === "," && bracket === 0 && depth === 0
    ) {
      args.push({ awal: awal, akhir: i - 1 });
      awal = i + 1;
    }
  }

  args.push({ awal: awal, akhir: tutup - 1 });
  return args;
}

function teksArg(src, sig, arg) {
  return src.slice(
    sig[arg.awal].start,
    sig[arg.akhir].end
  );
}

function parseStringBytes(teks, namaMacro) {
  const sig = sigLua(tokenLua(teks));

  if (
    sig.length !== 1 ||
    sig[0].type !== "string" ||
    sig[0].start !== 0 ||
    sig[0].end !== teks.length
  ) {
    throw new Error(
      namaMacro + " string argument must be a " +
      "string literal"
    );
  }

  const long = teks.match(/^\[(=*)\[([\s\S]*)\]\1\]$/);

  if (long) {
    let isi = long[2];

    if (isi.startsWith("\r\n")) {
      isi = isi.slice(2);
    } else if (isi.startsWith("\n")) {
      isi = isi.slice(1);
    }

    return Array.from(new TextEncoder().encode(isi));
  }

  const quote = teks[0];
  const bytes = [];
  let i = 1;

  function tambahTeks(s) {
    new TextEncoder().encode(s).forEach(function (b) {
      bytes.push(b);
    });
  }

  while (i < teks.length - 1) {
    const ch = teks[i];

    if (ch !== "\\") {
      const cp = teks.codePointAt(i);
      const s = String.fromCodePoint(cp);

      tambahTeks(s);
      i += s.length;
      continue;
    }

    i += 1;
    const esc = teks[i];

    if (esc === "a") {
      bytes.push(7);
      i += 1;
    } else if (esc === "b") {
      bytes.push(8);
      i += 1;
    } else if (esc === "f") {
      bytes.push(12);
      i += 1;
    } else if (esc === "n") {
      bytes.push(10);
      i += 1;
    } else if (esc === "r") {
      bytes.push(13);
      i += 1;
    } else if (esc === "t") {
      bytes.push(9);
      i += 1;
    } else if (esc === "v") {
      bytes.push(11);
      i += 1;
    } else if (
      esc === "\\" || esc === "\"" || esc === "'"
    ) {
      bytes.push(esc.charCodeAt(0));
      i += 1;
    } else if (esc === "\n") {
      bytes.push(10);
      i += 1;
    } else if (esc === "\r") {
      bytes.push(10);
      i += 1;

      if (teks[i] === "\n") {
        i += 1;
      }
    } else if (esc === "x") {
      const hex = teks.slice(i + 1, i + 3);

      if (!/^[0-9a-fA-F]{2}$/.test(hex)) {
        throw new Error(
          namaMacro + " \\x escape must have 2 hex digits"
        );
      }

      bytes.push(parseInt(hex, 16));
      i += 3;
    } else if (esc === "z") {
      i += 1;

      while (i < teks.length && /\s/.test(teks[i])) {
        i += 1;
      }
    } else if (esc === "u") {
      const cocok = teks
        .slice(i + 1)
        .match(/^\{([0-9a-fA-F]+)\}/);

      if (!cocok) {
        throw new Error(
          namaMacro + " \\u escape is invalid"
        );
      }

      const cp = parseInt(cocok[1], 16);

      if (cp > 0x10ffff) {
        throw new Error(
          namaMacro + " \\u escape is too large"
        );
      }

      tambahTeks(String.fromCodePoint(cp));
      i += 1 + cocok[0].length;
    } else if (/[0-9]/.test(esc || "")) {
      let digits = "";
      let n = 0;

      while (
        digits.length < 3 &&
        /[0-9]/.test(teks[i] || "")
      ) {
        digits += teks[i];
        n = n * 10 + Number(teks[i]);
        i += 1;
      }

      if (n > 255) {
        throw new Error(
          namaMacro + " decimal escape is too large"
        );
      }

      bytes.push(n);
    } else {
      throw new Error(
        namaMacro + " unknown string escape: \\" +
        esc
      );
    }
  }

  if (teks[teks.length - 1] !== quote) {
    throw new Error(
      namaMacro + " string literal is not closed"
    );
  }

  return bytes;
}

function parseIntegerMacro(teks) {
  const t = teks.trim();
  const cocok = t.match(
    /^([+-]?)(0[xX][0-9a-fA-F_]+|0[bB][01_]+|[0-9][0-9_]*)$/
  );

  if (!cocok) {
    return null;
  }

  let nilai;

  try {
    nilai = BigInt(cocok[2].replace(/_/g, ""));
  } catch {
    return null;
  }

  if (cocok[1] === "-") {
    nilai = -nilai;
  }

  if (
    nilai > 9007199254740991n ||
    nilai < -9007199254740991n
  ) {
    return null;
  }

  return nilai.toString();
}

function parseExpectedMacro(src, sig, arg) {
  const awal = sig[arg.awal];
  const akhir = sig[arg.akhir];

  if (
    awal.text === "{" &&
    akhir.text === "}" &&
    akhirPasangan(sig, arg.awal) === arg.akhir
  ) {
    const isi = pisahArgumen(sig, arg.awal, arg.akhir);
    const values = isi.map(function (item) {
      if (item.awal > item.akhir) {
        throw new Error(
          "LS_PRECHECK expected array has an " +
          "empty item"
        );
      }

      const nilai = parseIntegerMacro(
        teksArg(src, sig, item)
      );

      if (nilai === null) {
        throw new Error(
          "LS_PRECHECK expected array items must be " +
          "integer literals"
        );
      }

      return nilai;
    });

    return { values: values, isArray: true };
  }

  const nilai = parseIntegerMacro(
    teksArg(src, sig, arg)
  );

  if (nilai === null) {
    throw new Error(
      "LS_PRECHECK expected must be an integer literal " +
      "or {integer, ...}"
    );
  }

  return { values: [nilai], isArray: false };
}

function argLiteral(src, sig, arg) {
  if (arg.awal > arg.akhir) {
    return false;
  }

  if (arg.awal === arg.akhir) {
    const t = sig[arg.awal];

    return t.type === "string" ||
      t.type === "number" ||
      t.text === "true" ||
      t.text === "false" ||
      t.text === "nil";
  }

  if (
    sig[arg.awal].text === "-" &&
    arg.awal + 1 === arg.akhir &&
    sig[arg.akhir].type === "number"
  ) {
    return true;
  }

  if (
    sig[arg.awal].text === "{" &&
    sig[arg.akhir].text === "}" &&
    akhirPasangan(sig, arg.awal) === arg.akhir
  ) {
    const isi = pisahArgumen(sig, arg.awal, arg.akhir);

    return isi.every(function (item) {
      if (item.awal > item.akhir) {
        return false;
      }

      let bracket = 0;
      let sama = -1;

      for (let i = item.awal; i <= item.akhir; i++) {
        const teks = sig[i].text;

        if (teks === "(" || teks === "{" || teks === "[") {
          bracket += 1;
        } else if (
          teks === ")" || teks === "}" || teks === "]"
        ) {
          bracket -= 1;
        } else if (teks === "=" && bracket === 0) {
          sama = i;
          break;
        }
      }

      if (sama < 0) {
        return argLiteral(src, sig, item);
      }

      const kiri = {
        awal: item.awal,
        akhir: sama - 1
      };
      const kanan = {
        awal: sama + 1,
        akhir: item.akhir
      };
      const kiriOk =
        (kiri.awal === kiri.akhir &&
          sig[kiri.awal].type === "ident") ||
        (sig[kiri.awal].text === "[" &&
          sig[kiri.akhir].text === "]" &&
          argLiteral(src, sig, {
            awal: kiri.awal + 1,
            akhir: kiri.akhir - 1
          }));

      return kiriOk && argLiteral(src, sig, kanan);
    });
  }

  return false;
}

function parseKeyMacro(src, sig, arg, namaMacro) {
  const bytes = parseStringBytes(
    teksArg(src, sig, arg),
    namaMacro
  );
  const teks = new TextDecoder()
    .decode(new Uint8Array(bytes))
    .trim()
    .toLowerCase();

  if (!/^[0-9a-f]{64}$/.test(teks)) {
    throw new Error(
      namaMacro + " key must be a 64 hex " +
      "string literal"
    );
  }

  return teks;
}

function parseRuntimeMacro(sig, arg, namaMacro) {
  if (arg.awal > arg.akhir) {
    throw new Error(
      namaMacro + " runtime key is empty"
    );
  }

  if (argLiteral("", sig, arg)) {
    throw new Error(
      namaMacro + " runtime key must not be a literal, " +
      "pass it from a variable or function call"
    );
  }

  return arg;
}

function parseFunctionArg(sig, arg, namaMacro) {
  if (
    !sig[arg.awal] ||
    sig[arg.awal].text !== "function"
  ) {
    throw new Error(
      namaMacro + " body must be a function literal"
    );
  }

  const akhirFn = akhirFunction(sig, arg.awal);

  if (akhirFn !== arg.akhir) {
    throw new Error(
      namaMacro + " body must be one function literal"
    );
  }

  return {
    fnAwal: arg.awal,
    fnAkhir: akhirFn
  };
}

function cariShimMacro(sig) {
  const ranges = [];

  for (let i = 0; i < sig.length; i++) {
    if (
      sig[i].text !== "if" ||
      !sig[i + 1] ||
      sig[i + 1].text !== "not" ||
      !sig[i + 2] ||
      sig[i + 2].text !== "LS_OBFUSCATED" ||
      !sig[i + 3] ||
      sig[i + 3].text !== "then"
    ) {
      continue;
    }

    const akhir = akhirFunction(sig, i);

    if (akhir < 0) {
      continue;
    }

    let depth = 0;
    let pendingDo = 0;
    let adaElse = false;
    let adaMacro = false;

    for (let j = i; j <= akhir; j++) {
      const t = sig[j];

      if (t.type !== "ident") {
        continue;
      }

      if (
        macroJenis[t.text] ||
        t.text === "LS_OBFUSCATED" ||
        t.text === "LS_LINE"
      ) {
        if (j !== i + 2) {
          adaMacro = true;
        }
      }

      if (
        t.text === "function" ||
        t.text === "if" ||
        t.text === "repeat"
      ) {
        depth += 1;
      } else if (t.text === "for" || t.text === "while") {
        depth += 1;
        pendingDo += 1;
      } else if (t.text === "do") {
        if (pendingDo > 0) {
          pendingDo -= 1;
        } else {
          depth += 1;
        }
      } else if (t.text === "end" || t.text === "until") {
        depth -= 1;
      } else if (
        depth === 1 &&
        (t.text === "else" || t.text === "elseif")
      ) {
        adaElse = true;
      }
    }

    if (adaMacro && !adaElse) {
      ranges.push({ awal: i, akhir: akhir });
      i = akhir;
    }
  }

  return ranges;
}

function diDalamRange(ranges, i) {
  return ranges.some(function (range) {
    return i >= range.awal && i <= range.akhir;
  });
}

function cariFunctionTerdekat(sig, idx) {
  let best = null;

  for (let i = 0; i < idx; i++) {
    if (sig[i].text !== "function") {
      continue;
    }

    const prev = sig[i - 1];

    if (prev && (prev.text === "." || prev.text === ":")) {
      continue;
    }

    const akhir = akhirFunction(sig, i);

    if (akhir < idx) {
      continue;
    }

    let j = i + 1;

    while (sig[j] && sig[j].text !== "(") {
      j += 1;
    }

    if (!sig[j] || j > idx) {
      continue;
    }

    const tutup = akhirKurung(sig, j);

    if (tutup < 0 || tutup > idx) {
      continue;
    }

    let body = tutup + 1;

    if (sig[body] && sig[body].text === ":") {
      body = akhirType(sig, body + 1);
    }

    if (idx < body) {
      continue;
    }

    if (!best || akhir - i < best.akhir - best.awal) {
      best = {
        awal: i,
        akhir: akhir,
        paramsAwal: j,
        paramsAkhir: tutup,
        body: body
      };
    }
  }

  return best;
}

function ekstrakMacro(src) {
  const sig = sigLua(tokenLua(src));
  const shim = cariShimMacro(sig);
  const macros = [];
  const gantiLain = [];

  shim.forEach(function (range) {
    gantiLain.push({
      start: sig[range.awal].start,
      end: sig[range.akhir].end,
      text: ";"
    });
  });

  for (let i = 0; i < sig.length; i++) {
    const t = sig[i];

    if (t.type !== "ident" || diDalamRange(shim, i)) {
      continue;
    }

    const prev = sig[i - 1];
    const next = sig[i + 1];
    const member = prev &&
      (prev.text === "." || prev.text === ":");

    if (t.text === "LS_OBFUSCATED" && !member) {
      if (
        (next && next.text === "=") ||
        (prev && prev.text === "local")
      ) {
        throw new Error(
          "LS_OBFUSCATED is reserved, do not assign it " +
          "outside the if not LS_OBFUSCATED shim"
        );
      }

      gantiLain.push({
        start: t.start,
        end: t.end,
        text: "true"
      });
      continue;
    }

    if (t.text === "LS_LINE" && !member) {
      if (
        (next && (next.text === "=" || next.text === "(")) ||
        (prev && prev.text === "local")
      ) {
        throw new Error(
          "LS_LINE is a number value, do not call or " +
          "assign it outside the if not LS_OBFUSCATED shim"
        );
      }

      const line = src.slice(0, t.start)
        .split("\n").length;

      gantiLain.push({
        start: t.start,
        end: t.end,
        text: String(line)
      });
      continue;
    }

    const jenis = macroJenis[t.text];

    if (!jenis) {
      if (
        !member &&
        t.text.startsWith("LS_") &&
        next && next.text === "("
      ) {
        throw new Error(
          t.text + " is not a Luau Shield macro, check " +
          "the Macros tab"
        );
      }

      continue;
    }

    if (member) {
      continue;
    }

    if (
      (next && next.text === "=") ||
      (prev && (prev.text === "local" ||
        prev.text === "function"))
    ) {
      throw new Error(
        t.text + " is reserved, do not assign it outside the " +
        "if not LS_OBFUSCATED shim"
      );
    }

    if (!next || next.text !== "(") {
      throw new Error(
        t.text + " must be called, for example " +
        t.text + "(...)"
      );
    }

    const tutup = akhirKurung(sig, i + 1);

    if (tutup < 0) {
      throw new Error(t.text + " parentheses are not closed");
    }

    const args = pisahArgumen(sig, i + 1, tutup);

    args.forEach(function (arg) {
      if (arg.awal > arg.akhir) {
        throw new Error(t.text + " has an empty argument");
      }
    });

    const macro = {
      jenis: jenis,
      nama: t.text,
      idx: i,
      tutup: tutup,
      gantiAwal: i,
      gantiAkhir: tutup,
      captureIdx: i,
      captureTambah: new Set(),
      codePrefix: "",
      codeParts: [],
      runtimeArg: null,
      keyHex: null,
      stringBytes: null,
      expected: null,
      isArray: false,
      directive: false,
      nilai: null,
      boolValue: null
    };

    if (jenis === "native") {
      if (args.length !== 1) {
        throw new Error(
          t.text + " argument must be 1 function"
        );
      }

      const fn = parseFunctionArg(sig, args[0], t.text);

      macro.codeParts.push({
        start: sig[fn.fnAwal].start,
        end: sig[fn.fnAkhir].end
      });
    } else if (jenis === "precheck") {
      const prevTeks = prev ? prev.text : "";
      const prevBoleh = [
        "", ";", "then", "do", "else", "repeat", "end",
        "}", ")", "]"
      ];
      const prevExpr = [
        "=", "(", ",", "return", "and", "or", "not",
        "+", "-", "*", "/", "%", "^", "..", "==",
        "~=", "<", ">", "<=", ">=", "#", "in", "if",
        "while", "elseif", "until", "local", "{",
        "//", "+=", "-=", "*=", "/=", "%=", "^=",
        "..="
      ];

      if (
        prevExpr.includes(prevTeks) ||
        (prev && prev.type === "ident" &&
          !prevBoleh.includes(prevTeks) &&
          !["true", "false", "nil"].includes(prevTeks))
      ) {
        throw new Error(
          "LS_PRECHECK must be its own statement, " +
          "it cannot be inside an expression"
        );
      }

      if (args.length !== 2) {
        throw new Error(
          "LS_PRECHECK arguments must be function, expected"
        );
      }

      const fn = parseFunctionArg(sig, args[0], t.text);
      const expected = parseExpectedMacro(
        src, sig, args[1]
      );

      macro.expected = expected.values;
      macro.isArray = expected.isArray;
      macro.codeParts.push({
        start: sig[fn.fnAwal].start,
        end: sig[fn.fnAkhir].end
      });
    } else if (jenis === "crypto") {
      if (args.length !== 1 && args.length !== 3) {
        throw new Error(
          t.text + " arguments must be (string), " +
          "(function), (string, key64hex, runtimeKey), " +
          "or (function, key64hex, runtimeKey)"
        );
      }

      if (sig[args[0].awal].text === "function") {
        macro.cryptoMode = "func";

        const fn = parseFunctionArg(sig, args[0], t.text);

        macro.codeParts.push({
          start: sig[fn.fnAwal].start,
          end: sig[fn.fnAkhir].end
        });
      } else {
        macro.cryptoMode = "string";
        macro.stringBytes = parseStringBytes(
          teksArg(src, sig, args[0]),
          t.text
        );
      }

      if (args.length === 3) {
        macro.keyHex = parseKeyMacro(
          src, sig, args[1], t.text
        );
        macro.runtimeArg = parseRuntimeMacro(
          sig, args[2], t.text
        );
      }
    } else if (jenis === "encstring") {
      if (args.length !== 1 && args.length !== 3) {
        throw new Error(
          t.text + " arguments must be (string) or " +
          "(string, key64hex, runtimeKey)"
        );
      }

      macro.stringBytes = parseStringBytes(
        teksArg(src, sig, args[0]),
        t.text
      );

      if (args.length === 3) {
        macro.keyHex = parseKeyMacro(
          src, sig, args[1], t.text
        );
        macro.runtimeArg = parseRuntimeMacro(
          sig, args[2], t.text
        );
      }
    } else if (jenis === "encfunc") {
      const directive =
        args.length === 0 ||
        (args.length === 2 &&
          sig[args[0].awal].text !== "function");

      if (directive) {
        const fn = cariFunctionTerdekat(sig, i);

        if (!fn || fn.body !== i) {
          throw new Error(
            t.text + " directive must be the first statement " +
            "inside the function, or use " +
            t.text + "(function() ... end)"
          );
        }

        if (args.length === 2) {
          macro.keyHex = parseKeyMacro(
            src, sig, args[0], t.text
          );
          macro.runtimeArg = parseRuntimeMacro(
            sig, args[1], t.text
          );
        }

        macro.directive = true;
        macro.gantiAwal = fn.awal;
        macro.gantiAkhir = fn.akhir;
        macro.captureIdx = fn.awal;

        const sebelumFn = sig[fn.awal - 1];
        const namaFn = sig[fn.awal + 1];
        let prefix = "";
        let paramsText = src.slice(
          sig[fn.paramsAwal].start,
          sig[i].start
        );

        if (
          sebelumFn &&
          sebelumFn.text === "local" &&
          namaFn &&
          namaFn.type === "ident"
        ) {
          macro.gantiPrefix = namaFn.text + "=";
          macro.captureTambah.add(namaFn.text);
        } else if (
          namaFn &&
          namaFn.type === "ident" &&
          fn.paramsAwal > fn.awal + 1
        ) {
          const path = [];
          let method = false;

          for (
            let j = fn.awal + 1;
            j < fn.paramsAwal;
            j++
          ) {
            if (sig[j].text === ":") {
              method = true;
              path.push(".");
            } else {
              path.push(sig[j].text);
            }
          }

          macro.gantiPrefix = path.join("") + "=";

          if (method) {
            const isiParams = src.slice(
              sig[fn.paramsAwal].end,
              sig[fn.paramsAkhir].start
            );

            paramsText = "(self" +
              (isiParams.trim() ? "," : "") +
              src.slice(
                sig[fn.paramsAwal].end,
                sig[i].start
              );
          }
        } else {
          macro.gantiPrefix = "";
        }

        macro.codePrefix = "function";
        macro.codeParts.push({
          start: null,
          end: null,
          text: paramsText
        });
        macro.codeParts.push({
          start: sig[tutup].end,
          end: sig[fn.akhir].end
        });
      } else {
        if (args.length !== 1 && args.length !== 3) {
          throw new Error(
            t.text + " arguments must be (function), " +
            "(function, key64hex, runtimeKey), atau " +
            "a directive at the start of a function"
          );
        }

        const fn = parseFunctionArg(sig, args[0], t.text);

        macro.codeParts.push({
          start: sig[fn.fnAwal].start,
          end: sig[fn.fnAkhir].end
        });

        if (args.length === 3) {
          macro.keyHex = parseKeyMacro(
            src, sig, args[1], t.text
          );
          macro.runtimeArg = parseRuntimeMacro(
            sig, args[2], t.text
          );
        }
      }
    } else if (jenis === "crash") {
      if (args.length !== 0) {
        throw new Error(
          "LS_CRASH arguments must be empty, use LS_CRASH()"
        );
      }
    } else if (jenis === "encnum") {
      if (args.length !== 1) {
        throw new Error(
          t.text + " argument must be 1 integer literal"
        );
      }

      macro.nilai = parseIntegerMacro(
        teksArg(src, sig, args[0])
      );

      if (macro.nilai === null) {
        throw new Error(
          t.text + " argument must be an integer literal"
        );
      }
    } else if (jenis === "opaque") {
      if (
        args.length !== 1 ||
        args[0].awal !== args[0].akhir ||
        !["true", "false"].includes(
          sig[args[0].awal].text
        )
      ) {
        throw new Error(
          "LS_OPAQUE argument must be true or false"
        );
      }

      macro.boolValue =
        sig[args[0].awal].text === "true";
    } else if (jenis === "assume") {
      if (args.length !== 2) {
        throw new Error(
          "LS_ASSUME arguments must be " +
          "(expression, expectedInteger)"
        );
      }

      const expected = parseIntegerMacro(
        teksArg(src, sig, args[1])
      );

      if (expected === null) {
        throw new Error(
          "LS_ASSUME expected must be an integer literal"
        );
      }

      macro.expected = [expected];
      macro.runtimeArg = args[0];
    } else if (jenis === "rewrite") {
      if (args.length !== 1) {
        throw new Error(
          "LS_REWRITE argument must be 1 expression"
        );
      }

      macro.runtimeArg = args[0];
    }

    macros.push(macro);
  }

  if (macros.length === 0) {
    let replaced = src;

    gantiLain
      .sort(function (a, b) {
        return b.start - a.start;
      })
      .forEach(function (g) {
        replaced = replaced.slice(0, g.start) +
          g.text +
          replaced.slice(g.end);
      });

    return {
      src: replaced,
      list: [],
      prechecks: [],
      key: "",
      map: null
    };
  }

  macros.forEach(function (macro) {
    let parent = null;

    macros.forEach(function (lain) {
      if (lain === macro) {
        return;
      }

      if (
        lain.gantiAwal <= macro.gantiAwal &&
        lain.gantiAkhir >= macro.gantiAkhir &&
        (lain.gantiAkhir - lain.gantiAwal) >
          (macro.gantiAkhir - macro.gantiAwal)
      ) {
        if (
          !parent ||
          (lain.gantiAkhir - lain.gantiAwal) <
            (parent.gantiAkhir - parent.gantiAwal)
        ) {
          parent = lain;
        }
      }
    });

    macro.parent = parent;
  });

  macros.forEach(function (macro) {
    let p = macro.parent;

    while (p) {
      if (
        p.jenis === "precheck" &&
        (macro.jenis === "encstring" ||
          macro.jenis === "encfunc" ||
          macro.jenis === "crypto")
      ) {
        throw new Error(
          macro.nama + " cannot be inside LS_PRECHECK"
        );
      }

      p = p.parent;
    }
  });

  const urutKecil = macros.slice().sort(function (a, b) {
    return (a.gantiAkhir - a.gantiAwal) -
      (b.gantiAkhir - b.gantiAwal);
  });

  urutKecil.forEach(function (macro) {
    if (macro.jenis !== "precheck") {
      let nama = "__lsm" + teksAcak(6);

      while (src.includes(nama)) {
        nama = "__lsm" + teksAcak(6);
      }

      macro.name = nama;
    }
  });

  function anakLangsung(macro) {
    return macros.filter(function (lain) {
      return lain.parent === macro;
    });
  }

  function terapkanAnak(teks, offset, macro) {
    const anak = anakLangsung(macro)
      .filter(function (child) {
        const start = sig[child.gantiAwal].start;
        const end = sig[child.gantiAkhir].end;

        return start >= offset &&
          end <= offset + teks.length;
      })
      .sort(function (a, b) {
        return sig[b.gantiAwal].start -
          sig[a.gantiAwal].start;
      });

    let hasil = teks;

    anak.forEach(function (child) {
      const start = sig[child.gantiAwal].start - offset;
      const end = sig[child.gantiAkhir].end - offset;

      hasil = hasil.slice(0, start) +
        child.replacement +
        hasil.slice(end);
    });

    return hasil;
  }

  urutKecil.forEach(function (macro) {
    if (macro.codeParts.length > 0) {
      macro.code = macro.codePrefix +
        macro.codeParts.map(function (part) {
          if (part.text !== undefined) {
            return part.text;
          }

          const teks = src.slice(part.start, part.end);

          return terapkanAnak(teks, part.start, macro);
        }).join("");
    }

    let runtimeText = "";

    if (macro.runtimeArg) {
      const start = sig[macro.runtimeArg.awal].start;
      const teks = teksArg(src, sig, macro.runtimeArg);

      runtimeText = terapkanAnak(teks, start, macro);
    }

    if (macro.jenis === "precheck") {
      macro.replacement = ";";
    } else if (macro.jenis === "native") {
      macro.replacement = macro.name;
    } else {
      macro.replacement =
        (macro.gantiPrefix || "") +
        macro.name + "(" + runtimeText + ")";
    }
  });

  const topMacros = macros.filter(function (macro) {
    return !macro.parent;
  });
  const ganti = topMacros.map(function (macro) {
    return {
      start: sig[macro.gantiAwal].start,
      end: sig[macro.gantiAkhir].end,
      text: macro.replacement
    };
  });

  gantiLain.forEach(function (g) {
    const diDalamMacro = topMacros.some(function (macro) {
      return g.start >= sig[macro.gantiAwal].start &&
        g.end <= sig[macro.gantiAkhir].end;
    });

    if (!diDalamMacro) {
      ganti.push(g);
    }
  });

  let replaced = src;

  ganti
    .sort(function (a, b) {
      return b.start - a.start;
    })
    .forEach(function (g) {
      replaced = replaced.slice(0, g.start) +
        g.text +
        replaced.slice(g.end);
    });

  const map = localTopLevel(pisahStatement(replaced));
  const pakaiSlot = new Set(Object.values(map));
  const list = macros
    .filter(function (macro) {
      return macro.jenis !== "precheck";
    })
    .sort(function (a, b) {
      return a.gantiAwal - b.gantiAwal;
    });
  const prechecks = macros
    .filter(function (macro) {
      return macro.jenis === "precheck";
    })
    .sort(function (a, b) {
      return a.idx - b.idx;
    });

  list.forEach(function (entry) {
    let slot = teksAcak(6);

    while (pakaiSlot.has(slot)) {
      slot = teksAcak(6);
    }

    pakaiSlot.add(slot);
    entry.slot = slot;
    map[entry.name] = slot;
  });

  const placeholderMap = {};

  list.forEach(function (entry) {
    placeholderMap[entry.name] = entry.slot;
  });

  list.forEach(function (entry) {
    if (!entry.code) {
      return;
    }

    entry.capture = localDiDalam(
      sig, entry.captureIdx, map
    );

    entry.captureTambah.forEach(function (nama) {
      if (!map[nama]) {
        entry.capture.add(nama);
      }
    });

    const cek = transformNative(
      entry.code, map, "__lsenvcek"
    );

    cek.free.forEach(function (nama) {
      if (entry.capture.has(nama)) {
        throw new Error(
          entry.nama + " cannot capture local " +
          nama + " inside a function, put it at " +
          "top level or pass it as a parameter"
        );
      }
    });
  });

  const topNames = new Set(
    Object.keys(map).filter(function (nama) {
      return !placeholderMap[nama];
    })
  );

  prechecks.forEach(function (entry) {
    entry.capture = localDiDalam(
      sig, entry.idx, placeholderMap
    );

    const cek = transformNative(
      entry.code, placeholderMap, "__lsenvcek"
    );

    cek.free.forEach(function (nama) {
      if (
        entry.capture.has(nama) ||
        topNames.has(nama)
      ) {
        throw new Error(
          "LS_PRECHECK cannot capture local " +
          nama + ", precheck runs before main, " +
          "check globals or the executor only"
        );
      }
    });
  });

  return {
    src: replaced,
    list: list,
    prechecks: prechecks,
    key: teksAcak(18),
    map: map
  };
}

function ekstrakNoVirtualize(src) {
  return ekstrakMacro(src);
}

function stripNoVirtualize(code) {
  let hasil = code;

  while (true) {
    const sig = sigLua(tokenLua(hasil));
    let ketemu = false;

    for (let i = 0; i < sig.length; i++) {
      const t = sig[i];

      if (
        t.type !== "ident" ||
        t.text !== "LS_NO_VIRTUALIZE"
      ) {
        continue;
      }

      const prev = sig[i - 1];

      if (
        prev &&
        (prev.text === "." || prev.text === ":")
      ) {
        continue;
      }

      const buka = sig[i + 1];

      if (!buka || buka.text !== "(") {
        continue;
      }

      const tutup = akhirKurung(sig, i + 1);
      const fn = sig[i + 2];

      if (!fn || fn.text !== "function" || tutup < 0) {
        continue;
      }

      const akhirFn = akhirFunction(sig, i + 2);

      if (akhirFn !== tutup - 1) {
        continue;
      }

      const isi = hasil.slice(
        sig[i + 2].start,
        sig[akhirFn].end
      );

      hasil = hasil.slice(0, t.start) + isi +
        hasil.slice(sig[tutup].end);
      ketemu = true;
      break;
    }

    if (!ketemu) {
      return hasil;
    }
  }
}

function akhirType(sig, awal) {
  let i = awal;

  function primary() {
    if (!sig[i]) {
      return;
    }

    if (sig[i].text === "{" ||
        sig[i].text === "(" ||
        sig[i].text === "[") {
      i = akhirPasangan(sig, i) + 1;
    } else {
      i += 1;

      while (sig[i] && sig[i].text === ".") {
        i += 2;
      }

      if (sig[i] && sig[i].text === "<") {
        let depth = 0;

        while (sig[i]) {
          if (sig[i].text === "<") {
            depth += 1;
          }

          if (sig[i].text === ">") {
            depth -= 1;
          }

          i += 1;

          if (depth === 0) {
            break;
          }
        }
      }
    }

    while (sig[i] && sig[i].text === "?") {
      i += 1;
    }

    if (sig[i] && sig[i].text === "->") {
      i += 1;
      primary();
    }
  }

  primary();

  while (sig[i] &&
         (sig[i].text === "|" ||
          sig[i].text === "&")) {
    i += 1;
    primary();
  }

  return i;
}

function angkaNative(teks) {
  if (/^0[bB][01_]+$/.test(teks)) {
    return hexAngka(parseInt(
      teks.slice(2).replace(/_/g, ""), 2
    ));
  }

  if (/^[0-9][0-9_]*$/.test(teks)) {
    return hexAngka(Number(
      teks.replace(/_/g, "")
    ));
  }

  return teks;
}

function transformNative(code, map, vEnv) {
  code = stripNoVirtualize(code);

  const sig = sigLua(tokenLua(code));
  const ganti = new Map();
  const skip = new Set();
  const free = new Set();
  const pakai = new Set([vEnv]);

  sig.forEach(function (t) {
    if (t.type === "ident") {
      pakai.add(t.text);
    }
  });
  Object.keys(map || {}).forEach(function (nama) {
    pakai.add(nama);
  });

  const namaState = {
    n: 0,
    pakai: pakai
  };
  const keyword = new Set([
    "and", "or", "not", "in", "then", "do",
    "else", "elseif", "end", "function", "local",
    "for", "while", "repeat", "until", "return",
    "break", "continue", "true", "false", "nil",
    "goto"
  ]);
  const bracketSebelum = [];
  const stackSebelum = [];
  const bracketStack = [];

  sig.forEach(function (t) {
    bracketSebelum.push(bracketStack.length);
    stackSebelum.push(bracketStack.slice());

    if (t.text === "(" || t.text === "{" ||
        t.text === "[") {
      bracketStack.push(t.text);
    }

    if (t.text === ")" || t.text === "}" ||
        t.text === "]") {
      bracketStack.pop();
    }
  });

  const stack = [{
    locals: new Map(),
    pendingDo: 0
  }];
  let pending = [];

  function aktifPendingFrame(frame) {
    const sisa = [];

    pending.forEach(function (p) {
      if (p.frame === frame) {
        frame.locals.set(p.name, p.newName);
      } else {
        sisa.push(p);
      }
    });
    pending = sisa;
  }

  function aktifPendingDiSini(i) {
    const sisa = [];

    pending.forEach(function (p) {
      if (p.depth === stack.length &&
          p.bracket === bracketSebelum[i]) {
        p.frame.locals.set(p.name, p.newName);
      } else {
        sisa.push(p);
      }
    });
    pending = sisa;
  }

  function deklarasi(token, frame, langsung, i) {
    const baru = namaBaru(namaState);

    ganti.set(token, baru);
    skip.add(token);

    if (langsung) {
      frame.locals.set(token.text, baru);
    } else {
      pending.push({
        frame: frame,
        name: token.text,
        newName: baru,
        depth: stack.length,
        bracket: bracketSebelum[i]
      });
    }
  }

  function resolveNama(nama) {
    for (let f = stack.length - 1; f >= 0; f--) {
      if (stack[f].locals.has(nama)) {
        return stack[f].locals.get(nama);
      }
    }

    return null;
  }

  function referensi(token) {
    const baru = resolveNama(token.text);

    if (baru) {
      ganti.set(token, baru);
    } else if (map && map[token.text]) {
      ganti.set(
        token, vEnv + "." + map[token.text]
      );
    } else {
      free.add(token.text);
    }
  }

  function skipTypeHeader(i) {
    let bracket = 0;
    let angle = 0;
    let mode = false;

    for (let j = i + 1; j < sig.length; j++) {
      const t = sig[j];
      const prev = sig[j - 1];
      const antara = code.slice(prev.end, t.start);

      if (bracket === 0 && angle === 0 &&
          (t.text === "=" || t.text === ";" ||
           t.text === "do")) {
        break;
      }

      if (bracket === 0 && angle === 0 &&
          antara.includes("\n") &&
          prev.text !== "," && prev.text !== ":" &&
          t.text !== "," && t.text !== "=") {
        break;
      }

      if (mode) {
        skip.add(t);
      }

      if (bracket === 0 && angle === 0 &&
          t.text === ":") {
        mode = true;
        skip.add(t);
      } else if (bracket === 0 && angle === 0 &&
                 t.text === "," && mode) {
        mode = false;
        skip.delete(t);
      }

      if (t.text === "(" || t.text === "{" ||
          t.text === "[") {
        bracket += 1;
      }

      if (t.text === ")" || t.text === "}" ||
          t.text === "]") {
        if (bracket === 0) {
          break;
        }

        bracket -= 1;
      }

      if (mode && t.text === "<") {
        angle += 1;
      }

      if (mode && t.text === ">" && angle > 0) {
        angle -= 1;
      }
    }
  }

  function batasStatement(i) {
    const t = sig[i];
    const prev = sig[i - 1];

    if (!prev || pending.length === 0) {
      return;
    }

    if (t.text === ";" || t.text === "end" ||
        t.text === "else" || t.text === "elseif" ||
        t.text === "until") {
      aktifPendingDiSini(i);
      return;
    }

    const prevAkhir =
      prev.type === "ident" ||
      prev.type === "number" ||
      prev.type === "string" ||
      prev.text === ")" || prev.text === "}" ||
      prev.text === "]" || prev.text === "...";
    const mulai = [
      "local", "if", "for", "while", "repeat",
      "do", "return", "break", "continue"
    ];
    const sambung = [
      "and", "or", "in", "then", "do",
      "else", "elseif", "end", "until"
    ];

    if (prevAkhir &&
        (mulai.includes(t.text) ||
         (t.type === "ident" &&
          !sambung.includes(t.text)))) {
      aktifPendingDiSini(i);
    }
  }

  for (let i = 0; i < sig.length; i++) {
    const t = sig[i];

    batasStatement(i);

    if (skip.has(t)) {
      continue;
    }

    if (t.type === "number") {
      ganti.set(t, angkaNative(t.text));
      continue;
    }

    if (t.type !== "ident") {
      continue;
    }

    if (t.text === "function") {
      const frame = {
        locals: new Map(),
        pendingDo: 0
      };
      let j = i + 1;

      while (sig[j] && sig[j].text !== "(") {
        j += 1;
      }

      for (let k = i + 1; k < j; k++) {
        const nt = sig[k];

        if (nt.type === "ident" && k === i + 1 &&
            !skip.has(nt)) {
          referensi(nt);
        }

        if (nt.text === ":") {
          frame.locals.set("self", "self");
        }

        skip.add(nt);
      }

      stack.push(frame);

      if (sig[j]) {
        const tutup = akhirKurung(sig, j);

        namaParamDari(sig, j, tutup).forEach(
          function (p) {
            deklarasi(p, frame, true, i);
          }
        );

        for (let k = j; k <= tutup; k++) {
          skip.add(sig[k]);
        }

        if (sig[tutup + 1] &&
            sig[tutup + 1].text === ":") {
          const akhir = akhirType(sig, tutup + 2);

          for (let k = tutup + 1; k < akhir; k++) {
            skip.add(sig[k]);
          }
        }
      }

      continue;
    }

    if (t.text === "local") {
      const isFunction = sig[i + 1] &&
        sig[i + 1].text === "function";
      const frame = stack[stack.length - 1];

      namaLocalDari(sig, i).forEach(function (p) {
        deklarasi(p, frame, isFunction, i);
      });
      skipTypeHeader(i);
      continue;
    }

    if (t.text === "for") {
      const frame = {
        locals: new Map(),
        pendingDo: 1
      };

      stack.push(frame);
      namaForDari(sig, i).forEach(function (p) {
        deklarasi(p, frame, false, i);
      });
      skipTypeHeader(i);
      continue;
    }

    if (t.text === "while" || t.text === "if" ||
        t.text === "repeat") {
      stack.push({
        locals: new Map(),
        pendingDo: t.text === "while" ? 1 : 0
      });
      continue;
    }

    if (t.text === "do") {
      const top = stack[stack.length - 1];

      if (top.pendingDo > 0) {
        top.pendingDo -= 1;
        aktifPendingFrame(top);
      } else {
        stack.push({
          locals: new Map(),
          pendingDo: 0
        });
      }

      continue;
    }

    if (t.text === "else" || t.text === "elseif") {
      const top = stack[stack.length - 1];

      top.locals.clear();
      pending = pending.filter(function (p) {
        return p.frame !== top;
      });
      continue;
    }

    if (t.text === "end" || t.text === "until") {
      if (stack.length > 1) {
        stack.pop();
      }

      continue;
    }

    if (keyword.has(t.text)) {
      continue;
    }

    const prev = sig[i - 1];
    const next = sig[i + 1];
    const dalamTabel =
      stackSebelum[i][
        stackSebelum[i].length - 1
      ] === "{";

    if (prev && (prev.text === "." ||
                 prev.text === ":" ||
                 prev.text === "goto")) {
      continue;
    }

    if (dalamTabel && next && next.text === "=" &&
        prev && (prev.text === "{" ||
                 prev.text === ",")) {
      continue;
    }

    referensi(t);
  }

  function perluSpasi(prev, prevTeks, t, teks) {
    if ((prev.type === "ident" ||
         prev.type === "number") &&
        (t.type === "ident" ||
         t.type === "number")) {
      return true;
    }

    const pasangan =
      prevTeks.slice(-1) + teks.slice(0, 1);
    const gabung = [
      "--", "..", "==", "~=", "<=", ">=",
      "//", "::", "+=", "-=", "*=", "/=",
      "%=", "^="
    ];

    if (gabung.includes(pasangan)) {
      return true;
    }

    if (prev.type === "number" &&
        teks.startsWith(".")) {
      return true;
    }

    if (prevTeks.endsWith(".") &&
        t.type === "number") {
      return true;
    }

    return false;
  }

  let hasil = "";

  sig.forEach(function (t, i) {
    const teks = ganti.get(t) || t.text;

    if (i > 0) {
      const prev = sig[i - 1];
      const prevTeks = ganti.get(prev) || prev.text;

      if (perluSpasi(prev, prevTeks, t, teks)) {
        hasil += " ";
      }
    }

    hasil += teks;
  });

  return {
    code: hasil,
    free: free
  };
}

function hashBytesMacro(bytes) {
  let h = 5381;

  bytes.forEach(function (b) {
    h = (h * 33 + b) % 4294967296;
  });

  return h;
}

function hashTeksMacro(teks) {
  return hashBytesMacro(
    Array.from(new TextEncoder().encode(teks))
  );
}

function hashPrecheckMacro(values, isArray) {
  return hashTeksMacro(
    (isArray ? "a:" : "s:") + values.join(",")
  );
}

function totalPrecheckMacro(prechecks) {
  let total = 5381;

  prechecks.forEach(function (entry) {
    total = (
      total +
      hashPrecheckMacro(entry.expected, entry.isArray) +
      2654435769
    ) % 4294967296;
  });

  return total;
}

function keyBytesDariHex(hex) {
  const bytes = [];

  for (let i = 0; i < 64; i += 2) {
    bytes.push(parseInt(hex.slice(i, i + 2), 16));
  }

  return bytes;
}

function randomBytesMacro(n) {
  const bytes = [];

  if (
    typeof crypto !== "undefined" &&
    crypto.getRandomValues
  ) {
    const arr = new Uint8Array(n);

    crypto.getRandomValues(arr);
    arr.forEach(function (b) {
      bytes.push(b);
    });
    return bytes;
  }

  for (let i = 0; i < n; i++) {
    bytes.push(Math.floor(Math.random() * 256));
  }

  return bytes;
}

function randomSeedMacro() {
  const b = randomBytesMacro(4);

  return (
    b[0] * 16777216 +
    b[1] * 65536 +
    b[2] * 256 +
    b[3]
  ) % 4294967296;
}

function keyBytesDariSeed(seed) {
  const bytes = [];
  let state = seed % 4294967296;

  for (let i = 0; i < 32; i++) {
    state = (state * 1664525 + 1013904223) % 4294967296;
    bytes.push(Math.floor(state / 16777216) % 256);
  }

  return bytes;
}

function encryptMacro(bytes, keyBytes, salt) {
  let state = (
    (salt ^ hashBytesMacro(keyBytes)) >>> 0
  );

  return bytes.map(function (byte, i) {
    state = (state * 1664525 + 1013904223) % 4294967296;

    const ks = Math.floor(state / 16777216) % 256;

    return (
      byte ^
      ks ^
      (((i + 1) * 17) % 256) ^
      keyBytes[i % keyBytes.length]
    );
  });
}

function cipherChunksMacro(cipherBytes) {
  const enc = encodeBase91(cipherBytes);
  const chunks = [];

  for (let i = 0; i < enc.length; i += 48) {
    chunks.push(enc.slice(i, i + 48));
  }

  if (chunks.length === 0) {
    chunks.push("");
  }

  return chunks;
}

function jumlahJunkSkala(skala, base, per, max) {
  return Math.min(
    max,
    base + Math.floor(Math.max(0, skala || 0) / per)
  );
}

function buatHelperMacro(namaState, vXor) {
  const vProxy = namaBaru(namaState);
  const vCrypto = namaBaru(namaState);
  const vDecrypt = namaBaru(namaState);
  const vKeyHex = namaBaru(namaState);
  const parts = [];

  parts.push(
    "local " + vProxy + "=function(t) " +
    "return setmetatable({},{__index=function(_,k) " +
    "return t[k] end,__newindex=function(_,k,v) " +
    "t[k]=v end,__len=function() return #t end}) end"
  );
  parts.push(
    "local " + vCrypto + "=(function() " +
    buatCryptoLua() +
    " end)()"
  );
  parts.push(
    "local " + vDecrypt +
    "=function(a,b,c,d,e) " +
    "return " + vCrypto + "[2](a,b,c," +
    "d,e) end"
  );
  parts.push(
    "local " + vKeyHex + "=function(hex) " +
    "if type(hex)~=" + luaLong("string") +
    " or #hex~=64 then return nil end;" +
    "local out={};for i=1,64,2 do " +
    "local part=string.sub(hex,i,i+1);" +
    "if not string.match(part," +
    luaLong("^%x%x$") + ") then return nil end;" +
    "out[#out+1]=string.char(tonumber(part,16)) end;" +
    "return table.concat(out) end"
  );

  return {
    code: parts.join(";"),
    proxy: vProxy,
    crypto: vCrypto,
    decrypt: vDecrypt,
    keyHex: vKeyHex
  };
}

function potongTeksMacro(teks) {
  const chunks = [];

  for (let i = 0; i < teks.length; i += 48) {
    chunks.push(teks.slice(i, i + 48));
  }

  if (chunks.length === 0) {
    chunks.push("");
  }

  return chunks;
}

function blokCipherMacro(namaState, helper, paket) {
  function buat(teks) {
    const vNama = namaBaru(namaState);
    const isi = potongTeksMacro(teks).map(function (chunk) {
      return luaLong(chunk);
    }).join(",");

    return {
      nama: vNama,
      code: "local " + vNama + "=" +
        helper.proxy + "({" + isi + "})",
      expr: "table.concat(" + vNama + ")"
    };
  }

  const nonce = buat(paket.nonce);
  const cipher = buat(paket.cipher);
  const tag = buat(paket.tag);

  return {
    code: [nonce.code, cipher.code, tag.code].join(";"),
    nonce: nonce.expr,
    cipher: cipher.expr,
    tag: tag.expr
  };
}

function blokKeyMacro(
  namaState, helper, entry, keyBytes, vKeyBytes
) {
  const vKey = namaBaru(namaState);

  if (entry.keyHex) {
    const expected = lsBase91Encode(lsSha256(
      lsTeksKeBytes(entry.keyHex.toLowerCase())
    ));

    return {
      nama: vKey,
      code: "",
      ambil: function (vRuntime, vXor, systemWarn, kodeErr) {
        return "local " + vKeyBytes + "=" +
          helper.keyHex + "(" + vRuntime + ");" +
          "if not " + vKeyBytes + " or " +
          helper.crypto + "[3](" +
          helper.crypto + "[1](string.lower(" +
          vRuntime + ")))~=" + luaLong(expected) +
          " then " +
          kodeWarn(systemWarn) +
          ";error(" + luaLong("[LuauShield] LS-" + kodeErr) +
          ",0) end";
      }
    };
  }

  const isi = potongTeksMacro(
    lsBase91Encode(keyBytes)
  ).map(function (chunk) {
    return luaLong(chunk);
  }).join(",");

  return {
    nama: vKey,
    code: "local " + vKey + "=" + helper.proxy +
      "({" + isi + "})",
    ambil: function () {
      return "local " + vKeyBytes + "=" +
        helper.crypto + "[4](table.concat(" +
        vKey + "))";
    }
  };
}

function bungkusMacro(code, macro, stateDummy) {
  const vGen = "_lsgen" + teksAcak(8);
  const vReg = "_lsreg" + teksAcak(8);
  const vEnv = "_lsenv" + teksAcak(8);
  const vRet = "_lsret" + teksAcak(8);
  const vTotal = "_lstotal" + teksAcak(8);
  const vGagal = "_lsgagal" + teksAcak(8);
  const placeholderMap = {};

  macro.list.forEach(function (entry) {
    placeholderMap[entry.name] = entry.slot;
  });

  const namaState = {
    n: 0,
    pakai: new Set()
  };
  const pakaiTeks = [code];

  macro.list.forEach(function (entry) {
    if (entry.code) {
      pakaiTeks.push(entry.code);
    }
  });
  macro.prechecks.forEach(function (entry) {
    pakaiTeks.push(entry.code);
  });
  pakaiTeks.forEach(function (teks) {
    tokenLua(teks).forEach(function (t) {
      if (t.type === "ident") {
        namaState.pakai.add(t.text);
      }
    });
  });
  Object.keys(macro.map || {}).forEach(function (nama) {
    namaState.pakai.add(nama);
  });
  [vGen, vReg, vEnv, vRet, vTotal, vGagal].forEach(
    function (nama) {
      namaState.pakai.add(nama);
    }
  );

  const xor = buatXor(namaState);
  const vXor = xor.nama;
  const perluHelper =
    macro.prechecks.length > 0 ||
    macro.list.some(function (entry) {
      return entry.jenis !== "native";
    });
  const helper = perluHelper
    ? buatHelperMacro(namaState, vXor)
    : null;
  const setupBlok = [];

  macro.list.forEach(function (entry, i) {
    if (entry.jenis === "native") {
      const hasil = transformNative(
        entry.code, macro.map, vEnv
      );
      let fnCode = hasil.code;

      if (
        entry.nama === "LS_JIT" ||
        entry.nama === "LS_JIT_MAX"
      ) {
        const jumlahWrap =
          entry.nama === "LS_JIT_MAX"
            ? jumlahJunkSkala(
                entry.code ? entry.code.length : 0,
                10, 256, 32
              )
            : 4;
        const junkWrap = buatJunkFuse(
          namaState, vXor, jumlahWrap, 4096
        );

        fnCode = "(function() " +
          junkWrap.join(";") + ";return " +
          hasil.code + " end)()";
      }

      setupBlok.push(
        vReg + "[" + (i + 1) + "]=" + fnCode +
        ";" + vEnv + "." + entry.slot + "=" +
        vReg + "[" + (i + 1) + "]"
      );
      return;
    }

    if (
      entry.jenis === "crash" ||
      entry.jenis === "encnum" ||
      entry.jenis === "opaque" ||
      entry.jenis === "assume" ||
      entry.jenis === "rewrite"
    ) {
      const vRuntime = namaBaru(namaState);
      let decoder;

      if (entry.jenis === "crash") {
        decoder =
          "function() " + kodeWarn("crash") +
          ";error(" + luaLong("[LuauShield] LS-710") +
          ",0) end";
      } else if (entry.jenis === "encnum") {
        let sisa = BigInt(entry.nilai);
        const negatif = sisa < 0n;

        if (negatif) {
          sisa = -sisa;
        }

        const potongan = [];
        let pangkat = 1n;

        while (sisa > 0n || potongan.length === 0) {
          const chunk = Number(sisa % 65536n);
          const kunci = acak(1111, 99999);
          const enc = chunk + kunci;

          potongan.push(
            "(" + enc + "-" + kunci + ")*" +
            pangkat.toString()
          );
          sisa = sisa / 65536n;
          pangkat = pangkat * 65536n;
        }

        decoder =
          "function() return " +
          (negatif ? "-" : "") + "(" +
          potongan.join("+") + ") end";
      } else if (entry.jenis === "opaque") {
        const a = acak(111, 9999);
        const b = acak(111, 9999);
        const c = acak(111, 99999);
        const m = acak(997, 99991);
        const r = (a * b + c) % m;
        const target = entry.boolValue
          ? r
          : (r + 1) % m;

        decoder =
          "function() return ((" + a + "*" + b +
          "+" + c + ")%" + m + "==" + target +
          ") end";
      } else if (entry.jenis === "assume") {
        decoder =
          "function(" + vRuntime + ") " +
          "if " + vRuntime + "~=" +
          entry.expected[0] + " then " +
          kodeWarn("assume") + ";error(" +
          luaLong("[LuauShield] LS-1104") +
          ",0) end;return " + vRuntime + " end";
      } else {
        const a = acak(1111, 99999);

        decoder =
          "function(" + vRuntime + ") return (((" +
          vRuntime + "+" + a + ")*33-" + (a * 33) +
          ")/33) end";
      }

      setupBlok.push(
        vEnv + "." + entry.slot + "=" + decoder +
        ";" + vReg + "[" + (i + 1) + "]=" +
        vEnv + "." + entry.slot
      );
      return;
    }

    let plainBytes;
    const modeString =
      entry.jenis === "encstring" ||
      (entry.jenis === "crypto" &&
        entry.cryptoMode === "string");

    if (modeString) {
      plainBytes = entry.stringBytes;
    } else {
      const hasil = transformNative(
        entry.code, macro.map, vEnv
      );
      const chunkCode =
        "return function(" + vEnv + ") return " +
        hasil.code + " end";

      plainBytes = Array.from(
        new TextEncoder().encode(chunkCode)
      );
    }

    const secret1 = entry.keyHex
      ? keyBytesDariHex(entry.keyHex)
      : randomBytesMacro(32);
    const vRuntime = namaBaru(namaState);
    const vKeyBytes = namaBaru(namaState);
    const key1 = blokKeyMacro(
      namaState, helper, entry, secret1, vKeyBytes
    );
    const kodeErr = entry.jenis === "crypto"
      ? 1105
      : (entry.jenis === "encstring" ? 1102 : 1103);
    const ambilKey1 = entry.keyHex
      ? key1.ambil(vRuntime, vXor, entry.jenis, kodeErr)
      : key1.ambil();
    const blokParts = [];
    let ambilPlain;

    if (entry.jenis === "crypto") {
      const labelInner = teksAcak(12);
      const labelOuter = teksAcak(12);
      const secret2 = entry.keyHex
        ? lsSha256(
            lsTeksKeBytes(labelOuter)
              .concat([0], secret1)
          )
        : randomBytesMacro(32);
      const inner = lsSegel(
        secret1, labelInner, plainBytes
      );
      const innerText = inner.nonce + "\n" +
        inner.cipher + "\n" + inner.tag;
      const outer = lsSegel(
        secret2, labelOuter,
        lsTeksKeBytes(innerText)
      );
      const cipher = blokCipherMacro(
        namaState, helper, outer
      );
      const vKeyBytes2 = namaBaru(namaState);
      const key2 = blokKeyMacro(
        namaState, helper, {}, secret2, vKeyBytes2
      );
      const vOuter = namaBaru(namaState);
      const vP1 = namaBaru(namaState);
      const vP2 = namaBaru(namaState);
      const vPlain = namaBaru(namaState);

      blokParts.push(cipher.code);

      if (key1.code) {
        blokParts.push(key1.code);
      }

      blokParts.push(key2.code);
      ambilPlain =
        ambilKey1 + ";" + key2.ambil() + ";" +
        "local " + vOuter + "=" + helper.decrypt +
        "(" + vKeyBytes2 + "," +
        luaLong(labelOuter) + "," +
        cipher.nonce + "," + cipher.cipher + "," +
        cipher.tag + ");" +
        "if not " + vOuter + " then " +
        kodeWarn(entry.jenis) + ";error(" +
        luaLong("[LuauShield] LS-" + kodeErr) +
        ",0) end;" +
        "local " + vP1 + "=string.find(" + vOuter +
        "," + luaLong("\n") + ",1,true);" +
        "local " + vP2 + "=string.find(" + vOuter +
        "," + luaLong("\n") + "," + vP1 + "+1,true);" +
        "if not " + vP1 + " or not " + vP2 +
        " then " + kodeWarn(entry.jenis) + ";error(" +
        luaLong("[LuauShield] LS-" + kodeErr) +
        ",0) end;" +
        "local " + vPlain + "=" + helper.decrypt +
        "(" + vKeyBytes + "," +
        luaLong(labelInner) + "," +
        "string.sub(" + vOuter + ",1," + vP1 + "-1)," +
        "string.sub(" + vOuter + "," + vP1 + "+1," +
        vP2 + "-1)," +
        "string.sub(" + vOuter + "," + vP2 + "+1));" +
        "if not " + vPlain + " then " +
        kodeWarn(entry.jenis) + ";error(" +
        luaLong("[LuauShield] LS-" + kodeErr) +
        ",0) end;";
      ambilPlain = { code: ambilPlain, plain: vPlain };
    } else {
      const label = teksAcak(12);
      const paket = lsSegel(secret1, label, plainBytes);
      const cipher = blokCipherMacro(
        namaState, helper, paket
      );
      const vPlain = namaBaru(namaState);

      blokParts.push(cipher.code);

      if (key1.code) {
        blokParts.push(key1.code);
      }

      ambilPlain = {
        code: ambilKey1 + ";" +
          "local " + vPlain + "=" + helper.decrypt +
          "(" + vKeyBytes + "," + luaLong(label) + "," +
          cipher.nonce + "," + cipher.cipher + "," +
          cipher.tag + ");" +
          "if not " + vPlain + " then " +
          kodeWarn(entry.jenis) + ";error(" +
          luaLong("[LuauShield] LS-" + kodeErr) +
          ",0) end;",
        plain: vPlain
      };
    }

    let decoder;

    if (modeString) {
      decoder =
        "function(" + vRuntime + ") " +
        ambilPlain.code +
        "return " + ambilPlain.plain + " end";
    } else {
      const vChunk = namaBaru(namaState);
      const vFn = namaBaru(namaState);
      const vBox = namaBaru(namaState);

      decoder =
        "function(" + vRuntime + ") " +
        ambilPlain.code +
        "local " + vChunk + "=(loadstring or load)(" +
        ambilPlain.plain + ");" +
        "if not " + vChunk + " then " +
        kodeWarn(entry.jenis) + ";error(" +
        luaLong("[LuauShield] LS-" + kodeErr) +
        ",0) end;" +
        "local " + vFn + "=" + vChunk + "()(" +
        vEnv + ");" +
        "if type(" + vFn + ")~=" +
        luaLong("function") + " then " +
        kodeWarn(entry.jenis) + ";error(" +
        luaLong("[LuauShield] LS-" + kodeErr) +
        ",0) end;" +
        "local " + vBox + "=" + helper.proxy +
        "({fn=" + vFn + "});" +
        "return function(...) return " +
        vBox + ".fn(...) end end";
    }

    blokParts.push(
      vEnv + "." + entry.slot + "=" + decoder
    );
    blokParts.push(
      vReg + "[" + (i + 1) + "]=" +
      vEnv + "." + entry.slot
    );
    setupBlok.push(blokParts.join(";"));
  });

  const precheckBlok = macro.prechecks.map(
    function (entry) {
      const hasil = transformNative(
        entry.code, placeholderMap, vEnv
      );
      const vFn = namaBaru(namaState);
      const vOk = namaBaru(namaState);
      const vRes = namaBaru(namaState);
      const vVals = namaBaru(namaState);
      const vIsArray = namaBaru(namaState);
      const vValid = namaBaru(namaState);
      const vNum = namaBaru(namaState);
      const vHash = namaBaru(namaState);

      return "local " + vFn + "=" + hasil.code + ";" +
        "local " + vOk + "," + vRes + "=pcall(" +
        vFn + ");" +
        "if not " + vOk + " then " + vGagal +
        "=true else " +
        "local " + vVals + "={};" +
        "local " + vIsArray + "=type(" + vRes +
        ")==" + luaLong("table") + ";" +
        "local " + vValid + "=true;" +
        "if " + vIsArray + " then " +
        "for i=1,#" + vRes + " do " +
        "local " + vNum + "=tonumber(" + vRes +
        "[i]);" +
        "if not " + vNum + " or " + vNum +
        "%1~=0 or " + vNum +
        ">9007199254740991 or " + vNum +
        "<-9007199254740991 then " + vValid +
        "=false else " + vVals + "[#" + vVals +
        "+1]=string.format(" + luaLong("%.0f") +
        "," + vNum + ") end end " +
        "else local " + vNum + "=tonumber(" +
        vRes + ");" +
        "if (type(" + vRes + ")~=" +
        luaLong("number") + " and type(" + vRes +
        ")~=" + luaLong("string") + ") or not " +
        vNum + " or " + vNum + "%1~=0 or " +
        vNum + ">9007199254740991 or " + vNum +
        "<-9007199254740991 then " + vValid +
        "=false else " + vVals + "[1]=" +
        "string.format(" + luaLong("%.0f") + "," +
        vNum + ") end end;" +
        "if not " + vValid + " then " + vGagal +
        "=true else " +
        vTotal + "=" + vTotal + "..(" + vIsArray +
        " and " + luaLong("a:") + " or " +
        luaLong("s:") + ")..table.concat(" +
        vVals + "," + luaLong(",") + ").." +
        luaLong(";") + " end end";
    }
  );

  const macroBytes =
    macro.list.reduce(function (total, entry) {
      return total +
        (entry.code ? entry.code.length : 0) +
        (entry.stringBytes
          ? entry.stringBytes.length
          : 0);
    }, 0) +
    macro.prechecks.reduce(function (total, entry) {
      return total + entry.code.length;
    }, 0);
  const skala = code.length + macroBytes;
  const junkList = buatJunkFuse(
    namaState,
    vXor,
    jumlahJunkSkala(skala, 8, 4096, 36),
    Math.min(skala, 8192)
  );
  const junkGrup = [];

  for (let i = 0; i < junkList.length; i += 3) {
    junkGrup.push(
      junkList.slice(i, i + 3).join(";")
    );
  }

  const tengah = Math.ceil(junkGrup.length / 2);
  const blokList = junkGrup
    .slice(0, tengah)
    .concat(setupBlok)
    .concat(precheckBlok)
    .concat(junkGrup.slice(tengah));
  const cff = buatCFFStrong(
    namaState, blokList, skala
  );
  const parts = [];

  parts.push(
    "local " + vGen +
    "=(getgenv and getgenv()) or _G"
  );
  parts.push("local " + vEnv + "={}");
  parts.push(
    "local " + vReg + "={env=" + vEnv + "}"
  );
  parts.push(xor.code);

  if (helper) {
    parts.push(helper.code);
  }

  if (macro.prechecks.length > 0) {
    parts.push("local " + vTotal + "=[[]]");
    parts.push("local " + vGagal + "=false");
  }

  parts.push(vGen + "." + macro.key + "=" + vReg);
  parts.push(cff);

  const callArgs = stateDummy ? "{},..." : "...";

  if (macro.prechecks.length > 0) {
    const codeBytes = Array.from(
      new TextEncoder().encode(code)
    );
    const canonical = macro.prechecks.map(
      function (entry) {
        return (entry.isArray ? "a:" : "s:") +
          entry.expected.join(",") + ";";
      }
    ).join("");
    const labelPrecheck = teksAcak(12);
    const secretPrecheck = lsSha256(
      lsTeksKeBytes(labelPrecheck)
        .concat([0], lsTeksKeBytes(canonical))
    );
    const paketPrecheck = lsSegel(
      secretPrecheck, labelPrecheck, codeBytes
    );
    const cipher = blokCipherMacro(
      namaState, helper, paketPrecheck
    );
    const vSecret = namaBaru(namaState);
    const vPlain = namaBaru(namaState);
    const vChunk = namaBaru(namaState);

    parts.push(
      "if " + vGagal + " then " +
      vGen + "." + macro.key + "=nil;" +
      kodeWarn("precheck") +
      ";return nil end"
    );
    parts.push(cipher.code);
    parts.push(
      "local " + vSecret + "=" + helper.crypto +
      "[1](" + luaLong(labelPrecheck) +
      "..string.char(0).." + vTotal + ")"
    );
    parts.push(
      "local " + vPlain + "=" + helper.decrypt +
      "(" + vSecret + "," + luaLong(labelPrecheck) +
      "," + cipher.nonce + "," + cipher.cipher +
      "," + cipher.tag + ")"
    );
    parts.push(
      "if not " + vPlain + " then " +
      vGen + "." + macro.key + "=nil;" +
      kodeWarn("precheck") +
      ";return nil end"
    );
    parts.push(
      "local " + vChunk +
      "=(loadstring or load)(" + vPlain + ")"
    );
    parts.push(
      "if not " + vChunk + " then " +
      vGen + "." + macro.key + "=nil;" +
      kodeWarn("precheck") +
      ";return nil end"
    );
    parts.push(
      "local " + vRet + "=table.pack(pcall(" +
      "function(...) return " + vChunk + "(" +
      callArgs + ") end,...))"
    );
  } else {
    parts.push(
      "local " + vRet + "=table.pack(pcall(" +
      "function(...) return (function(...) " +
      code + " end)(" + callArgs + ") end,...))"
    );
  }

  parts.push(vGen + "." + macro.key + "=nil");
  parts.push(
    "if not " + vRet + "[1] then error(" +
    vRet + "[2],0) end"
  );
  parts.push(
    "table.remove(" + vRet + ",1);" +
    vRet + ".n=" + vRet + ".n-1"
  );
  parts.push(
    "return (table.unpack or unpack)(" +
    vRet + ",1," + vRet + ".n)"
  );

  return "return(function(...) " +
    parts.join(";") + " end)(...)";
}

function bungkusNoVirtualize(code, macro, stateDummy) {
  return bungkusMacro(code, macro, stateDummy);
}

function pisahStatement(src) {
  const tokens = tokenLua(src);
  const hasil = [];
  let start = 0;
  let depth = 0;
  let bracket = 0;
  let pendingDo = 0;
  let lastSig = null;

  function simpan(end) {
    const teks = src.slice(start, end).trim();

    if (teks && sigLua(tokenLua(teks)).length > 0) {
      hasil.push(teks);
    }
  }

  function sambung(last, next) {
    const lastSimbol = [
      "+", "-", "*", "/", "%", "^", "#", "..",
      "==", "~=", "<=", ">=", "<", ">", "=",
      ",", ".", ":", "(", "{", "[", "//",
      "+=", "-=", "*=", "/=", "%=", "^=", "..="
    ];
    const lastKata = [
      "and", "or", "not", "in", "then", "do",
      "else", "elseif", "function", "local"
    ];
    const nextSimbol = [
      ".", ":", ")", "]", "}", ",", "+", "-",
      "*", "/", "%", "^", "..", "==", "~=",
      "<=", ">=", "<", ">", "//"
    ];

    if (
      last.type === "symbol" &&
      lastSimbol.includes(last.text)
    ) {
      return true;
    }

    if (
      last.type === "ident" &&
      lastKata.includes(last.text)
    ) {
      return true;
    }

    if (
      next.type === "symbol" &&
      nextSimbol.includes(next.text)
    ) {
      return true;
    }

    return next.type === "ident" &&
      (next.text === "and" || next.text === "or");
  }

  tokens.forEach(function (token, idx) {
    if (
      token.type === "ident" ||
      token.type === "string" ||
      token.type === "number" ||
      token.type === "symbol"
    ) {
      if (token.type === "ident") {
        if (
          token.text === "function" ||
          token.text === "if" ||
          token.text === "repeat"
        ) {
          depth += 1;
        } else if (
          token.text === "for" ||
          token.text === "while"
        ) {
          depth += 1;
          pendingDo += 1;
        } else if (token.text === "do") {
          if (pendingDo > 0) {
            pendingDo -= 1;
          } else {
            depth += 1;
          }
        } else if (
          token.text === "end" ||
          token.text === "until"
        ) {
          depth -= 1;
        }
      }

      if (
        token.text === "(" ||
        token.text === "{" ||
        token.text === "["
      ) {
        bracket += 1;
      }

      if (
        token.text === ")" ||
        token.text === "}" ||
        token.text === "]"
      ) {
        bracket -= 1;
      }

      if (
        token.text === ";" &&
        depth === 0 && bracket === 0
      ) {
        simpan(token.end);
        start = token.end;
        lastSig = null;
        return;
      }

      lastSig = token;
      return;
    }

    if (
      token.type === "space" &&
      token.text.includes("\n") &&
      depth === 0 && bracket === 0 && lastSig
    ) {
      let next = null;

      for (let j = idx + 1; j < tokens.length; j++) {
        const t = tokens[j];

        if (
          t.type === "ident" || t.type === "string" ||
          t.type === "number" || t.type === "symbol"
        ) {
          next = t;
          break;
        }
      }

      if (next && !sambung(lastSig, next)) {
        simpan(token.start);
        start = token.end;
        lastSig = null;
      }
    }
  });

  simpan(src.length);
  return hasil;
}

function localTopLevel(statements) {
  const map = {};
  const pakaiSlot = new Set();

  function tambah(nama) {
    if (map[nama]) {
      return;
    }

    let slot = teksAcak(6);

    while (pakaiSlot.has(slot)) {
      slot = teksAcak(6);
    }

    pakaiSlot.add(slot);
    map[nama] = slot;
  }

  statements.forEach(function (stmt) {
    const sig = sigLua(tokenLua(stmt));

    if (!sig[0] || sig[0].text !== "local") {
      return;
    }

    namaLocalDari(sig, 0).forEach(function (token) {
      tambah(token.text);
    });
  });

  return map;
}

function gantiInterpolasi(teks, map, vEnv, shadow) {
  let hasil = "";
  let i = 0;

  while (i < teks.length) {
    if (teks[i] === "\\") {
      hasil += teks.slice(i, i + 2);
      i += 2;
      continue;
    }

    if (teks[i] !== "{") {
      hasil += teks[i];
      i += 1;
      continue;
    }

    const stackKonteks = ["{"];
    let j = i + 1;

    while (j < teks.length && stackKonteks.length > 0) {
      const c = teks[j];
      const atas = stackKonteks[stackKonteks.length - 1];

      if (c === "\\") {
        j += 2;
        continue;
      }

      if (atas === "`") {
        if (c === "`") {
          stackKonteks.pop();
        } else if (c === "{") {
          stackKonteks.push("{");
        }

        j += 1;
        continue;
      }

      if (c === "\"" || c === "'") {
        j += 1;

        while (j < teks.length && teks[j] !== c) {
          if (teks[j] === "\\") {
            j += 1;
          }

          j += 1;
        }

        j += 1;
        continue;
      }

      if (c === "`") {
        stackKonteks.push("`");
      } else if (c === "{") {
        stackKonteks.push("{");
      } else if (c === "}") {
        stackKonteks.pop();
      }

      j += 1;
    }

    const expr = teks.slice(i + 1, j - 1);
    const tokens = tokenLua(expr);
    const sig = sigLua(tokens);
    const sigIndex = new Map();

    sig.forEach(function (token, idx) {
      sigIndex.set(token, idx);
    });

    hasil += "{" + tokens.map(function (token) {
      if (token.type === "string" &&
          token.text.startsWith("`")) {
        return gantiInterpolasi(
          token.text, map, vEnv, shadow
        );
      }

      const idx = sigIndex.get(token);

      if (idx !== undefined && token.type === "ident" &&
          map[token.text] && !shadow.has(token.text)) {
        const prev = sig[idx - 1];
        const next = sig[idx + 1];

        if (!(prev && (prev.text === "." ||
                       prev.text === ":")) &&
            !(next && next.text === "=" &&
              prev && (prev.text === "{" ||
                       prev.text === ","))) {
          return vEnv + "." + map[token.text];
        }
      }

      return token.text;
    }).join("") + "}";
    i = j;
  }

  return hasil;
}

function ubahStatement(stmt, map, vEnv) {
  const tokens = tokenLua(stmt);
  const sig = sigLua(tokens);
  const shadow = new Set();
  const gantiToken = new Map();
  let suffix = "";

  sig.forEach(function (token, i) {
    if (token.text === "local" && i > 0) {
      if (
        sig[i + 1] &&
        sig[i + 1].text === "function" &&
        sig[i + 2]
      ) {
        shadow.add(sig[i + 2].text);
      } else {
        for (let j = i + 1; j < sig.length; j++) {
          if (sig[j].type === "ident") {
            shadow.add(sig[j].text);
          } else if (sig[j].text === ",") {
            continue;
          } else {
            break;
          }
        }
      }
    }

    if (token.text === "function") {
      let j = i + 1;

      while (sig[j] && sig[j].text !== "(") {
        j += 1;
      }

      for (j += 1; sig[j] && sig[j].text !== ")"; j++) {
        if (sig[j].type === "ident") {
          shadow.add(sig[j].text);
        }
      }
    }

    if (token.text === "for") {
      for (let j = i + 1; sig[j]; j++) {
        if (sig[j].type === "ident") {
          if (sig[j].text === "in") {
            break;
          }

          shadow.add(sig[j].text);
        } else if (sig[j].text === ",") {
          continue;
        } else {
          break;
        }
      }
    }
  });

  const sigIndex = new Map();

  sig.forEach(function (token, i) {
    sigIndex.set(token, i);
  });

  if (
    sig[0] && sig[0].text === "export" &&
    sig[1] && sig[1].text === "type"
  ) {
    gantiToken.set(sig[0], "");
  }

  if (sig[0] && sig[0].text === "local") {
    if (
      sig[1] && sig[1].text === "function" &&
      sig[2] && map[sig[2].text]
    ) {
      gantiToken.set(
        sig[0],
        vEnv + "." + map[sig[2].text] + "=function"
      );
      gantiToken.set(sig[1], "");
      gantiToken.set(sig[2], "");
    } else {
      gantiToken.set(sig[0], "");

      let adaSama = false;
      let bracketType = 0;
      let angleType = 0;
      let modeType = false;

      for (let i = 1; i < sig.length; i++) {
        const t = sig[i];

        if (!modeType && bracketType === 0 &&
            angleType === 0 && t.text === "=") {
          adaSama = true;
          break;
        }

        if (!modeType && bracketType === 0 &&
            t.text === ":") {
          modeType = true;
          gantiToken.set(t, "");
          continue;
        }

        if (modeType) {
          if (bracketType === 0 && angleType === 0 &&
              (t.text === "," || t.text === "=" ||
               t.text === ";")) {
            modeType = false;

            if (t.text === "=") {
              adaSama = true;
              break;
            }

            continue;
          }

          gantiToken.set(t, "");

          if (t.text === "(" || t.text === "{" ||
              t.text === "[") {
            bracketType += 1;
          } else if (t.text === ")" || t.text === "}" ||
                     t.text === "]") {
            bracketType -= 1;
          } else if (t.text === "<") {
            angleType += 1;
          } else if (t.text === ">" && angleType > 0) {
            angleType -= 1;
          }

          continue;
        }

        if (t.text === "(" || t.text === "{" ||
            t.text === "[") {
          bracketType += 1;
        } else if (t.text === ")" || t.text === "}" ||
                   t.text === "]") {
          bracketType -= 1;
        }
      }

      if (!adaSama) {
        const namaList = namaLocalDari(sig, 0)
          .map(function (token) {
            return token.text;
          });

        suffix = "=" + namaList.map(function () {
          return "nil";
        }).join(",");
      }
    }
  }

  const stack = [];

  tokens.forEach(function (token) {
    if (token.type === "string" &&
        token.text.startsWith("`") &&
        !gantiToken.has(token)) {
      gantiToken.set(
        token,
        gantiInterpolasi(token.text, map, vEnv, shadow)
      );
    }

    const i = sigIndex.get(token);

    if (i !== undefined && token.type === "ident") {
      const prev = sig[i - 1];
      const next = sig[i + 1];
      const dalamTabel = stack.includes("{");
      const sudah = gantiToken.has(token);

      if (
        !sudah && map[token.text] &&
        !shadow.has(token.text) &&
        !(prev && (
          prev.text === "." || prev.text === ":"
        )) &&
        !(
          dalamTabel && next && next.text === "="
        )
      ) {
        gantiToken.set(
          token,
          vEnv + "." + map[token.text]
        );
      }
    }

    if (
      token.text === "(" || token.text === "{" ||
      token.text === "["
    ) {
      stack.push(token.text);
    }

    if (
      token.text === ")" || token.text === "}" ||
      token.text === "]"
    ) {
      stack.pop();
    }
  });

  return tokens.map(function (token) {
    return gantiToken.has(token) ?
      gantiToken.get(token) : token.text;
  }).join("") + suffix;
}

function buatLineSplit(src, pakaiState, native, opsi) {
  let statements = pisahStatement(src);

  if (statements.length === 0) {
    statements = ["return nil"];
  }

  const map = native && macroAda(native) ?
    native.map : localTopLevel(statements);
  const namaState = {
    n: 0,
    pakai: new Set(["Vvar"])
  };
  const vArgs = namaBaru(namaState);
  const vStateArg = namaBaru(namaState);
  const vEnv = namaBaru(namaState);
  const vLs0 = namaBaru(namaState);
  const vSc0 = namaBaru(namaState);
  const vTc0 = namaBaru(namaState);
  const vFn = namaBaru(namaState);
  const vErr = namaBaru(namaState);
  const vPieceRet = namaBaru(namaState);
  const vDecoy = namaBaru(namaState);
  const vRegNative = namaBaru(namaState);
  const vPieces = "Vvar";
  const vPieceFn = namaBaru(namaState);
  const vRange = namaBaru(namaState);
  const vTmpLine = namaBaru(namaState);
  const vJLine = namaBaru(namaState);
  const vOk = namaBaru(namaState);
  const vCek = namaBaru(namaState);
  const vFb = namaBaru(namaState);
  const vI = namaBaru(namaState);
  const parts = [];

  const groupSize = Math.max(
    1,
    (opsi && opsi.group) || 1
  );
  const groups = [];
  let groupNow = [];

  statements.forEach(function (stmt) {
    const sig = sigLua(tokenLua(stmt));
    const isReturn = !!(
      sig[0] && sig[0].text === "return"
    );

    groupNow.push(stmt);

    if (isReturn || groupNow.length >= groupSize) {
      groups.push(groupNow);
      groupNow = [];
    }
  });

  if (groupNow.length > 0) {
    groups.push(groupNow);
  }

  const pieces = groups.map(function (group) {
    const last = group[group.length - 1];
    const sig = sigLua(tokenLua(last));
    const isi = group.map(function (stmt) {
      return ubahStatement(stmt, map, vEnv);
    }).join(";");

    return {
      code: "return function(" + vEnv + ",...) " +
        isi + " end",
      isReturn: !!(sig[0] && sig[0].text === "return")
    };
  });

  parts.push("local " + vArgs + "=table.pack(...)");

  if (pakaiState) {
    parts.push(
      "local " + vStateArg + "=" + vArgs + "[1];" +
      "table.remove(" + vArgs + ",1);" +
      vArgs + ".n=" + vArgs + ".n-1"
    );
  } else {
    parts.push("local " + vStateArg + "=nil");
  }

  if (native && macroAda(native)) {
    parts.push(
      "local " + vRegNative +
      "=((getgenv and getgenv()) or _G)." +
      native.key + ";" +
      "local " + vEnv + "=" + vRegNative +
      " and " + vRegNative + ".env or {};" +
      "if not " + vRegNative + " then " +
      kodeWarn("native ga ada") +
      ";return nil end;" +
      native.list.map(function (entry, i) {
        return vEnv + "." + entry.slot + "=" +
          vRegNative + "[" + (i + 1) + "]";
      }).join(";")
    );
  } else {
    parts.push("local " + vEnv + "={}");
  }

  parts.push(
    "local " + [
      vLs0, vSc0, vTc0, vFn, vErr, vPieceRet
    ].join(",")
  );
  parts.push(
    vLs0 + "=loadstring or load;" +
    vSc0 + "=string.char;" +
    vTc0 + "=table.concat;" +
    "if islclosure and " + vLs0 + " and " +
    "islclosure(" + vLs0 + ") then " +
    kodeWarn("anti hook") + ";return nil end"
  );
  parts.push(
    "local " + vDecoy + "=" + vLs0 + "(" +
    luaLong(
      "return function(e,...) e.abcxyz=123;" +
      "return e.abcxyz end"
    ) + ");" +
    "if " + vDecoy + " then pcall(" +
    vDecoy + ",{}) end;" +
    vDecoy + "=" + vLs0 + "(" +
    luaLong(
      "return function(e,...) local a={1,2,3};" +
      "return a[2] end"
    ) + ");" +
    "if " + vDecoy + " then pcall(" +
    vDecoy + ",{}) end"
  );

  const lineSlots = [];
  const ranges = [];

  pieces.forEach(function (piece) {
    const lines = piece.code.split("\n");

    ranges.push({
      start: lineSlots.length + 1,
      count: lines.length
    });
    lines.forEach(function (line) {
      lineSlots.push(line);
    });
  });

  const urutanLine = lineSlots.map(function (_, i) {
    return i;
  });

  for (let i = urutanLine.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const tmp = urutanLine[i];

    urutanLine[i] = urutanLine[j];
    urutanLine[j] = tmp;
  }

  parts.push(
    "local Vvar={};local " + vPieceFn +
    "={};local " + vRange + "={};" +
    urutanLine.map(function (i) {
      return "Vvar[" + (i + 1) + "]=" +
        luaLong(lineSlots[i]);
    }).join(";") + ";" +
    ranges.map(function (range, i) {
      return vRange + "[" + (i + 1) + "]={" +
        range.start + "," + range.count + "}";
    }).join(";")
  );
  parts.push(
    "local " + vOk + "=true;local " + vCek +
    ";local " + vTmpLine + ";" +
    "for " + vI + "=1," + pieces.length + " do " +
    vTmpLine + "={};for " + vJLine + "=1," +
    vRange + "[" + vI + "][2] do " +
    vTmpLine + "[" + vJLine + "]=Vvar[" +
    vRange + "[" + vI + "][1]+" + vJLine +
    "-1] end;" +
    vCek + "=" + vLs0 + "(table.concat(" +
    vTmpLine + ",string.char(10)));" +
    "if " + vCek + " then " + vCek + "=" + vCek +
    "() end;if type(" + vCek +
    ")~=[[function]] then " + vOk +
    "=false;break end;" + vPieceFn + "[" + vI + "]=" +
    vCek + " end;" +
    ((native && macroAda(native)) ?
      "if not " + vOk + " then " +
      kodeWarn("line load") + ";return nil end" :
      "if not " + vOk + " then local " + vFb + "=" +
      vLs0 + "(" + luaLong(
        "return function(...) " + src + " end"
      ) + ");if " + vFb + " then " + vFb + "=" +
      vFb + "() end;if type(" + vFb +
      ")==[[function]] then return " + vFb +
      "((table.unpack or unpack)(" + vArgs + ",1," +
      vArgs + ".n)) end;" + kodeWarn("line load") +
      ";return nil end")
  );

  for (let awal = 0; awal < pieces.length; awal += 30) {
    const grup = pieces.slice(awal, awal + 30);
    const grupState = {
      n: 0,
      pakai: new Set([
        vArgs, vStateArg, vEnv, vLs0,
        vSc0, vTc0, vFn, vErr, vPieceRet, vDecoy,
        vPieces, vPieceFn, vOk, vCek, vFb, vI,
        vRange, vTmpLine, vJLine
      ])
    };
    const entries = grup.map(function (piece, i) {
      return {
        urutan: awal + i + 1,
        varName: namaBaru(grupState),
        code: piece.code,
        isReturn: piece.isReturn
      };
    });
    const isi = [];

    const vState = namaBaru(grupState);
    const cabangEntries = entries.slice();

    for (let i = cabangEntries.length - 1; i > 0; i--) {
      const j = acak(0, i);
      const tmp = cabangEntries[i];

      cabangEntries[i] = cabangEntries[j];
      cabangEntries[j] = tmp;
    }

    const cabang = cabangEntries.map(
      function (entry, i) {
        const awalCabang = i === 0 ? "if " : "elseif ";
        const kembali = entry.isReturn ?
          "return (table.unpack or unpack)(" +
          vPieceRet + ",1," + vPieceRet + ".n);" :
          "";
        const lanjut = entry.isReturn ?
          "" :
          vState + "=" + (entry.urutan + 1) + " ";

        return awalCabang + vState + "==" +
          entry.urutan + " then " +
          "if (loadstring or load)~=" + vLs0 +
          " or string.char~=" + vSc0 +
          " or table.concat~=" + vTc0 + " then " +
          kodeWarn("anti hook") +
          ";return nil end;" +
          vFn + "=" + vPieceFn + "[" +
          entry.urutan + "];" +
          "if type(" + vFn + ")~=[[function]] then " +
          kodeWarnErr("line load", vErr) +
          ";return nil end;" +
          vPieceRet + "=table.pack(" + vFn + "(" +
          vEnv + ",(table.unpack or unpack)(" +
          vArgs + ",1," + vArgs + ".n)));" +
          kembali + lanjut;
      }
    ).join("");

    isi.push(
      "local " + vState + "=" + (awal + 1) +
      ";while " + vState + "<=" +
      (awal + entries.length) + " do " + cabang +
      "else " + kodeWarn("statement state") +
      ";break end end"
    );
    parts.push("do " + isi.join(";") + " end");
  }

  parts.push("return nil");
  return parts.join(";");
}

async function buatObfV3(
  src, pakaiJunk, pakaiCompress
) {
  const native = ekstrakMacro(src);
  const lineCode = buatLineSplit(
    native.src, true, native
  );
  const v1Code = buatObfV1(
    lineCode, pakaiJunk, true,
    {
      junkCount: pakaiCompress ? 0 : 4,
      junkSkalaCap: 1024,
      quoteMix: false,
      compress: pakaiCompress,
      segel: false
    }
  );
  const code = await buatObfV2(
    v1Code, pakaiJunk, true,
    { compress: pakaiCompress }
  );

  const hasil = macroAda(native) ?
    bungkusMacro(code, native, false) :
    "return(function(...) " + code + " end)(...)";

  return identitasObf("v3", hasil);
}

async function buatObfV4(
  src, pakaiJunk, versi, opsiTambahan
) {
  const native = ekstrakMacro(src);
  const pakaiCFVMF =
    !!(opsiTambahan && opsiTambahan.cfvmf);
  const pakaiCompress =
    !!(opsiTambahan && opsiTambahan.compress);
  let code = null;

  if (!macroAda(native) && native.src.length > 60000) {
    logConsole(
      "large input mode, grouped line split " +
      "+ double vm, vm inside output"
    );
    const lineCode = buatLineSplit(
      native.src, true, native, { group: 50 }
    );

    code = await buatObfV2(
      lineCode, pakaiJunk, true,
      {
        doubleVM: true,
        guardian: true,
        cfvmf: pakaiCFVMF,
        compress: pakaiCompress
      }
    );
  } else if (
    !macroAda(native) && native.src.length > 12000
  ) {
    logConsole(
      "large input mode, grouped line split " +
      "+ v1 + double vm, vm inside output"
    );
    const lineCode = buatLineSplit(
      native.src, true, native, { group: 20 }
    );
    const isiVM1 = pakaiCFVMF ? lineCode :
      buatObfV1(
        lineCode, pakaiJunk, true,
        {
          junkCount: pakaiCompress ? 0 : 4,
          junkSkalaCap: 1024,
          quoteMix: false,
          compress: pakaiCompress,
          segel: false
        }
      );

    code = await buatObfV2(
      isiVM1, pakaiJunk, true,
      {
        doubleVM: true,
        guardian: true,
        cfvmf: pakaiCFVMF,
        compress: pakaiCompress
      }
    );
  } else {
    const lineCode = buatLineSplit(
      native.src, true, native
    );
    const isiVM1 = pakaiCFVMF ? lineCode :
      buatObfV1(
        lineCode, pakaiJunk, true,
        {
          junkCount: pakaiCompress ? 0 : 4,
          junkSkalaCap: 1024,
          quoteMix: false,
          compress: pakaiCompress,
          segel: false
        }
      );

    code = await buatObfV2(
      isiVM1, pakaiJunk, true,
      {
        doubleVM: true,
        guardian: true,
        cfvmf: pakaiCFVMF,
        compress: pakaiCompress
      }
    );
  }

  const hasilAwal = macroAda(native) ?
    bungkusMacro(code, native, false) :
    "return(function(...) " + code + " end)(...)";
  const hasil = pakaiCFVMF ?
    bungkusBentukLuraph(hasilAwal) :
    hasilAwal;

  return identitasObf(versi || "v4", hasil);
}

async function buatObfV5(
  src, pakaiJunk, pakaiCompress
) {
  return buatObfV4(
    src, pakaiJunk, "v5",
    { cfvmf: true, compress: pakaiCompress }
  );
}

let obfRunning = false;

function animasiUlang(el, nama) {
  if (!el || !el.classList) {
    return;
  }

  el.classList.remove(nama);
  void el.offsetWidth;
  el.classList.add(nama);
}

function logConsole(message, kind) {
  if (!consoleEl) {
    return;
  }

  const time = new Date().toLocaleTimeString(
    "en-GB", { hour12: false }
  );
  const text = "[" + time + "] " + message;

  if (document.createElement) {
    const line = document.createElement("div");

    line.className = "console-line" +
      (kind ? " " + kind : "");
    line.textContent = text;
    consoleEl.appendChild(line);
  } else {
    consoleEl.textContent += text + "\n";
  }

  consoleEl.scrollTop = consoleEl.scrollHeight;
}

function setObfLoading(loading) {
  obfRunning = loading;

  if (buatBtn) {
    buatBtn.disabled = loading;
    buatBtn.classList.toggle("loading", loading);
    buatBtn.setAttribute(
      "aria-busy", loading ? "true" : "false"
    );
  }

  if (loading) {
    animasiUlang(buatBtn, "anim-pop");
  }

  if (buatLabel) {
    buatLabel.textContent = loading ?
      "Obfuscating..." : "Obfuscated";
  }

  if (buatSpinner) {
    buatSpinner.hidden = !loading;
  }
}

function pilihTab(nama) {
  const tabs = [
    ["input", tabInput, panelInput],
    ["output", tabOutput, panelOutput],
    ["setting", tabSetting, panelSetting]
  ];

  tabs.forEach(function (tab) {
    const aktif = tab[0] === nama;

    tab[1].classList.toggle("active", aktif);
    tab[1].setAttribute(
      "aria-selected",
      aktif ? "true" : "false"
    );
    tab[2].hidden = !aktif;
  });
}

function salinManual() {
  output.select();

  document.execCommand("copy");
}

function copyOutput() {
  if (!output.value) {
    return;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(output.value)
      .then(function () {})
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
  animasiUlang(versionValue, "anim-pop");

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
}

function bukaMenu() {
  if (drawer) {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  if (drawerOverlay) {
    drawerOverlay.hidden = false;
  }

  if (menuBtn) {
    menuBtn.setAttribute("aria-expanded", "true");
  }
}

function tutupMenu() {
  if (drawer) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }

  if (drawerOverlay) {
    drawerOverlay.hidden = true;
  }

  if (menuBtn) {
    menuBtn.setAttribute("aria-expanded", "false");
  }
}

function pilihPage(page) {
  const pages = {
    home: pageHome,
    generate: pageGenerate,
    macros: pageMacros
  };
  const navs = {
    home: navHome,
    generate: navGenerate,
    macros: navMacros
  };

  Object.keys(pages).forEach(function (key) {
    if (pages[key]) {
      pages[key].hidden = key !== page;
    }

    if (key === page) {
      animasiUlang(pages[key], "anim-masuk");
    }

    if (navs[key]) {
      navs[key].classList.toggle(
        "active", key === page
      );
      navs[key].setAttribute(
        "aria-current",
        key === page ? "page" : "false"
      );
    }
  });

  tutupMenu();
}

let themeSekarang = "dark";

function setTheme(theme) {
  const light = theme === "light";
  themeSekarang = light ? "light" : "dark";
  animasiUlang(themeToggleBtn, "anim-pop");

  if (document.body && document.body.classList) {
    document.body.classList.toggle("light", light);
  }

  if (themeToggleBtn) {
    themeToggleBtn.classList.toggle("active", light);
    themeToggleBtn.setAttribute(
      "aria-pressed", light ? "true" : "false"
    );
    themeToggleBtn.setAttribute(
      "aria-label",
      light ? "Light theme, tap for dark" :
        "Dark theme, tap for light"
    );
  }

  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("ls-theme", theme);
    }
  } catch {}
}

function downloadOutput() {
  if (!output.value) {
    return;
  }

  const name = "luau-shield-" + version + ".lua";
  const blob = new Blob(
    [output.value],
    { type: "text/plain;charset=utf-8" }
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = name;

  if (document.body && document.body.appendChild) {
    document.body.appendChild(link);
  }

  link.click();

  if (link.remove) {
    link.remove();
  }

  setTimeout(function () {
    URL.revokeObjectURL(url);
  }, 1000);

}

buatBtn.addEventListener(
  "click",
  async function () {
    if (obfRunning) {
      return;
    }

    const activeVersion = version;

    if (!input.value.trim()) {
      output.value = "";
      pilihTab("input");
      logConsole(
        activeVersion + " failed, input is empty",
        "error"
      );
      return;
    }

    setObfLoading(true);
    logConsole(activeVersion + " started");

    await new Promise(function (resolve) {
      setTimeout(resolve, 30);
    });

    let code = "";

    try {
      const pakaiCompress = !!(
        compressCheckbox && compressCheckbox.checked
      );

      if (pakaiCompress) {
        logConsole("compress on");
      }

      if (version === "v1") {
        code = identitasObf("v1", buatObfV1(
          input.value,
          junk.checked,
          false,
          {
            compress: pakaiCompress,
            junkCount: pakaiCompress ? 0 : undefined,
            quoteMix: pakaiCompress ? false : undefined
          }
        ));
      } else if (version === "v2") {
        code = identitasObf("v2", await buatObfV2(
          input.value,
          junk.checked,
          false,
          { compress: pakaiCompress }
        ));
      } else if (version === "v3") {
        code = await buatObfV3(
          input.value,
          junk.checked,
          pakaiCompress
        );
      } else if (version === "v4") {
        code = await buatObfV4(
          input.value,
          junk.checked,
          "v4",
          { compress: pakaiCompress }
        );
      } else if (version === "v5") {
        code = await buatObfV5(
          input.value,
          junk.checked,
          pakaiCompress
        );
      }
    } catch (e) {
      output.value = "";
      pilihTab("input");

      if (e.message &&
          e.message.startsWith("LS_")) {
        logConsole(
          activeVersion + " failed, " + e.message,
          "error"
        );
      } else if (version === "v2" ||
                 version === "v3" ||
                 version === "v4" ||
                 version === "v5") {
        logConsole(
          activeVersion + " failed, server key " +
          "could not be reached, " + e.message,
          "error"
        );
      } else {
        logConsole(
          activeVersion + " failed, obfuscation " +
          "test failed",
          "error"
        );
      }

      setObfLoading(false);
      return;
    }

    if (!code) {
      logConsole(
        activeVersion + " failed, version is not ready",
        "error"
      );
      setObfLoading(false);
      return;
    }

    output.value = code;
    pilihTab("output");
    logConsole(
      activeVersion + " finished, output is ready",
      "success"
    );

    if (version === "v2" || version === "v3" ||
        version === "v4" || version === "v5") {
      logConsole(
        "vm inside output, web key every run"
      );
    }

    setObfLoading(false);
  }
);

copyBtn.addEventListener("click", copyOutput);

if (downloadBtn) {
  downloadBtn.addEventListener("click", downloadOutput);
}

if (menuBtn) {
  menuBtn.addEventListener("click", bukaMenu);
}

if (closeDrawerBtn) {
  closeDrawerBtn.addEventListener("click", tutupMenu);
}

if (drawerOverlay) {
  drawerOverlay.addEventListener("click", tutupMenu);
}

if (navHome) {
  navHome.addEventListener("click", function () {
    pilihPage("home");
  });
}

if (navGenerate) {
  navGenerate.addEventListener("click", function () {
    pilihPage("generate");
  });
}

if (navMacros) {
  navMacros.addEventListener("click", function () {
    pilihPage("macros");
  });
}

if (letsStartBtn) {
  letsStartBtn.addEventListener("click", function () {
    pilihPage("generate");
  });
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", function () {
    setTheme(
      themeSekarang === "light" ? "dark" : "light"
    );
  });
}

document.getElementById("hapus").addEventListener(
  "click",
  function () {
    input.value  = "";
    output.value = "";
    pilihTab("input");
    input.focus();
  }
);

document.getElementById("upload").addEventListener(
  "click",
  function () {
    document.getElementById("fileInput").click();
  }
);

document.getElementById("fileInput").addEventListener(
  "change",
  async function (event) {
    const file = event.target.files &&
      event.target.files[0];

    if (!file) {
      return;
    }

    try {
      input.value = await file.text();
      pilihTab("input");
    } catch {}

    event.target.value = "";
  }
);

tabInput.addEventListener("click", function () {
  pilihTab("input");
});

tabOutput.addEventListener("click", function () {
  pilihTab("output");
});

tabSetting.addEventListener("click", function () {
  pilihTab("setting");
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
    tutupMenu();
  }
});

if (typeof lucide !== "undefined" &&
    lucide.createIcons) {
  lucide.createIcons();
}

let themeAwal = "dark";

try {
  if (typeof localStorage !== "undefined") {
    themeAwal =
      localStorage.getItem("ls-theme") || "dark";
  }
} catch {}

setTheme(themeAwal === "light" ? "light" : "dark");
pilihPage("home");
