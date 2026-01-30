/**
 * Fungsi rekursif untuk menghasilkan deret Fibonacci hingga elemen ke-n.
 * Fungsi ini mengembalikan array yang berisi deret Fibonacci.
 * @param {number} n Elemen ke-n dalam deret (n >= 0).
 * @param {number} [a=0] Nilai Fibonacci sebelumnya.
 * @param {number} [b=1] Nilai Fibonacci saat ini.
 * @param {Array<number>} [series=[]] Array untuk menyimpan deret yang telah dihasilkan.
 * @returns {Array<number>} Array deret Fibonacci hingga elemen ke-n.
 */
function fibonacci(n, a = 0, b = 1, series = []) {
  // Hanya menambahkan a ke deret jika n >= 0 (untuk menangani F(0))
  if (n >= 0) {
    series.push(a);
  }

  // Kasus dasar (Base Case): Jika n sudah mencapai 0, deret telah selesai.
  if (n === 0) {
    return series;
  }

  // Langkah rekursif (Recursive Step): Panggil fibonacci dengan n-1,
  // dan hitung nilai a dan b berikutnya (b, a + b).
  return fibonacci(n - 1, b, a + b, series);
}

export default fibonacci;