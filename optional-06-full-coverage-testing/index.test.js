import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import sum from './index.js';

// --- Test Suite untuk Fungsi sum ---

test('sum harus mengembalikan hasil penjumlahan yang benar untuk dua bilangan positif', () => {
  // Skenario Positif: Lolos semua validasi dan menjalankan penjumlahan.
  
  // Arrange (Persiapan)
  const a = 10;
  const b = 5;

  // Act (Aksi)
  const result = sum(a, b);

  // Assert (Verifikasi)
  assert.strictEqual(result, 15, 'Seharusnya hasil dari 10 + 5 adalah 15');
});

// ---

test('sum harus mengembalikan 0 jika salah satu parameter bukan bertipe number (Non-Angka)', () => {
  // Skenario Negatif 1: Memeriksa validasi tipe data (typeof a !== 'number' || typeof b !== 'number').
  
  // Test Case 1: Parameter pertama adalah string
  assert.strictEqual(sum('10', 5), 0, 'Seharusnya mengembalikan 0 jika a adalah string');

  // Test Case 2: Parameter kedua adalah null
  assert.strictEqual(sum(10, null), 0, 'Seharusnya mengembalikan 0 jika b adalah null');
  
  // Test Case 3: Parameter pertama adalah objek
  assert.strictEqual(sum({}, 5), 0, 'Seharusnya mengembalikan 0 jika a adalah objek');
});

// ---

test('sum harus mengembalikan 0 jika salah satu parameter adalah bilangan negatif', () => {
  // Skenario Negatif 2: Memeriksa validasi bilangan negatif (a < 0 || b < 0).
  
  // Test Case 1: Parameter pertama negatif
  assert.strictEqual(sum(-10, 5), 0, 'Seharusnya mengembalikan 0 jika a adalah negatif');

  // Test Case 2: Parameter kedua negatif
  assert.strictEqual(sum(10, -5), 0, 'Seharusnya mengembalikan 0 jika b adalah negatif');
  
  // Test Case 3: Kedua parameter negatif
  assert.strictEqual(sum(-10, -5), 0, 'Seharusnya mengembalikan 0 jika keduanya negatif');
});