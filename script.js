// LuauShield connector.
// This file only connects the UI to version-obf.
// Obfuscator systems live in version-obf/v1.js to v5.js.

export async function buatObf(version, src, opsi) {
  const pakaiJunk = !!(opsi && opsi.junk);
  const pakaiCompress = !!(opsi && opsi.compress);
  const modul = await import(
    "./version-obf/" + version + ".js"
  );

  if (modul.setLogConsole && opsi && opsi.log) {
    modul.setLogConsole(opsi.log);
  }

  if (version === "v1") {
    return modul.identitasObf("v1", modul.buatObfV1(
      src,
      pakaiJunk,
      false,
      {
        compress: pakaiCompress,
        junkCount: pakaiCompress ? 0 : undefined,
        quoteMix: pakaiCompress ? false : undefined
      }
    ));
  }

  if (version === "v2") {
    return modul.identitasObf("v2", await modul.buatObfV2(
      src,
      pakaiJunk,
      false,
      { compress: pakaiCompress }
    ));
  }

  if (version === "v3") {
    return modul.buatObfV3(src, pakaiJunk, pakaiCompress);
  }

  if (version === "v4") {
    return modul.buatObfV4(
      src,
      pakaiJunk,
      "v4",
      { compress: pakaiCompress }
    );
  }

  if (version === "v5") {
    return modul.buatObfV5(src, pakaiJunk, pakaiCompress);
  }

  return "";
}
