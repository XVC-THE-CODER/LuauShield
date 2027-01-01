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

function buatJunkFuse(namaState) {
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

  parts.push(
    "do local " + vOp + "={" + opcode.join(",") + "};" +
    "local " + vH + "={" + handler.join(",") + "};" +
    "local " + vPc + "=1;" +
    "local " + vAcc + "=" + acak(10, 999) + ";" +
    "while " + vPc + "<=#" + vOp + " do " +
    vAcc + "=" + vH + "[" + vOp + "[" + vPc + "]](" +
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

  parts.push(
    "do local " + vStateJunk + "=1;" +
    "local " + vAccJunk + "=0;" +
    "while " + vStateJunk + "~=0 do " +
    "if " + vStateJunk + "==2 then " +
    vAccJunk + "=(" + vAccJunk + "*3+7)%997;" +
    vStateJunk + "=3 " +
    "elseif " + vStateJunk + "==1 then " +
    vAccJunk + "=" + vAccJunk + "+" + acak(10, 999) + ";" +
    vStateJunk + "=2 " +
    "elseif " + vStateJunk + "==99 then " +
    vAccJunk + "=" + vAccJunk + "+999;" +
    vStateJunk + "=0 " +
    "elseif " + vStateJunk + "==3 then " +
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

  const chunks = [];

  for (let i = 0; i < enc.length; i += 96) {
    chunks.push(luaLong(enc.slice(i, i + 96)));
  }

  const parts = [];
  const vData  = namaBaru(namaState);
  const vHuruf = namaBaru(namaState);
  const vIndex = namaBaru(namaState);
  const vOut   = namaBaru(namaState);

  parts.push("local " + vData + "=" + chunks.join(".."));
  parts.push("local " + vHuruf + "=" + luaLong(usedAlphabet));
  parts.push(
    "local " + vIndex + "={" + usedIndex.join(",") + "}"
  );
  parts.push("local " + vOut + "={}");

  const vDataProxy1  = namaBaru(namaState);
  const vDataProxy2  = namaBaru(namaState);
  const vHurufProxy1 = namaBaru(namaState);
  const vHurufProxy2 = namaBaru(namaState);
  const vIndexProxy1 = namaBaru(namaState);
  const vIndexProxy2 = namaBaru(namaState);
  const vOutProxy1   = namaBaru(namaState);
  const vOutProxy2   = namaBaru(namaState);
  const vHurufClean  = namaBaru(namaState);

  parts.push("local " + vDataProxy1 + "=" + vData);
  parts.push("local " + vDataProxy2 + "=" + vDataProxy1);
  parts.push("local " + vHurufProxy1 + "=" + vHuruf);
  parts.push("local " + vHurufProxy2 + "=" + vHurufProxy1);
  parts.push("local " + vIndexProxy1 + "=" + vIndex);
  parts.push("local " + vIndexProxy2 + "=" + vIndexProxy1);
  parts.push("local " + vOutProxy1 + "=" + vOut);
  parts.push("local " + vOutProxy2 + "=" + vOutProxy1);
  parts.push(
    "local " + vHurufClean + "=string.gsub(" +
    vHurufProxy2 + ",[[, ]],[[]])"
  );

  if (pakaiJunk) {
    const vJunk = namaBaru(namaState);

    parts.push(
      "local " + vJunk + "=string.gsub(" +
      luaLong(teksAcak(48)) +
      "," + luaLong("[aeiou]") + ",[[]])"
    );

    for (const p of buatJunkFuse(namaState)) {
      parts.push(p);
    }
  }

  if (exeOnly) {
    const vGame = namaBaru(namaState);
    const vSvc  = namaBaru(namaState);

    parts.push("local " + vGame + "=game");
    parts.push("if not " + vGame + " then return end");
    parts.push(
      "local " + vSvc + "=" + vGame +
      "[string.char(" +
      angka([71, 101, 116, 83, 101, 114, 118, 105, 99, 101]) +
      ")]"
    );
    parts.push("if not " + vSvc + " then return end");
    parts.push(
      vSvc + "(" + vGame + ",string.char(" +
      angka([80, 108, 97, 121, 101, 114, 115]) +
      "))"
    );
  }

  const vState  = namaBaru(namaState);
  const vClean  = namaBaru(namaState);
  const vPos    = namaBaru(namaState);
  const vAcc    = namaBaru(namaState);
  const vBits   = namaBaru(namaState);
  const vA      = namaBaru(namaState);
  const vB      = namaBaru(namaState);
  const vVal    = namaBaru(namaState);
  const vLow    = namaBaru(namaState);
  const vText   = namaBaru(namaState);
  const vEnv    = namaBaru(namaState);
  const vFn     = namaBaru(namaState);
  const vGen    = namaBaru(namaState);
  const vGenEnv = namaBaru(namaState);
  const vRun    = namaBaru(namaState);

  parts.push("local " + vState + "=1");
  parts.push("local " + vClean + "=[[]]");
  parts.push("local " + vText + "=[[]]");
  parts.push(
    "local " + vEnv + "," + vFn + "," + vGen + "," + vRun
  );
  parts.push(
    "while " + vState + "~=0 do " +
    "if " + vState + "==3 then " +
    "if not " + vFn + " then " + vState + "=0 " +
    "else " + vState + "=4 end " +
    "elseif " + vState + "==1 then " +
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
    vOutProxy2 + "));" +
    vState + "=2 " +
    "elseif " + vState + "==4 then " +
    vRun + "=" + vFn + "(" + vText + ");" +
    vState + "=0;" +
    "if " + vRun + " then return " + vRun + "(...) end " +
    "elseif " + vState + "==2 then " +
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
    "loadstring=loadstring or " + vFn + ";" +
    vState + "=3 end end"
  );

  const code = parts.join(";") + ";";

  if (!testObfV1(src, enc, code)) {
    throw new Error("test obf gagal");
  }

  return code;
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
      "v2 nanti, system nya sama kayak v1, " +
      "ada perubahan sedikit, VM nya di v2"
    );
  } else {
    setStatus("version nya " + version);
  }
}

document.getElementById("buat").addEventListener(
  "click",
  function () {
    if (version === "v2") {
      setStatus(
        "v2 nanti, system nya sama kayak v1, " +
        "ada perubahan sedikit, VM nya di v2, pakai v1 dulu"
      );
      return;
    }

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
      }
    } catch (e) {
      output.value = "";
      pilihTab("input");
      setStatus("test obf nya gagal, output ga di taro");
      return;
    }

    if (!code) {
      setStatus("version nya belum ada");
      return;
    }

    output.value = code;
    pilihTab("output");
    setStatus("udah jadi, test nya lolos, klik Copy");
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
