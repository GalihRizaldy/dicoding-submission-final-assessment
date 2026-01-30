/**
 * Fungsi rekursif untuk menghitung faktorial dari sebuah bilangan bulat positif.
 * @param {number} n Bilangan yang akan dihitung faktorialnya.
 * @returns {number} Hasil faktorial.
 */
function factorial(n) {
  // Kasus dasar (Base Case): Faktorial dari 0 dan 1 adalah 1
  if (n === 0 || n === 1) {
    return 1;
  }
  
  // Langkah rekursif (Recursive Step): n * factorial(n - 1)
  return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;
