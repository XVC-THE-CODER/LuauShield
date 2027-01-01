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

function simbolAcak(n) {
  const a = "!@#$%^&*_-+=<>?/|:;,.~";
  let s = "";

  for (let i = 0; i < n; i++) {
    s += a[acak(0, a.length - 1)];
  }

  return s;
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

  const vOp   = namaBaru(namaState);
  const vPc   = namaBaru(namaState);
  const vAcc  = namaBaru(namaState);
  const vTxt  = namaBaru(namaState);
  const vCode = namaBaru(namaState);

  parts.push(
    "do local " + vOp + "={" + opcode.join(",") + "};" +
    "local " + vPc + "=1;" +
    "local " + vAcc + "=0;" +
    "local " + vTxt + "=string.char(" +
    angka(kodeHuruf) + ");" +
    "while " + vPc + "<=#" + vOp + " do " +
    "local " + vCode + "=" + vOp + "[" + vPc + "];" +
    "if " + vCode + "==1 then " +
    vAcc + "=(" + vAcc + "+#" + vTxt + ")%997 " +
    "elseif " + vCode + "==2 then " +
    vAcc + "=(" + vAcc + "*3+7)%997 " +
    "elseif " + vCode + "==3 then " +
    "if type(" + vTxt + ")==\"string\" then " +
    vAcc + "=(" + vAcc + "+string.byte(" +
    vTxt + ",1))%997 end " +
    "else " + vAcc + "=(" + vAcc + "+1)%997 end;" +
    vPc + "=" + vPc + "+1 end;" +
    "if " + vAcc + "==12345 then " +
    vAcc + "=" + vAcc + "+1 end end"
  );

  const vEnvJunk = namaBaru(namaState);
  const vCheck   = namaBaru(namaState);

  parts.push(
    "do local " + vEnvJunk + "=getfenv and getfenv();" +
    "local " + vCheck + "=0;" +
    "if " + vEnvJunk + " then " +
    vCheck + "=" + vCheck + "+1 end;" +
    "if type(string.find)==\"function\" then " +
    vCheck + "=" + vCheck + "+2 end;" +
    "if type(table.concat)==\"function\" then " +
    vCheck + "=" + vCheck + "+4 end;" +
    "if " + vCheck + "==999 then " + vCheck + "=0 end end"
  );

  const vConst = namaBaru(namaState);
  const vSum   = namaBaru(namaState);
  const vI     = namaBaru(namaState);

  parts.push(
    "do local " + vConst + "={" + konstanta.join(",") +
    ",\"" + teksAcak(12) + "\",true,false};" +
    "local " + vSum + "=0;" +
    "for " + vI + "=1,#" + vConst + " do " +
    "if type(" + vConst + "[" + vI + "])==\"number\" then " +
    vSum + "=" + vSum + "+" + vConst + "[" + vI + "] end end;" +
    "if " + vSum + "<0 then " + vSum + "=0 end end"
  );

  return parts;
}

function decodeV1(enc, huruf) {
  const bersih = enc.replace(/[^a-z]/g, "");
  const hasil = [];

  for (let i = 0; i < bersih.length; i += 2) {
    const a = huruf.indexOf(bersih[i]);
    const b = huruf.indexOf(bersih[i + 1]);

    hasil.push(a * 26 + b);
  }

  hasil.reverse();
  return new TextDecoder().decode(new Uint8Array(hasil));
}

function testObfV1(src, enc, huruf, code) {
  if (!code) {
    return false;
  }

  return decodeV1(enc, huruf) === src;
}

function buatObfV1(src, pakaiJunk, exeOnly) {
  const isiSource = pakaiJunk
    ? "--[[" + simbolAcak(24) + "]]\n" + src
    : src;
  const bytes = new TextEncoder().encode(isiSource);
  const reversed = Array.from(bytes).reverse();
  const namaState = {
    n: 0,
    pakai: new Set()
  };
  const hurufList =
    "abcdefghijklmnopqrstuvwxyz".split("");

  for (let i = hurufList.length - 1; i > 0; i--) {
    const j = acak(0, i);
    const t = hurufList[i];

    hurufList[i] = hurufList[j];
    hurufList[j] = t;
  }

  const huruf = hurufList.join("");
  let encRaw = "";

  for (let i = 0; i < reversed.length; i++) {
    encRaw += huruf[Math.floor(reversed[i] / 26)];
    encRaw += huruf[reversed[i] % 26];
  }

  let enc = encRaw;

  if (pakaiJunk) {
    let mixed = "";
    let i = 0;

    while (i < encRaw.length) {
      const ambil = acak(6, 12);

      mixed += encRaw.slice(i, i + ambil);
      i += ambil;

      if (i < encRaw.length) {
        mixed += simbolAcak(1);
      }
    }

    enc = mixed;
  }

  const chunks = [];

  for (let i = 0; i < enc.length; i += 96) {
    chunks.push("\"" + enc.slice(i, i + 96) + "\"");
  }

  const parts = [];

  if (pakaiJunk) {
    parts.push("--[[" + teksAcak(180) + "]]");
  }

  const vData  = namaBaru(namaState);
  const vHuruf = namaBaru(namaState);
  const vOut   = namaBaru(namaState);

  parts.push("local " + vData + "=" + chunks.join(".."));
  parts.push("local " + vHuruf + "=\"" + huruf + "\"");
  parts.push("local " + vOut + "={}");

  const vJunk = namaBaru(namaState);

  parts.push(
    "local " + vJunk + "=string.gsub(\"" +
    teksAcak(48) +
    "\",\"[aeiou]\",\"\")"
  );

  if (pakaiJunk) {
    const v1 = namaBaru(namaState);
    const v2 = namaBaru(namaState);

    parts.push(
      "do local " + v1 + "=" + acak(1000, 99999) +
      ";local " + v2 + "=(" + v1 + "*" +
      acak(17, 97) + ")%" + acak(997, 9973) +
      ";if " + v2 + "==" + acak(10000, 99999) +
      " then " + v2 + "=" + v2 + "+1 end end"
    );

    const v3 = namaBaru(namaState);

    parts.push(
      "do local " + v3 + "={" +
      acak(10, 99) + "," +
      acak(10, 99) + "," +
      acak(10, 99) + "};" +
      v3 + "[1]=" + v3 + "[1]+" + v3 + "[2] end"
    );

    const v4 = namaBaru(namaState);
    const v5 = namaBaru(namaState);

    parts.push(
      "for " + v4 + "=1,0 do local " +
      v5 + "=" + v4 + "*2 end"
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
  const vA      = namaBaru(namaState);
  const vB      = namaBaru(namaState);
  const vText   = namaBaru(namaState);
  const vEnv    = namaBaru(namaState);
  const vFn     = namaBaru(namaState);
  const vGen    = namaBaru(namaState);
  const vGenEnv = namaBaru(namaState);
  const vRun    = namaBaru(namaState);

  parts.push("local " + vState + "=1");
  parts.push("local " + vClean + "=\"\"");
  parts.push("local " + vText + "=\"\"");
  parts.push(
    "local " + vEnv + "," + vFn + "," + vGen + "," + vRun
  );
  parts.push(
    "while " + vState + "~=0 do " +
    "if " + vState + "==3 then " +
    "if not " + vFn + " then " + vState + "=0 " +
    "else " + vState + "=4 end " +
    "elseif " + vState + "==1 then " +
    vClean + "=string.gsub(" + vData + ",\"[^a-z]\",\"\");" +
    "for " + vPos + "=1,#" + vClean + ",2 do " +
    "local " + vA + "=string.find(" +
    vHuruf + ",string.sub(" +
    vClean + "," + vPos + "," + vPos + "),1,true)-1;" +
    "local " + vB + "=string.find(" +
    vHuruf + ",string.sub(" +
    vClean + "," + vPos + "+1," + vPos + "+1),1,true)-1;" +
    vOut + "[#" + vOut + "+1]=string.char(" +
    vA + "*26+" + vB + ") end;" +
    vText + "=string.reverse(table.concat(" + vOut + "));" +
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

  if (!testObfV1(isiSource, enc, huruf, code)) {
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
    setStatus("version nya v2, system nya nanti dulu");
  } else {
    setStatus("version nya " + version);
  }
}

document.getElementById("buat").addEventListener(
  "click",
  function () {
    if (version === "v2") {
      setStatus("v2 system nya nanti dulu, pakai v1 dulu");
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
