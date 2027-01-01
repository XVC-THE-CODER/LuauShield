const input           = document.getElementById("input");
const output          = document.getElementById("output");
const statusEl        = document.getElementById("status");
const junk            = document.getElementById("junk");
const exe             = document.getElementById("exe");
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
  const a =
    "abcdefghijklmnopqrstuvwxyz" +
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "0123456789";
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

function decodeV1(enc, key, a, b) {
  const hasil = [];

  for (let i = 0; i < enc.length; i++) {
    const pos = (i % 16) + 1;
    let byte = (enc[i] - key - pos * a) % 256;

    byte = (byte + 256) % 256;
    byte = byte ^ ((key + pos * b) % 256);
    hasil.push(byte);
  }

  return new TextDecoder().decode(new Uint8Array(hasil));
}

function testObfV1(src, enc, key, a, b, code) {
  if (!code) {
    return false;
  }

  return decodeV1(enc, key, a, b) === src;
}

function buatObfV1(src, pakaiJunk, exeOnly) {
  const bytes = new TextEncoder().encode(src);
  const namaState = {
    n: 0,
    pakai: new Set()
  };
  const key = acak(17, 239);
  const a   = acak(3, 29);
  const b   = acak(7, 41);
  const enc = [];

  for (let i = 0; i < bytes.length; i++) {
    const pos = (i % 16) + 1;
    const t   = bytes[i] ^ ((key + pos * b) % 256);

    enc.push((t + key + pos * a) % 256);
  }

  const potongan = [];
  const urutan = [];
  const pakaiPotongan = new Map();

  for (let i = 0; i < enc.length; i += 16) {
    const isi = enc
      .slice(i, i + 16)
      .map(function (x) {
        return "\\" + String(x).padStart(3, "0");
      })
      .join("");
    let nama = pakaiPotongan.get(isi);

    if (!nama) {
      nama = namaBaru(namaState);
      pakaiPotongan.set(isi, nama);
      potongan.push({
        nama: nama,
        isi: isi
      });
    }

    urutan.push(nama);
  }

  const parts = [];

  if (pakaiJunk) {
    parts.push("--[[" + teksAcak(180) + "]]");
  }

  for (const p of potongan) {
    parts.push("local " + p.nama + "=\"" + p.isi + "\"");
  }

  const vJunk = namaBaru(namaState);

  parts.push(
    "local " + vJunk + "=string.gsub(\"" +
    teksAcak(48) +
    "\",\"%d\",\"\")"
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

  const vData     = namaBaru(namaState);
  const vKey      = namaBaru(namaState);
  const vOut      = namaBaru(namaState);
  const vXor      = namaBaru(namaState);
  const vA        = namaBaru(namaState);
  const vB        = namaBaru(namaState);
  const vR        = namaBaru(namaState);
  const vP        = namaBaru(namaState);
  const vI        = namaBaru(namaState);
  const vAA       = namaBaru(namaState);
  const vBB       = namaBaru(namaState);
  const vPos      = namaBaru(namaState);
  const vByte     = namaBaru(namaState);
  const vPiecePos = namaBaru(namaState);
  const vEnv      = namaBaru(namaState);
  const vFn       = namaBaru(namaState);
  const vGen      = namaBaru(namaState);
  const vGenEnv   = namaBaru(namaState);
  const vRun      = namaBaru(namaState);

  parts.push("local " + vData + "=" + urutan.join(".."));
  parts.push("local " + vKey + "=" + key);
  parts.push("local " + vOut + "={}");
  parts.push(
    "local function " + vXor +
    "(" + vA + "," + vB + ") " +
    "local " + vR + "=0;" +
    "local " + vP + "=1;" +
    "for " + vI + "=1,8 do " +
    "local " + vAA + "=" + vA + "%2;" +
    "local " + vBB + "=" + vB + "%2;" +
    "if " + vAA + "~=" + vBB + " then " +
    vR + "=" + vR + "+" + vP + " end;" +
    vA + "=(" + vA + "-" + vAA + ")/2;" +
    vB + "=(" + vB + "-" + vBB + ")/2;" +
    vP + "=" + vP + "*2 end;" +
    "return " + vR + " end"
  );
  parts.push(
    "for " + vPos + "=1,#" + vData + " do " +
    "local " + vByte + "=string.byte(" +
    vData + "," + vPos + ");" +
    "local " + vPiecePos + "=((" + vPos + "-1)%16)+1;" +
    vByte + "=(" + vByte + "-" + vKey +
    "-" + vPiecePos + "*" + a + ")%256;" +
    vOut + "[" + vPos + "]=string.char(" +
    vXor + "(" + vByte + ",(" + vKey +
    "+" + vPiecePos + "*" + b + ")%256)) end"
  );
  parts.push(
    "local " + vEnv + "=(getfenv and getfenv()) or _G"
  );
  parts.push(
    "local " + vFn + "=" +
    vEnv + "[string.char(" +
    angka([108, 111, 97, 100, 115, 116, 114, 105, 110, 103]) +
    ")] or " +
    vEnv + "[string.char(" +
    angka([108, 111, 97, 100]) +
    ")] or _G[string.char(" +
    angka([108, 111, 97, 100, 115, 116, 114, 105, 110, 103]) +
    ")] or _G[string.char(" +
    angka([108, 111, 97, 100]) +
    ")]"
  );
  parts.push(
    "local " + vGen + "=" + vEnv + "[string.char(" +
    angka([103, 101, 116, 103, 101, 110, 118]) +
    ")]"
  );
  parts.push(
    "if " + vGen + " then " +
    "local " + vGenEnv + "=" + vGen + "();" +
    vFn + "=" + vFn + " or " +
    vGenEnv + "[string.char(" +
    angka([108, 111, 97, 100, 115, 116, 114, 105, 110, 103]) +
    ")] or " +
    vGenEnv + "[string.char(" +
    angka([108, 111, 97, 100]) +
    ")] end"
  );
  parts.push("if not " + vFn + " then return end");
  parts.push(
    "local " + vRun + "=" + vFn +
    "(table.concat(" + vOut + "))"
  );
  parts.push(
    "if " + vRun + " then return " + vRun + "(...) end"
  );

  const code = parts.join(";") + ";";

  if (!testObfV1(src, enc, key, a, b, code)) {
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
    setStatus("udah jadi, test nya lolos, langsung ke copy");
  } else {
    setStatus("udah jadi, test nya lolos, copy manual ya");
  }
}

function copyOutput() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(output.value)
      .then(function () {
        setStatus("udah jadi, test nya lolos, langsung ke copy");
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
  setStatus("version nya " + version);
}

document.getElementById("buat").addEventListener(
  "click",
  function () {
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
    copyOutput();
  }
);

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
