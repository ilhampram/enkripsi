import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const htmlPath = path.resolve(import.meta.dirname, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(scriptMatch, "Inline <script> not found in index.html");

let api = null;
const context = vm.createContext({
  globalThis: null,
  crypto: globalThis.crypto,
  TextEncoder,
  TextDecoder,
  btoa,
  atob,
  Array,
  Uint8Array,
  Number,
  String,
  Error,
  __CRYPTO_TEST_HOOK__: (exported) => {
    api = exported;
  },
});
context.globalThis = context;

vm.runInContext(scriptMatch[1], context);
assert.ok(api, "Crypto test hook did not register functions");

// 1. Vigenère Cipher tests
assert.equal(api.vigenereTransform("Attack at Dawn!", "LEMON", true), "Lxfopv ef Rnhr!");
assert.equal(api.vigenereTransform("Lxfopv ef Rnhr!", "lemon", false), "Attack at Dawn!");
assert.equal(
  api.vigenereTransform("Halo 123, Dunia!\nBaris-2", "KUNCI", true) !== "Halo 123, Dunia!\nBaris-2",
  true
);
const vigEnc = api.vigenereTransform("Halo 123, Dunia!\nBaris-2", "KUNCI", true);
assert.equal(api.vigenereTransform(vigEnc, "KUNCI", false), "Halo 123, Dunia!\nBaris-2");

for (const badKey of ["", "ABC1", "AB C", "AB-C", "123"]) {
  assert.throws(() => api.vigenereTransform("Tes", badKey, true), /Kunci Vigenère/);
}

// 2. Rail Fence Cipher tests
assert.equal(
  api.railFenceEncrypt("WEAREDISCOVEREDFLEEATONCE", "3"),
  "WECRLTEERDSOEEFEAOCAIVDEN"
);
assert.equal(
  api.railFenceDecrypt("WECRLTEERDSOEEFEAOCAIVDEN", "3"),
  "WEAREDISCOVEREDFLEEATONCE"
);
assert.equal(api.railFenceEncrypt("ABC", "5"), "ABC");
assert.equal(api.railFenceDecrypt("ABC", "5"), "ABC");
assert.equal(api.railFenceEncrypt("X", "2"), "X");
assert.equal(api.railFenceDecrypt("X", "2"), "X");

const rfInput = "Halo 🌍 Dunia!\nZig-Zag 2026.";
for (const rails of ["2", "3", "4", "7", "10"]) {
  const c = api.railFenceEncrypt(rfInput, rails);
  assert.equal(api.railFenceDecrypt(c, rails), rfInput);
}

for (const badRails of ["", "0", "1", "-2", "2.5", "dua", "101"]) {
  assert.throws(() => api.railFenceEncrypt("Tes", badRails), /Rail Fence/);
}

// 3. AES-256-GCM (Web Crypto PBKDF2 + Salt + IV + Base64) tests
const aesPlain = "Pesan Rahasia 🔐 — Baris 1\nBaris 2: €100 & <script>";
const aesPass = "SandiKuat#2026";

const cipher1 = await api.aesEncrypt(aesPlain, aesPass);
const cipher2 = await api.aesEncrypt(aesPlain, aesPass);
assert.notEqual(cipher1, cipher2, "Random Salt & IV must produce unique ciphertexts");

const raw1 = Buffer.from(cipher1, "base64");
const expectedLen = 16 + 12 + Buffer.byteLength(aesPlain, "utf8") + 16;
assert.equal(raw1.length, expectedLen, "Payload must equal [16B salt + 12B IV + ciphertext + 16B tag]");

assert.equal(await api.aesDecrypt(cipher1, aesPass), aesPlain);
assert.equal(await api.aesDecrypt(`  ${cipher2}\n`, aesPass), aesPlain);

// Large payload (> 64KB) to ensure chunked Base64 avoids call stack overflow
const largePlain = "A".repeat(80_000);
const largeCipher = await api.aesEncrypt(largePlain, aesPass);
assert.equal(await api.aesDecrypt(largeCipher, aesPass), largePlain);

// Failure cases
await assert.rejects(
  () => api.aesDecrypt(cipher1, "PasswordSalah"),
  /Dekripsi gagal: Kunci salah atau ciphertext telah dimodifikasi/
);

const tampered = Buffer.from(cipher1, "base64");
tampered[tampered.length - 1] ^= 0xff;
await assert.rejects(
  () => api.aesDecrypt(tampered.toString("base64"), aesPass),
  /Dekripsi gagal: Kunci salah atau ciphertext telah dimodifikasi/
);

await assert.rejects(
  () => api.aesDecrypt("not-valid-base64!!!", aesPass),
  /Dekripsi gagal: Kunci salah atau ciphertext telah dimodifikasi/
);

await assert.rejects(() => api.aesEncrypt("Tes", ""), /tidak boleh kosong/);

// 4. Character & Byte Counter tests
assert.deepEqual({ ...api.countTextStats("Halo") }, { chars: 4, bytes: 4 });
assert.deepEqual({ ...api.countTextStats("🔒") }, { chars: 1, bytes: 4 });
assert.deepEqual({ ...api.countTextStats("") }, { chars: 0, bytes: 0 });

console.log("ALL CRYPTO & VALIDATION CHECKS PASSED");
