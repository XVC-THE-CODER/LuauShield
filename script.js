const input    = document.getElementById("input");
const output   = document.getElementById("output");
const statusEl = document.getElementById("status");
const inCount  = document.getElementById("inCount");
const junk     = document.getElementById("junk");
const exe      = document.getElementById("exe");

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

function namaBaru(pakai) {
  const kata = [
    "do", "if", "in", "or",
    "and", "end", "for", "nil",
    "not", "then", "else", "true",
    "false", "local", "while", "break",
    "return", "repeat", "until", "function"
  ];
  const huruf = "abcdefghijklmnopqrstuvwxyz";
  let n = "";

  do {
    n = huruf[acak(0, 25)] + acak(0, 99);
  } while (pakai.has(n) || kata.includes(n));

  pakai.add(n);
  return n;
}

function angka(list) {
  return list.join(",");
}

function buatObf(src, pakaiJunk, exeOnly) {
  const bytes = new TextEncoder().encode(src);
  const pakai = new Set();
  const key   = acak(17, 239);
  const a     = acak(3, 29);
  const b     = acak(7, 41);
  const enc   = [];

  for (let i = 0; i < bytes.length; i++) {
    const pos = i + 1;
    const t   = bytes[i] ^ ((key + pos * b) % 256);

    enc.push((t + key + pos * a) % 256);
  }

  const chunks = [];

  for (let i = 0; i < enc.length; i += 48) {
    const part = enc
      .slice(i, i + 48)
      .map(function (x) {
        return "\\" + String(x).padStart(3, "0");
      })
      .join("");

    chunks.push('"' + part + '"');
  }

  const parts = [];

  if (pakaiJunk) {
    parts.push("--[[" + teksAcak(180) + "]]");
  }

  const vJunk = namaBaru(pakai);

  parts.push(
    "local " + vJunk + "=string.gsub(\"" +
    teksAcak(48) +
    "\",\"%d\",\"\")"
  );

  if (pakaiJunk) {
    const v1 = namaBaru(pakai);
    const v2 = namaBaru(pakai);

    parts.push(
      "do local " + v1 + "=" + acak(1000, 99999) +
      ";local " + v2 + "=(" + v1 + "*" +
      acak(17, 97) + ")%" + acak(997, 9973) +
      ";if " + v2 + "==" + acak(10000, 99999) +
      " then " + v2 + "=" + v2 + "+1 end end"
    );

    const v3 = namaBaru(pakai);

    parts.push(
      "do local " + v3 + "={" +
      acak(10, 99) + "," +
      acak(10, 99) + "," +
      acak(10, 99) + "};" +
      v3 + "[1]=" + v3 + "[1]+" + v3 + "[2] end"
    );

    const v4 = namaBaru(pakai);
    const v5 = namaBaru(pakai);

    parts.push(
      "for " + v4 + "=1,0 do local " +
      v5 + "=" + v4 + "*2 end"
    );
  }

  if (exeOnly) {
    const vGame = namaBaru(pakai);
    const vSvc  = namaBaru(pakai);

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

  const vData   = namaBaru(pakai);
  const vKey    = namaBaru(pakai);
  const vOut    = namaBaru(pakai);
  const vXor    = namaBaru(pakai);
  const vA      = namaBaru(pakai);
  const vB      = namaBaru(pakai);
  const vR      = namaBaru(pakai);
  const vP      = namaBaru(pakai);
  const vI      = namaBaru(pakai);
  const vAA     = namaBaru(pakai);
  const vBB     = namaBaru(pakai);
  const vPos    = namaBaru(pakai);
  const vByte   = namaBaru(pakai);
  const vEnv    = namaBaru(pakai);
  const vFn     = namaBaru(pakai);
  const vGen    = namaBaru(pakai);
  const vGenEnv = namaBaru(pakai);
  const vRun    = namaBaru(pakai);

  parts.push("local " + vData + "=" + chunks.join(".."));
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
    vByte + "=(" + vByte + "-" + vKey +
    "-" + vPos + "*" + a + ")%256;" +
    vOut + "[" + vPos + "]=string.char(" +
    vXor + "(" + vByte + ",(" + vKey +
    "+" + vPos + "*" + b + ")%256)) end"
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

  return parts.join(";") + ";";
}

function hitung() {
  inCount.textContent = input.value.length + " char";
}

function setStatus(t) {
  statusEl.textContent = t;
}

function salinManual() {
  output.select();
  document.execCommand("copy");
  setStatus("udah ke copy");
}

document.getElementById("buat").addEventListener(
  "click",
  function () {
    if (!input.value.trim()) {
      output.value = "";
      hitung();
      setStatus("input nya masih kosong, taro code dulu");
      return;
    }

    output.value = buatObf(
      input.value,
      junk.checked,
      exe.checked
    );
    hitung();
    setStatus("udah jadi, output nya tinggal copy");
  }
);

document.getElementById("copy").addEventListener(
  "click",
  function () {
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
);

document.getElementById("contoh").addEventListener(
  "click",
  function () {
    input.value = "print(\"halo\")\nlocal x = 10\nprint(x + 5)";
    hitung();
    setStatus("contoh nya udah di taro, klik Buat Obf");
  }
);

document.getElementById("hapus").addEventListener(
  "click",
  function () {
    input.value  = "";
    output.value = "";
    hitung();
    setStatus("udah di hapus semua");
    input.focus();
  }
);

input.addEventListener("input", hitung);
hitung();

  const pakai = new Set();
  const key = acak(17, 239);
  const a = acak(3, 29);
  const b = acak(7, 41);
  const enc = [];
  for (let i = 0; i < bytes.length; i++) {
    const pos = i + 1;
    const t = bytes[i] ^ ((key + pos * b) % 256);
    enc.push((t + key + pos * a) % 256);
  }
  const chunks = [];
  for (let i = 0; i < enc.length; i += 48) {
    const part = enc.slice(i, i + 48).map(function (x) {
      return "\\" + String(x).padStart(3, "0");
    }).join("");
    chunks.push('"' + part + '"');
  }
  const parts = [];
  if (pakaiJunk) parts.push("--[[" + teksAcak(180) + "]]");
  const vJunk = namaBaru(pakai);
  parts.push("local " + vJunk + "=string.gsub(\"" + teksAcak(48) + "\",\"%d\",\"\")");
  if (pakaiJunk) {
    const v1 = namaBaru(pakai);
    const v2 = namaBaru(pakai);
    parts.push("do local " + v1 + "=" + acak(1000, 99999) + ";local " + v2 + "=(" + v1 + "*" + acak(17, 97) + ")%" + acak(997, 9973) + ";if " + v2 + "==" + acak(10000, 99999) + " then " + v2 + "=" + v2 + "+1 end end");
    const v3 = namaBaru(pakai);
    parts.push("do local " + v3 + "={" + acak(10, 99) + "," + acak(10, 99) + "," + acak(10, 99) + "};" + v3 + "[1]=" + v3 + "[1]+" + v3 + "[2] end");
    const v4 = namaBaru(pakai);
    const v5 = namaBaru(pakai);
    parts.push("for " + v4 + "=1,0 do local " + v5 + "=" + v4 + "*2 end");
  }
  if (exeOnly) {
    const vGame = namaBaru(pakai);
    const vSvc = namaBaru(pakai);
    parts.push("local " + vGame + "=game");
    parts.push("if not " + vGame + " then return end");
    parts.push("local " + vSvc + "=" + vGame + "[string.char(" + angka([71, 101, 116, 83, 101, 114, 118, 105, 99, 101]) + ")]");
    parts.push("if not " + vSvc + " then return end");
    parts.push(vSvc + "(" + vGame + ",string.char(" + angka([80, 108, 97, 121, 101, 114, 115]) + "))");
  }
  const vData = namaBaru(pakai);
  const vKey = namaBaru(pakai);
  const vOut = namaBaru(pakai);
  const vXor = namaBaru(pakai);
  const vA = namaBaru(pakai);
  const vB = namaBaru(pakai);
  const vR = namaBaru(pakai);
  const vP = namaBaru(pakai);
  const vI = namaBaru(pakai);
  const vAA = namaBaru(pakai);
  const vBB = namaBaru(pakai);
  const vPos = namaBaru(pakai);
  const vByte = namaBaru(pakai);
  const vEnv = namaBaru(pakai);
  const vFn = namaBaru(pakai);
  const vGen = namaBaru(pakai);
  const vGenEnv = namaBaru(pakai);
  const vRun = namaBaru(pakai);
  parts.push("local " + vData + "=" + chunks.join(".."));
  parts.push("local " + vKey + "=" + key);
  parts.push("local " + vOut + "={}");
  parts.push("local function " + vXor + "(" + vA + "," + vB + ") local " + vR + "=0;local " + vP + "=1;for " + vI + "=1,8 do local " + vAA + "=" + vA + "%2;local " + vBB + "=" + vB + "%2;if " + vAA + "~=" + vBB + " then " + vR + "=" + vR + "+" + vP + " end;" + vA + "=(" + vA + "-" + vAA + ")/2;" + vB + "=(" + vB + "-" + vBB + ")/2;" + vP + "=" + vP + "*2 end;return " + vR + " end");
  parts.push("for " + vPos + "=1,#" + vData + " do local " + vByte + "=string.byte(" + vData + "," + vPos + ");" + vByte + "=(" + vByte + "-" + vKey + "-" + vPos + "*" + a + ")%256;" + vOut + "[" + vPos + "]=string.char(" + vXor + "(" + vByte + ",(" + vKey + "+" + vPos + "*" + b + ")%256)) end");
  parts.push("local " + vEnv + "=(getfenv and getfenv()) or _G");
  parts.push("local " + vFn + "=" + vEnv + "[string.char(" + angka([108, 111, 97, 100, 115, 116, 114, 105, 110, 103]) + ")] or " + vEnv + "[string.char(" + angka([108, 111, 97, 100]) + ")] or _G[string.char(" + angka([108, 111, 97, 100, 115, 116, 114, 105, 110, 103]) + ")] or _G[string.char(" + angka([108, 111, 97, 100]) + ")]");
  parts.push("local " + vGen + "=" + vEnv + "[string.char(" + angka([103, 101, 116, 103, 101, 110, 118]) + ")]");
  parts.push("if " + vGen + " then local " + vGenEnv + "=" + vGen + "();" + vFn + "=" + vFn + " or " + vGenEnv + "[string.char(" + angka([108, 111, 97, 100, 115, 116, 114, 105, 110, 103]) + ")] or " + vGenEnv + "[string.char(" + angka([108, 111, 97, 100]) + ")] end");
  parts.push("if not " + vFn + " then return end");
  parts.push("local " + vRun + "=" + vFn + "(table.concat(" + vOut + "))");
  parts.push("if " + vRun + " then return " + vRun + "(...) end");
  return parts.join(";") + ";";
}

function hitung() {
  inCount.textContent = input.value.length + " char";
  outCount.textContent = output.value.length + " char";
}

function setStatus(t) {
  statusEl.textContent = t;
}

document.getElementById("buat").addEventListener("click", function () {
  if (!input.value.trim()) {
    output.value = "";
    hitung();
    setStatus("input nya masih kosong, taro code dulu");
    return;
  }
  output.value = buatObf(input.value, junk.checked, exe.checked);
  hitung();
  setStatus("udah jadi, output nya tinggal copy");
});

document.getElementById("copy").addEventListener("click", function () {
  if (!output.value) {
    setStatus("output nya masih kosong");
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(output.value).then(function () {
      setStatus("udah ke copy");
    }).catch(function () {
      output.select();
      document.execCommand("copy");
      setStatus("udah ke copy");
    });
  } else {
    output.select();
    document.execCommand("copy");
    setStatus("udah ke copy");
  }
});

document.getElementById("contoh").addEventListener("click", function () {
  input.value = "print(\"halo\")\nlocal x = 10\nprint(x + 5)";
  hitung();
  setStatus("contoh nya udah di taro, klik Buat Obf");
});

document.getElementById("hapus").addEventListener("click", function () {
  input.value = "";
  output.value = "";
  hitung();
  setStatus("udah di hapus semua");
  input.focus();
});

input.addEventListener("input", hitung);
hitung();
